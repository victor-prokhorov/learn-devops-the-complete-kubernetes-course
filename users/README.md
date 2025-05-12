```sh
$ minikube ssh
$ openssl genrsa -out victor.pem 2048
$ openssl req -new -key victor.pem -out victor-csr.pem -subj "/CN=victor/O=myteam/"
$ sudo openssl x509 -req -in victor-csr.pem -CA /var/lib/minikube/certs/ca.crt -CAkey /var/lib/minikube/certs/ca.key -CAcreateserial -out victor.crt -days 10000
Signature ok
subject=CN = victor, O = myteam
Getting CA Private Key
# edit `.kube/config` to have the same key and certificate name
```
    users:
    - name: minikube
      user:
        client-certificate: /home/victorprokhorov/.minikube/profiles/minikube/victor.crt
        client-key: /home/victorprokhorov/.minikube/profiles/minikube/victor.key
```
# not yet
$ kubectl auth can-i get pods
no
```
