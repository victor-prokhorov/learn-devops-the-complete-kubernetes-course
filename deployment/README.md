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
