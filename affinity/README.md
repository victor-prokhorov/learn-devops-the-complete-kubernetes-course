- requiredDuringSchedulingIgnoredDuringExecution
```sh
# no pods scheduled because affinity not matching
$ kubectl get pods
NAME                            READY   STATUS    RESTARTS   AGE
node-affinity-84d548475-j8m8l   0/1     Pending   0          63s
node-affinity-84d548475-jh6p5   0/1     Pending   0          63s
node-affinity-84d548475-mgqq5   0/1     Pending   0          63s
$ kubectl describe pod node-affinity-84d548475-j8m8l
Events:
  Type     Reason            Age   From               Message
  ----     ------            ----  ----               -------
  Warning  FailedScheduling  102s  default-scheduler  0/3 nodes are available: 3 node(s) didn't match Pod's node affinity/selector. preemption: 0/3 nodes are available: 3 Preemption is not helpful for scheduling.

# assign the label
$ kubectl label node minikube-m02 env=dev
# observe that all pods were assigned to the node with the label that would match the affinity rule
$ kubectl get pods -o wide
NAME                            READY   STATUS    RESTARTS   AGE   IP               NODE           NOMINATED NODE   READINESS GATES
node-affinity-84d548475-j8m8l   1/1     Running   0          13m   10.244.205.197   minikube-m02   <none>           <none>
node-affinity-84d548475-jh6p5   1/1     Running   0          13m   10.244.205.198   minikube-m02   <none>           <none>
node-affinity-84d548475-mgqq5   1/1     Running   0          13m   10.244.205.199   minikube-m02   <none>           <none>

# unassign the label
$ kubectl label node minikube-m02 env-
# kill all nodes
$ kubectl delete pods --all
# observe yet again that no nodes match affinity
$ kubectl describe pod/node-affinity-84d548475-9qnks
0/3 nodes are available: 3 node(s) didn't match Pod's node affinity/selector.
```
- preferredDuringSchedulingIgnoredDuringExecution
```sh
$ kubectl get nodes
NAME           STATUS   ROLES           AGE     VERSION
minikube       Ready    control-plane   4d8h    v1.32.0
minikube-m02   Ready    <none>          3h51m   v1.32.0
minikube-m03   Ready    <none>          3h42m   v1.32.0

# let's label both nodes as dev env
$ kubectl label node minikube-m02 env=dev
node/minikube-m02 labeled
$ kubectl label node minikube-m03 env=dev
node/minikube-m03 labeled

# but only one of the node get preferred affinity for the team label
$ kubectl label node minikube-m03 team=engineering-project1
node/minikube-m03 labeled

# we start with pods distributed across both nodes
$ kubectl get pods -o wide
NAME                             READY   STATUS    RESTARTS   AGE     IP               NODE           NOMINATED NODE   READINESS GATES
node-affinity-7dcd558f65-c8gzs   1/1     Running   0          3m13s   10.244.151.5     minikube-m03   <none>           <none>
node-affinity-7dcd558f65-k622z   1/1     Running   0          3m17s   10.244.205.204   minikube-m02   <none>           <none>
node-affinity-7dcd558f65-wlf26   1/1     Running   0          9m23s   10.244.205.201   minikube-m02   <none>           <none>

# let's kill a pod from the node that have lower affinity score and observe that team label will outweight
$ kubectl delete pod/node-affinity-7dcd558f65-k622z
pod "node-affinity-7dcd558f65-k622z" deleted
$ kubectl get pods -o wide
NAME                             READY   STATUS    RESTARTS   AGE     IP               NODE           NOMINATED NODE   READINESS GATES
node-affinity-7dcd558f65-c8gzs   1/1     Running   0          4m45s   10.244.151.5     minikube-m03   <none>           <none>
node-affinity-7dcd558f65-gvmk2   1/1     Running   0          42s     10.244.151.6     minikube-m03   <none>           <none>
node-affinity-7dcd558f65-wlf26   1/1     Running   0          10m     10.244.205.201   minikube-m02   <none>           <none>

# and again
$ kubectl delete pod/node-affinity-7dcd558f65-wlf26
pod "node-affinity-7dcd558f65-wlf26" deleted
$ kubectl get pods -o wide
NAME                             READY   STATUS    RESTARTS   AGE     IP             NODE           NOMINATED NODE   READINESS GATES
node-affinity-7dcd558f65-c8gzs   1/1     Running   0          5m54s   10.244.151.5   minikube-m03   <none>           <none>
node-affinity-7dcd558f65-gvmk2   1/1     Running   0          111s    10.244.151.6   minikube-m03   <none>           <none>
node-affinity-7dcd558f65-qq6b5   1/1     Running   0          44s     10.244.151.7   minikube-m03   <none>           <none>
```
- podAffinity requiredDuringSchedulingIgnoredDuringExecution
```sh
# both pods scheduled on the same node (due to pod affinity)
$ kubectl get pods -o wide
NAME                              READY   STATUS    RESTARTS   AGE   IP              NODE           NOMINATED NODE   READINESS GATES
pod-affinity-1-6cb846484c-stjx5   1/1     Running   0          16m   10.244.151.11   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-lb7pd    1/1     Running   0          16m   10.244.151.12   minikube-m03   <none>           <none>

# let's delete the node and observe new pod being scheduled again on a same node
$ kubectl delete pod/pod-affinity-2-bc55d666b-lb7pd
pod "pod-affinity-2-bc55d666b-lb7pd" deleted

# correctly scheduled on the same node
$ kubectl get pods -o wide
NAME                              READY   STATUS    RESTARTS   AGE   IP              NODE           NOMINATED NODE   READINESS GATES
pod-affinity-1-6cb846484c-stjx5   1/1     Running   0          17m   10.244.151.11   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-l4pc8    1/1     Running   0          16s   10.244.151.13   minikube-m03   <none>           <none>

# let's verify it's not just random by scaling it up to 5 pods (all on the same node)
$ kubectl scale --replicas=5 deployment/pod-affinity-2
deployment.apps/pod-affinity-2 scaled
$ kubectl get pods -o wide
NAME                              READY   STATUS              RESTARTS   AGE   IP              NODE           NOMINATED NODE   READINESS GATES
pod-affinity-1-6cb846484c-stjx5   1/1     Running             0          19m   10.244.151.11   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-cv9bz    1/1     Running             0          6s    10.244.151.16   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-l4pc8    1/1     Running             0          2m    10.244.151.13   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-pjccc    1/1     Running             0          6s    10.244.151.15   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-vj598    1/1     Running             0          6s    10.244.151.14   minikube-m03   <none>           <none>
pod-affinity-2-bc55d666b-vnb46    0/1     ContainerCreating   0          6s    <none>          minikube-m03   <none>           <none>
```
- pod anti-affinity:
    - pod1 scheduled on n1 (where n1 is a random node, it can be any node)
    - pod2 must be with pod1 = n1
    - pod3 must avoid pod1 = n2
    - pod4 must avoid pod1 and pod3 (n1 and n2), it must go on other node (n3 for example)
