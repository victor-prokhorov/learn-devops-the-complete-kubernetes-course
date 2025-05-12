```sh
$ kubectl apply -f resource_quota.yaml
namespace/myspace created
resourcequota/compute-quota created
resourcequota/object-quota created
$ kubectl apply -f helloworld_no_quotas.yaml
deployment.apps/helloworld-deployment created
# nothing ready
$ kubectl get deployment --namespace=myspace
NAME                    READY   UP-TO-DATE   AVAILABLE   AGE
helloworld-deployment   0/3     0            0           27s
# desired is set to 3 but nothing yet
$ kubectl get rs --namespace=myspace
NAME                              DESIRED   CURRENT   READY   AGE
helloworld-deployment-dd8c779ff   3         0         0       65s
# we can see that this is because of the quotas on compute
$ kubectl describe rs/helloworld-deployment-dd8c779ff --namespace=myspace
Events:
  Type     Reason        Age                    From                   Message
  ----     ------        ----                   ----                   -------
  Warning  FailedCreate  5m26s                  replicaset-controller  Error creating: pods "helloworld-deployment-dd8c779ff-929gv" is forbidden: failed quota: compute-quota: must specify limits.cpu for: k8s-demo; limits.memory for: k8s-demo; requests.cpu for: k8s-demo; requests.memory for: k8s-demo
$ kubectl delete namespace myspace
```

```sh
$ kubectl apply -f resource_quota.yaml
$ kubectl create -f helloworld_with_quotas.yaml
$ kubectl get pods --namespace=myspace
NAME                                     READY   STATUS    RESTARTS   AGE
helloworld-deployment-79b58d5886-6g549   1/1     Running   0          16s
helloworld-deployment-79b58d5886-rvrgz   1/1     Running   0          16s
$ kubectl get quota --namespace=myspace
NAME            AGE   REQUEST                                                                                                                                   LIMIT
compute-quota   79s   requests.cpu: 400m/1, requests.memory: 1Gi/1Gi                                                                                            limits.cpu: 800m/2, limits.memory: 2Gi/2Gi
object-quota    79s   configmaps: 1/10, persistentvolumeclaims: 0/4, replicationcontrollers: 0/20, secrets: 0/10, services: 0/10, services.loadbalancers: 0/2
$ kubectl describe quota/compute-quota --namespace=myspace
Name:            compute-quota
Namespace:       myspace
Resource         Used  Hard
--------         ----  ----
limits.cpu       800m  2
limits.memory    2Gi   2Gi
requests.cpu     400m  1
requests.memory  1Gi   1Gi
```

```sh
# it is also possible to apply the default limits
kubectl apply -f defaults.yaml
```
