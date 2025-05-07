```sh
$ kubectl create -f helloworld.yaml
$ kubectl get pods --show-labels
$ kubectl rollout status deployment/helloworld-deployment
deployment "helloworld-deployment" successfully rolled out
```

```sh
$ kubectl expose deployment helloworld-deployment
service/helloworld-deployment exposed
$ kubectl expose deployment helloworld-deployment --type=NodePort
service/helloworld-deployment exposed
$ kubectl get service
NAME                    TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)          AGE
helloworld-deployment   NodePort    10.104.228.65   <none>        3000:30236/TCP   17s
kubernetes              ClusterIP   10.96.0.1       <none>        443/TCP          11h
$ kubectl describe service helloworld-deployment
Name:                     helloworld-deployment
Namespace:                default
Labels:                   <none>
Annotations:              <none>
Selector:                 app=helloworld-app
Type:                     NodePort
IP Family Policy:         SingleStack
IP Families:              IPv4
IP:                       10.104.228.65
IPs:                      10.104.228.65
Port:                     <unset>  3000/TCP
TargetPort:               3000/TCP
NodePort:                 <unset>  30236/TCP
Endpoints:                10.244.0.28:3000,10.244.0.27:3000,10.244.0.26:3000
Session Affinity:         None
External Traffic Policy:  Cluster
Internal Traffic Policy:  Cluster
Events:                   <none>
$ minikube service helloworld-deployment --url
http://192.168.59.100:30236
```

```sh
# kubectl set image deployment/<deployment-name> <container-name>=<registry-name>/<image-name>:<version>
$ kubectl set image deployment/helloworld-deployment helloworld-container=victorprokhorov/hello-world-node-service:1.0.1
deployment.apps/helloworld-deployment image updated
$ kubectl rollout status deployment/helloworld-deployment
deployment "helloworld-deployment" successfully rolled out
$ curl http://192.168.59.100:30236
Hello World v1.0.1!
$ kubectl rollout history deployment/helloworld-deployment
deployment.apps/helloworld-deployment
REVISION  CHANGE-CAUSE
1         <none>
2         <none>

$ kubectl rollout history deployment/helloworld-deployment --revision=1
deployment.apps/helloworld-deployment with revision #1
Pod Template:
  Labels:	app=helloworld-app
	pod-template-hash=7f476b68f7
  Containers:
   helloworld-container:
    Image:	victorprokhorov/hello-world-node-service:1.0.0
    Port:	3000/TCP
    Host Port:	0/TCP
    Environment:	<none>
    Mounts:	<none>
  Volumes:	<none>
  Node-Selectors:	<none>
  Tolerations:	<none>

$ kubectl rollout history deployment/helloworld-deployment --revision=2
deployment.apps/helloworld-deployment with revision #2
Pod Template:
  Labels:	app=helloworld-app
	pod-template-hash=5bff7fb878
  Containers:
   helloworld-container:
    Image:	victorprokhorov/hello-world-node-service:1.0.1
    Port:	3000/TCP
    Host Port:	0/TCP
    Environment:	<none>
    Mounts:	<none>
  Volumes:	<none>
  Node-Selectors:	<none>
  Tolerations:	<none>
```

```sh
# node selector with labels
$ kubectl create -f helloworld.yaml
deployment.apps/helloworld-deployment created
$ kubectl get deployments
NAME                    READY   UP-TO-DATE   AVAILABLE   AGE
helloworld-deployment   0/3     3            0           11s
$ kubectl get pods
NAME                                     READY   STATUS    RESTARTS   AGE
helloworld-deployment-6cd85c4946-hwb2n   0/1     Pending   0          20s
helloworld-deployment-6cd85c4946-rffsm   0/1     Pending   0          20s
helloworld-deployment-6cd85c4946-rgw77   0/1     Pending   0          20s
$ kubectl describe pod helloworld-deployment-6cd85c4946-hwb2n
Events:
  Message
  -------
  0/1 nodes are available: 1 node(s) didn't match Pod's node affinity/selector. preemption: 0/1 nodes are available: 1 Preemption is not helpful for scheduling.
# now let's add the label that matches the .yaml
$ kubectl label nodes minikube hardware=high-spec
node/minikube labeled
# we can see it now
$ kubectl get nodes --show-labels
NAME       STATUS   ROLES           AGE   VERSION   LABELS
minikube   Ready    control-plane   22h   v1.32.0   beta.kubernetes.io/arch=amd64,beta.kubernetes.io/os=linux,hardware=high-spec,kubernetes.io/arch=amd64,kubernetes.io/hostname=minikube,kubernetes.io/os=linux,minikube.k8s.io/commit=dd5d320e41b5451cdf3c01891bc4e13d189586ed-dirty,minikube.k8s.io/name=minikube,minikube.k8s.io/primary=true,minikube.k8s.io/updated_at=2025_05_06T08_52_42_0700,minikube.k8s.io/version=v1.35.0,node-role.kubernetes.io/control-plane=,node.kubernetes.io/exclude-from-external-load-balancers=
# all our pods are running now
$ kubectl get pods
NAME                                     READY   STATUS    RESTARTS   AGE
helloworld-deployment-6cd85c4946-hwb2n   1/1     Running   0          7m30s
helloworld-deployment-6cd85c4946-rffsm   1/1     Running   0          7m30s
helloworld-deployment-6cd85c4946-rgw77   1/1     Running   0          7m30s
```

