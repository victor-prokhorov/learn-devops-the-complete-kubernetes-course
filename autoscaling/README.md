```sh
# from where we read metrics
$ minikube addons enable metrics-server

# generate load
$ kubectl run -i --tty busybox --image=busybox --restart=Never -- sh
If you don't see a command prompt, try pressing enter.
/ # while true; do wget -q -O- http://hpa-example.default.svc.cluster.local:31001; done

$ watch -n 1 kubectl get pods -l app=hpa-example

# initial state
Every 1.0s: kubectl get pods -l app=hpa-example                                                         pop-os: Sat May 10 13:00:14 2025

NAME                           READY   STATUS    RESTARTS        AGE
hpa-example-666db847cf-7lg9q   1/1     Running   1 (5m40s ago)   18h

# while generating load
Every 1.0s: kubectl get pods -l app=hpa-example                                                         pop-os: Sat May 10 13:00:46 2025

NAME                           READY   STATUS    RESTARTS        AGE
hpa-example-666db847cf-7lg9q   1/1     Running   1 (6m12s ago)   18h
hpa-example-666db847cf-njd7r   1/1     Running   0               9s
hpa-example-666db847cf-pvv58   1/1     Running   0               9s
hpa-example-666db847cf-svbt9   1/1     Running   0               9s

# autoscaled back
Every 1.0s: kubectl get pods -l app=hpa-example                                                         pop-os: Sat May 10 13:08:36 2025

NAME                           READY   STATUS    RESTARTS      AGE
hpa-example-666db847cf-7lg9q   1/1     Running   1 (14m ago)   18h

$ kubectl describe horizontalpodautoscaler.autoscaling/hpa-example-autoscaler
  Normal   SuccessfulRescale             6m55s              horizontal-pod-autoscaler  New size: 4; reason: cpu resource utilization (percentage of request) above target
  Normal   SuccessfulRescale             10s                horizontal-pod-autoscaler  New size: 1; reason: All metrics below target
```
