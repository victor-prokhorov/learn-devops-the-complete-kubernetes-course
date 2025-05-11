```sh
# since i'm on minikube i can't find no schedule effect on a control plane node
$ kubectl get nodes minikube -o yaml | less
# get a bit closer to prod env where we will not scale on control plane
$ kubectl taint nodes minikube node-role.kubernetes.io/control-plane=:NoSchedule

# now pod-anti-affinity.yaml correctly ignore control plane node and never schedule on this node
$ kubectl get pods -o wide
NAME                              READY   STATUS    RESTARTS   AGE   IP               NODE           NOMINATED NODE   READINESS GATES
pod-affinity-1-6cb846484c-blcmk   1/1     Running   0          33s   10.244.205.199   minikube-m02   <none>           <none>
pod-affinity-2-bc55d666b-4kdpm    1/1     Running   0          33s   10.244.205.201   minikube-m02   <none>           <none>
pod-affinity-2-bc55d666b-ghgg8    1/1     Running   0          33s   10.244.205.200   minikube-m02   <none>           <none>
pod-affinity-2-bc55d666b-p4qcc    1/1     Running   0          33s   10.244.205.202   minikube-m02   <none>           <none>
pod-affinity-3-dbb969ff8-552w2    1/1     Running   0          33s   10.244.151.22    minikube-m03   <none>           <none>
pod-affinity-3-dbb969ff8-q849v    1/1     Running   0          33s   10.244.151.23    minikube-m03   <none>           <none>
pod-affinity-3-dbb969ff8-wv6hp    1/1     Running   0          33s   10.244.151.24    minikube-m03   <none>           <none>
pod-affinity-4-5d77646f87-mskfp   0/1     Pending   0          33s   <none>           <none>         <none>           <none>

# let's confirm that the reason why it's not scheduled is because of the applied taint
$ kubectl describe pod/pod-affinity-4-5d77646f87-mskfp
Events:
  Type     Reason            Age    From               Message
  ----     ------            ----   ----               -------
  Warning  FailedScheduling  2m34s  default-scheduler  0/3 nodes are available: 1 node(s) had untolerated taint {node-role.kubernetes.io/control-plane: }, 2 node(s) didn't match pod anti-affinity rules. preemption: 0/3 nodes are available: 1 Preemption is not helpful for scheduling, 2 No preemption victims found for incoming pod.
```
```sh
$ kubectl taint nodes NODE-NAME type=specialnode:NoSchedule
$ kubectl taint nodes NODE-NAME testkey=testvalue:NoExecute
```