```sh
# new routes were added in v1.0.2
# manifest was changed to pull new image and now have liveness probe on a new route
# let's aplly new manifest
$ kubectl apply -f helloworld.yaml
$ kubectl expose deployment helloworld-deployment --name=helloworld-service --port=80 --target-port=3000 --type=LoadBalancer
service/helloworld-service exposed
# confirm service created
$ kubectl get svc
NAME                 TYPE           CLUSTER-IP       EXTERNAL-IP   PORT(S)        AGE
helloworld-service   LoadBalancer   10.106.193.101   <pending>     80:31688/TCP   5s
kubernetes           ClusterIP      10.96.0.1        <none>        443/TCP        24h
# get the url
$ minikube service helloworld-service --url
http://192.168.59.100:31688
# confirm empirically the rollout was complete
$ curl http://192.168.59.100:31688/healthcheck
OK v1.0.2!
# check deployment history
$ kubectl rollout history deployment helloworld-deployment
deployment.apps/helloworld-deployment
REVISION  CHANGE-CAUSE
1         <none>
2         <none>

# confirm by inspecting the manifest we do have a liveness check and using new image
$ kubectl rollout history deployment helloworld-deployment --revision=2
deployment.apps/helloworld-deployment with revision #2
Pod Template:
  Labels:	app=helloworld-app
	pod-template-hash=5c9787457d
  Containers:
   helloworld-container:
    Image:	victorprokhorov/hello-world-node-service:1.0.2
    Port:	3000/TCP
    Host Port:	0/TCP
    Liveness:	http-get http://:nodejs-port/healthcheck delay=15s timeout=30s period=10s #success=1 #failure=3
    Environment:	<none>
    Mounts:	<none>
  Volumes:	<none>
  Node-Selectors:	hardware=high-spec
  Tolerations:	<none>
```

```sh
$ kubectl get pods
NAME                                     READY   STATUS    RESTARTS   AGE
helloworld-deployment-5c9787457d-2d2w5   1/1     Running   0          20m
helloworld-deployment-5c9787457d-c7wxt   1/1     Running   0          20m
helloworld-deployment-5c9787457d-jhfzl   1/1     Running   0          20m
# get the ip of the pod to simulate pod failure
$ kubectl describe pod helloworld-deployment-5c9787457d-jhfzl
IP:               10.244.0.37
Containers:
  helloworld-container:
    Port:           3000/TCP
$ watch -n 1 kubectl get pods
$ kubectl logs -f helloworld-deployment-5c9787457d-jhfzl
# make sure that we kill the pod that we observce not a random pod
$ kubectl port-forward pod/helloworld-deployment-5c9787457d-jhfzl 8000:3000
Forwarding from 127.0.0.1:8000 -> 3000
Forwarding from [::1]:8000 -> 3000
# we could also observe:
# - message that connection for 8000 were handled
# - message in follow log trail, confirming we ping the right pod
$ curl localhost:8000
Hello World v1.0.2!
# now time to kill the pod
$ curl localhost:8000/kill
curl: (52) Empty reply from server
# in the pods watch we observe that we are back to 3 pods despite the error
helloworld-deployment-5c9787457d-2d2w5   1/1     Running   0          24m
helloworld-deployment-5c9787457d-c7wxt   1/1     Running   0          24m
helloworld-deployment-5c9787457d-jhfzl   1/1     Running   0          24m
helloworld-deployment-5c9787457d-jhfzl   0/1     Error     0          34m
helloworld-deployment-5c9787457d-jhfzl   1/1     Running   1 (2s ago)   34m
```

```sh
# apply manifest with readiness check
NAME                                     READY   STATUS        RESTARTS   AGE
helloworld-deployment-5c9787457d-6v6w4   1/1     Terminating   0          87s
helloworld-deployment-5c9787457d-8cnp4   1/1     Running       0          85s
helloworld-deployment-5c9787457d-x6mmv   1/1     Running       0          86s
helloworld-deployment-6f9df5bf84-tx6cz   1/1     Running       0          34s
helloworld-deployment-6f9df5bf84-wn4vz   0/1     Running       0          12s
```

```sh
# show live logs from all pods, for the homelab is quit convenient
$ kubectl logs deployment/helloworld-deployment --all-pods=true --follow=true --timestamps
$ kubectl create secret docker-registry victorprokhorov \
    --docker-server=docker.io \
    --docker-username= \
    --docker-password= \
    --docker-email= 
```

```sh
$ kubectl create -f secrets.yaml
secret/db-secrets created
$ kubectl create -f secrets-volumes.yaml
deployment.apps/helloworld-deployment created
$ kubectl exec helloworld-deployment-7c7f749f95-68lxn -it -- /bin/bash
root@helloworld-deployment-7c7f749f95-68lxn:/app# cat /etc/creds/username
rootroot@helloworld-deployment-7c7f749f95-68lxn:/app# cat /etc/creds/password
passwordroot@helloworld-deployment-7c7f749f95-68lxn:/app#
```
