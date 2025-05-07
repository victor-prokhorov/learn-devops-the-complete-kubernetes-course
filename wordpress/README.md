- https://hub.docker.com/_/wordpress


```sh
$ kubectl apply -f wordpress-secrets.yaml
secret/wordpress-secrets created
$ kubectl apply -f wordpress-single-deployment-no-volumes.yaml
deployment.apps/wordpress-deployment created
$ kubectl apply -f wordpress-service.yaml
service/wordpress-service created
$ minikube service wordpress-service --url
http://192.168.59.100:31001
```
