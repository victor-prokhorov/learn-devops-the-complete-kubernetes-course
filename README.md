- https://www.udemy.com/course/learn-devops-the-complete-kubernetes-course/
- https://github.com/wardviaene/kubernetes-course
- https://kubernetes.io/docs/reference/kubectl/
- https://kops.sigs.k8s.io/
- https://podman.io/
- `alias docker="$(which podman)"`
- https://minikube.sigs.k8s.io/docs/start/
- hello minikube
```sh
$ kubectl create deployment hello-minikube --image=gcr.io/google-containers/echoserver:1.10
$ kubectl expose deployment hello-minikube --type=NodePort --port=8080
$ minikube service hello-minikube
```
- https://quickref.me/yaml.html
- collect for llms
```sh
for f in *; do [ -f "$f" ] && echo "$f" && cat "$f"; done | xclip -selection clipboard
```
- run multinode minikube
```sh
$ minikube stop
$ minikube start --nodes 3
❗  You cannot change the number of nodes for an existing minikube cluster. Please use 'minikube node add' to add nodes to an existing cluster.
$ minikube node add
❗  Cluster was created without any CNI, adding a node to it might cause broken networking.
$ minikube start --network-plugin=cni --cni=calico
$ minikube status
minikube
type: Control Plane
host: Running
kubelet: Running
apiserver: Running
kubeconfig: Configured

minikube-m02
type: Worker
host: Running
kubelet: Running

minikube-m03
type: Worker
host: Running
kubelet: Running
```
```sh
$ kubectl get pods -o wide
NAME     READY   STATUS    RESTARTS   AGE    IP               NODE           NOMINATED NODE   READINESS GATES
nginx    1/1     Running   0          161m   10.244.205.193   minikube-m02   <none>           <none>
nginx2   1/1     Running   0          152m   10.244.151.1     minikube-m03   <none>           <none>
$ kubectl run busybox --image=busybox -it -- sh
If you don't see a command prompt, try pressing enter.
/ # wget -O- 10.244.205.193:80
Connecting to 10.244.205.193:80 (10.244.205.193:80)
writing to stdout
<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
<style>
html { color-scheme: light dark; }
body { width: 35em; margin: 0 auto;
font-family: Tahoma, Verdana, Arial, sans-serif; }
</style>
</head>
<body>
<h1>Welcome to nginx!</h1>
<p>If you see this page, the nginx web server is successfully installed and
working. Further configuration is required.</p>

<p>For online documentation and support please refer to
<a href="http://nginx.org/">nginx.org</a>.<br/>
Commercial support is available at
<a href="http://nginx.com/">nginx.com</a>.</p>

<p><em>Thank you for using nginx.</em></p>
</body>
</html>
-                    100% |***************************************************************************************************************|   615  0:00:00 ETA
written to stdout
/ # wget -O- 10.244.151.1:80
Connecting to 10.244.151.1:80 (10.244.151.1:80)
writing to stdout
<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
<style>
html { color-scheme: light dark; }
body { width: 35em; margin: 0 auto;
font-family: Tahoma, Verdana, Arial, sans-serif; }
</style>
</head>
<body>
<h1>Welcome to nginx!</h1>
<p>If you see this page, the nginx web server is successfully installed and
working. Further configuration is required.</p>

<p>For online documentation and support please refer to
<a href="http://nginx.org/">nginx.org</a>.<br/>
Commercial support is available at
<a href="http://nginx.com/">nginx.com</a>.</p>

<p><em>Thank you for using nginx.</em></p>
</body>
</html>
-                    100% |***************************************************************************************************************|   615  0:00:00 ETA
written to stdout
```

```sh
$ kubectl drain minikube-m03
# observe no more pods are scheduled on this node, do the fixes
# make node schedulable again
$ kubectl uncordon minikube-m03
$ kubectl describe pod minikube-m03
Events:
  Type    Reason                   Age                From        Message
  ----    ------                   ----               ----        -------
  Normal  Starting                 17m                kube-proxy
  Normal  Starting                 17m                kubelet     Starting kubelet.
  Normal  NodeAllocatableEnforced  17m                kubelet     Updated Node Allocatable limit across pods
  Normal  NodeHasSufficientMemory  17m (x2 over 17m)  kubelet     Node minikube-m03 status is now: NodeHasSufficientMemory
  Normal  NodeHasNoDiskPressure    17m (x2 over 17m)  kubelet     Node minikube-m03 status is now: NodeHasNoDiskPressure
  Normal  NodeHasSufficientPID     17m (x2 over 17m)  kubelet     Node minikube-m03 status is now: NodeHasSufficientPID
  Normal  NodeReady                17m                kubelet     Node minikube-m03 status is now: NodeReady
  Normal  NodeNotSchedulable       4m8s               kubelet     Node minikube-m03 status is now: NodeNotSchedulable
  Normal  NodeSchedulable          13s                kubelet     Node minikube-m03 status is now: NodeSchedulable
```
- we can set multiple control plane nodes `--control-plane-count` for high availability
```sh
kops create cluster \
  --name=ha.k8s.local \
  --state=s3://kops-state \
  --zones=us-east-1a,us-east-1b,us-east-1c \
  --master-count=3 \
  --node-count=2 \
  --yes
```
