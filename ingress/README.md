- https://kubernetes.io/docs/concepts/services-networking/ingress/

```text
Note:
Ingress is frozen. New features are being added to the Gateway API.
```

```sh
$ kubectl get pods
NAME                    READY   STATUS    RESTARTS      AGE
app1-6c57b49f77-bxmd8   1/1     Running   0             23m
app2-b894568b8-t5445    1/1     Running   0             23m
helloworld-nginx-app    2/2     Running   2 (36m ago)   3h58m

$ minikube ip
192.168.59.100

$ curl 192.168.59.100 -H 'Host: app1.example.com'
<!DOCTYPE html>
<html>
<head>
  <title>App 1</title>
</head>
<body>
  <h1>Welcome to App 1</h1>
</body>
</html>

$ curl 192.168.59.100 -H 'Host: app2.example.com'
<!DOCTYPE html>
<html>
<head>
  <title>App 2</title>
</head>
<body>
  <h1>Welcome to App 2</h1>
</body>
</html>
```
