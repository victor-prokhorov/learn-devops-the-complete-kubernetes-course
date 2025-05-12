- get certs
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
        client-certificate: /home/victorprokhorov/.minikube/profiles/minikube/client.crt
        client-key: /home/victorprokhorov/.minikube/profiles/minikube/client.key
    - name: victor
      user:
        client-certificate: /home/victorprokhorov/learn-devops-the-complete-kubernetes-course/users/victor.crt
        client-key: /home/victorprokhorov/learn-devops-the-complete-kubernetes-course/users/victor.pem
```
# not yet
$ kubectl auth can-i get pods
no
```

- create admin user
```sh
$ kubectl config set-credentials victor --client-certificate=victor.crt --client-key=victor.pem
$ kubectl config set-context victor --cluster=minikube --user victor
$ kubectl config get-contexts
CURRENT   NAME       CLUSTER                     AUTHINFO   NAMESPACE
*         minikube   minikube                    minikube   default
          victor     kubernetes.victor.cluster   victor
$ kubectl config set-credentials victor --client-certificate=victor.crt --client-key=victor.pem
User "victor" set.
$ kubectl config set-context victor --cluster=minikube --user victor
Context "victor" modified.
$ kubectl config get-contexts
CURRENT   NAME       CLUSTER    AUTHINFO   NAMESPACE
          minikube   minikube   minikube   default
*         victor     minikube   victor
# which shows that at this point i'm authenticated but still have no authorizatons
$ kubectl get nodes
Error from server (Forbidden): nodes is forbidden: User "victor" cannot list resource "nodes" in API group "" at the cluster scope
# now let's switch back the current admin user in minikube cluster to add new admin user
$ kubectl config use-context minikube
Switched to context "minikube".
# make sure the * is at the current admin
$ kubectl config get-contexts
CURRENT   NAME       CLUSTER    AUTHINFO   NAMESPACE
*         minikube   minikube   minikube   default
          victor     minikube   victor
# now we apply rbac authorization
$ kubectl apply -f admin_user.yaml
clusterrolebinding.rbac.authorization.k8s.io/admin-user configured
$ kubectl auth can-i get pods
yes
$ kubectl get nodes
```

- granular access to data
```sh
$ kubectl apply -f user.yaml
role.rbac.authorization.k8s.io/pod-writer created
rolebinding.rbac.authorization.k8s.io/write-pods created
```
