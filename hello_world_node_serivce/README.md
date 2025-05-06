```sh
$ docker build . -t hello-world-node-service:1.0.0
$ docker run -p 3000:3000 -d hello-world-node-service:1.0.0

$ sudo vi /etc/containers/registries.conf
$ docker login docker.io

$ docker tag hello-world-node-service:1.0.0 victorprokhorov/hello-world-node-service:1.0.0
$ docker push victorprokhorov/hello-world-node-service:1.0.0

$ kubectl create -f helloworld.yaml
$ kubectl describe pod helloworld
$ kubectl port-forward helloworld 8080:3000
$ curl localhost:8080
$ kubectl expose pod helloworld --type NodePort --name helloworld-service
$ minikube service helloworld-service --url
$ kubectl logs helloworld
$ kubectl delete -f helloworld.yaml
```

```text
[registries.search]
registries = ['docker.io']
```

```sh
kubectl get all
kubectl get node
kubectl get pod
kubectl get service
kubectl describe pod
kubectl expose pod --port= --name=
kubectl port-forward 8080
kubectl attach -i
kubectl exec --
kubectl label pods
kubectl run -i --tty busybox --image=busybox --restart=Never -- sh
```
