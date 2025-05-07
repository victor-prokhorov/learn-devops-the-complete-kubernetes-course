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

```sh
# build image locally and publish to remote repository
$ docker build . -t hello-world-node-service:1.0.1
STEP 1/6: FROM node
STEP 2/6: WORKDIR /app
--> Using cache 1729af665f8288ceaddfefa166848d98bab2c60d6e716c4bf70109e6bae97eb7
--> 1729af665f8
STEP 3/6: ADD . /app
--> 3e1a24339f0
STEP 4/6: RUN npm install

up to date, audited 67 packages in 635ms

14 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
npm notice
npm notice New major version of npm available! 10.9.2 -> 11.3.0
npm notice Changelog: https://github.com/npm/cli/releases/tag/v11.3.0
npm notice To update run: npm install -g npm@11.3.0
npm notice
--> 7a60fd5af0f
STEP 5/6: EXPOSE 3000
--> 85edf39a559
STEP 6/6: CMD npm start
COMMIT hello-world-node-service:1.0.1
--> a3ed2fc748f
Successfully tagged localhost/hello-world-node-service:1.0.1
a3ed2fc748f42afbed3257dafb2c7d54048b66e45f1868da35f17fb69492ad81
$ docker tag hello-world-node-service:1.0.1 victorprokhorov/hello-world-node-service:1.0.1
$ docker push victorprokhorov/hello-world-node-service:1.0.1
Getting image source signatures
Copying blob d8da249a9106 skipped: already exists
Copying blob c6802967449c skipped: already exists
Copying blob bf9c09fb6f3a skipped: already exists
Copying blob 247fffb7158d skipped: already exists
Copying blob 8ce3e08e661a skipped: already exists
Copying blob fcbb8c0ae5d6 skipped: already exists
Copying blob 0a7401bd968e done
Copying blob 0143ce3becb1 done
Copying blob 52604ed6f34e skipped: already exists
Copying blob 043775c9f9bb skipped: already exists
Copying config a3ed2fc748 done
Writing manifest to image destination
Storing signatures
```

```sh
$ kubectl create -f helloworld.yaml
pod/helloworld created
$ kubectl describe pod helloworld
helloworld-nodeport-service.yaml  helloworld.yaml
$ kubectl describe pod helloworld
$ kubectl create -f helloworld-nodeport-service.yaml
service/helloworld-nodeport-service created
$ minikube service helloworld-nodeport-service --url
http://192.168.59.100:31001
$ curl http://192.168.59.100:31001
Hello World v1.0.1!
$ kubectl get svc
NAME                          TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)           AGE
helloworld-nodeport-service   NodePort    10.102.92.111   <none>        31001:31001/TCP   4m12s
kubernetes                    ClusterIP   10.96.0.1       <none>        443/TCP           13h
$ kubectl describe svc helloworld-nodeport-service
```
