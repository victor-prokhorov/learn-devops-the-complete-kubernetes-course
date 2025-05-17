```sh
# generate private key
$ openssl genrsa -out tls.key 2048
# generate cert
$ openssl req -x509 -new -nodes -key tls.key -subj "/CN=localhost" -days 365 -out tls.crt
# create secret
$ kubectl create secret tls tls-secret --cert=tls.crt --key=tls.key
$ kubectl apply -f tls.yaml
$ minikube service tls-nginx --url
http://192.168.59.100:31245
$ curl -k https://192.168.59.100:31245
ok
```
