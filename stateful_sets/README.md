- https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/
- https://stackoverflow.com/a/52713482
```text
StatefulSets are valuable for applications that require one or more of the following.

    Stable, unique network identifiers.
    Stable, persistent storage.
    Ordered, graceful deployment and scaling.
    Ordered, automated rolling updates.
```
```sh
$ kubectl apply -f cassandra.yaml
statefulset.apps/cassandra configured
service/cassandra unchanged
$ kubectl get pods -l app=cassandra
NAME          READY   STATUS    RESTARTS   AGE
cassandra-0   1/1     Running   0          3m12s
cassandra-1   1/1     Running   0          2m57s
# we kill a pod
$ kubectl delete pod cassandra-0
pod "cassandra-0" deleted
# and observe it is back with the same name
$ kubectl get pods -l app=cassandra
NAME          READY   STATUS    RESTARTS   AGE
cassandra-0   1/1     Running   0          27s
cassandra-1   1/1     Running   0          4m18s
# headless service gives us stable dns
$ kubectl exec -it cassandra-0 -- bash
root@cassandra-0:/# ping cassandra-1.cassandra
PING cassandra-1.cassandra.default.svc.cluster.local (10.244.0.87): 56 data bytes
64 bytes from 10.244.0.87: icmp_seq=0 ttl=64 time=0.072 ms
64 bytes from 10.244.0.87: icmp_seq=1 ttl=64 time=0.086 ms
64 bytes from 10.244.0.87: icmp_seq=2 ttl=64 time=0.052 ms
--- cassandra-1.cassandra.default.svc.cluster.local ping statistics ---
3 packets transmitted, 3 packets received, 0% packet loss
round-trip min/avg/max/stddev = 0.052/0.070/0.086/0.000 ms
```
