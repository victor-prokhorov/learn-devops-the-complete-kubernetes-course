```sh
$ helm create mychart
$ helm install mychart
$ helm install mychart/ --generate-name
```
```sh
$ helm dependency update
# check that it got the dependecies
$ ls charts/
mariadb-11.5.7.tgz
$ helm install . --generate-name
$ kubectl get secret chart-1747470993-mariadb -o yaml
apiVersion: v1
data:
  mariadb-password: Y1JQbDJQSlVucA==
  mariadb-root-password: T2lSMGlmOWJUVQ==
$ kubectl logs chart-1747470993-mariadb-0
mariadb 08:47:22.48
mariadb 08:47:22.48 Welcome to the Bitnami mariadb container
mariadb 08:47:22.48 Subscribe to project updates by watching https://github.com/bitnami/containers
mariadb 08:47:22.48 Submit issues and feature requests at https://github.com/bitnami/containers/issues
mariadb 08:47:22.48
mariadb 08:47:22.48 INFO  ==> ** Starting MariaDB setup **
mariadb 08:47:22.49 INFO  ==> Validating settings in MYSQL_*/MARIADB_* env vars
mariadb 08:47:22.50 INFO  ==> Initializing mariadb database
mkdir: cannot create directory '/bitnami/mariadb/data': Permission denied
$ helm upgrade chart-1747470993 .
# so i was missing volume permission so let's start over and also name the chart
$ helm uninstall
```
```sh
$ helm install demo . -f values.yaml
$ watch -n 1 kubectl get pods
# and now finally mariadb starts and the app also runs after a few restarts
Every 1.0s: kubectl get pods                                                                                                                                   pop-os: Sat May 17 11:05:49 2025

NAME                               READY   STATUS    RESTARTS      AGE
demo-demo-chart-6c485b57b6-2nrt4   1/1     Running   3 (93s ago)   116s
demo-demo-chart-6c485b57b6-6lhfz   1/1     Running   3 (91s ago)   116s
demo-demo-chart-6c485b57b6-nhqgr   1/1     Running   3 (92s ago)   116s
demo-mariadb-0                     1/1     Running   0             116s
$ kubectl get secret demo-mariadb -o yaml
apiVersion: v1
data:
  mariadb-password: c2VjcmV0LXBhc3M=
  mariadb-root-password: cm9vdC1wYXNz
$ kubectl logs demo-demo-chart-6c485b57b6-nhqgr

> node-demo-app@0.0.1 start /app
> node index.js

Example app running
Connection to db established
# yet in the course he is cloud service with load balancer so i will have to install a loadbalancer on minikube because external ip is still pending
$ kubectl get svc -o wide
NAME              TYPE           CLUSTER-IP       EXTERNAL-IP   PORT(S)        AGE   SELECTOR
demo-demo-chart   LoadBalancer   10.101.59.148    <pending>     80:32096/TCP   19m   app=demo-chart,release=demo
demo-mariadb      ClusterIP      10.107.135.233   <none>        3306/TCP       19m   app.kubernetes.io/component=primary,app.kubernetes.io/instance=demo,app.kubernetes.io/name=mariadb
kubernetes        ClusterIP      10.96.0.1        <none>        443/TCP        11d   <none>
```
```sh
$ minikube addons enable metallb
$ minikube addons list
| metallb                     | minikube | enabled ✅   | 3rd party (MetalLB)            |
$ minikube ip
192.168.59.100
$ minikube addons configure metallb
-- Enter Load Balancer Start IP: 192.168.59.10
-- Enter Load Balancer End IP: 192.168.59.20
    ▪ Using image quay.io/metallb/speaker:v0.9.6
    ▪ Using image quay.io/metallb/controller:v0.9.6
✅  metallb was successfully configured
$ kubectl get pods -n metallb-system
# and now we have an external ip
$ kubectl get svc -o wide
NAME              TYPE           CLUSTER-IP       EXTERNAL-IP     PORT(S)        AGE   SELECTOR
demo-demo-chart   LoadBalancer   10.101.59.148    192.168.59.10   80:32096/TCP   24m   app=demo-chart,release=demo
demo-mariadb      ClusterIP      10.107.135.233   <none>          3306/TCP       24m   app.kubernetes.io/component=primary,app.kubernetes.io/instance=demo,app.kubernetes.io/name=mariadb
kubernetes        ClusterIP      10.96.0.1        <none>          443/TCP        11d   <none>
# and it works now
$ curl 192.168.59.10
Hello World! You are visitor number 926$ curl 192.168.59.10
Hello World! You are visitor number 931$ curl 192.168.59.10
Hello World! You are visitor number 932$ curl 192.168.59.10
Hello World! You are visitor number 933$ curl 192.168.59.10
Hello World! You are visitor number 934$
```
```sh
# we can also update via helm
$ helm upgrade --set image.tag=v0.0.2,mariadb.db.password=$DB_APP_PASS demo .
Release "demo" has been upgraded. Happy Helming!
NAME: demo
LAST DEPLOYED: Sat May 17 11:49:32 2025
NAMESPACE: default
STATUS: deployed
REVISION: 2
TEST SUITE: None
NOTES:
1. Get the application URL by running these commands:
     NOTE: It may take a few minutes for the LoadBalancer IP to be available.
           You can watch the status of by running 'kubectl get svc -w demo-demo-chart'
  export SERVICE_IP=$(kubectl get svc --namespace default demo-demo-chart -o jsonpath='{.status.loadBalancer.ingress[0].ip}')
  echo http://$SERVICE_IP:80
$ curl 192.168.59.10
Hello World (v0.0.2)! You are visitor number 1622$
```
```sh
$ kubectl create -f serviceaccount.yaml
$ helm repo add bitnami https://charts.bitnami.com/bitnami
$ helm install jenkins --set rbac.create=true,master.runAsUser=1000,master.fsGroup=1000,agent.enabled=true bitnami/jenkins
$ kubectl create -f jenkins-role-binding.yaml
$ kubectl patch svc jenkins --type merge -p '{"spec":{"ports": [{"port": 50000,"name":"agent-listener", "protocol": "TCP", "targetPort": "agent-listener"}, {"port": 80, "name": "http", "targetPort": "http"}]}}'
$ echo $(kubectl get secret --namespace default jenkins -o jsonpath="{.data.jenkins-password}" | base64 -d)
n4TN97TKNU
# kubectl logs showed it had no permissions because master was deprecated it's controller now
```
```sh
$ helm uninstall jenkins
$ helm install jenkins bitnami/jenkins \
  --set controller.runAsUser=1000 \
  --set controller.fsGroup=1000 \
  --set persistence.enabled=false \
  --set rbac.create=true
$ kubectl get pods
NAME                       READY   STATUS    RESTARTS   AGE
jenkins-6bb94d87d8-kx46l   0/1     Running   0          5s
# no longer crashing
$ kubectl logs jenkins-6bb94d87d8-kx46l
jenkins 10:46:14.63 INFO  ==>
jenkins 10:46:14.63 INFO  ==> Welcome to the Bitnami jenkins container
jenkins 10:46:14.64 INFO  ==> Subscribe to project updates by watching https://github.com/bitnami/containers
jenkins 10:46:14.64 INFO  ==> Did you know there are enterprise versions of the Bitnami catalog? For enhanced secure software supply chain features, unlimited pulls from Docker, LTS support, or application customization, see Bitnami Premium or Tanzu Application Catalog. See https://www.arrow.com/globalecs/na/vendors/bitnami/ for more information.
jenkins 10:46:14.64 INFO  ==>
jenkins 10:46:14.64 INFO  ==> Configuring libnss_wrapper
jenkins 10:46:14.65 INFO  ==> ** Starting Jenkins setup **
realpath: /usr/share/jenkins/ref: No such file or directory
jenkins 10:46:14.66 INFO  ==> Installing Jenkins plugins
realpath: /usr/share/jenkins/ref/plugins: No such file or directory
jenkins 10:46:14.67 INFO  ==> Creating init script
jenkins 10:46:14.71 INFO  ==> Starting Jenkins in background
# let's grab the external ip
$ kubectl get svc
NAME         TYPE           CLUSTER-IP      EXTERNAL-IP     PORT(S)                      AGE
jenkins      LoadBalancer   10.106.13.228   192.168.59.10   80:32098/TCP,443:30833/TCP   4m6s
kubernetes   ClusterIP      10.96.0.1       <none>          443/TCP                      11d
# get admin password again
$ echo $(kubectl get secret --namespace default jenkins -o jsonpath="{.data.jenkins-password}" | base64 -d)
GJ1Cc2UJlA
```
