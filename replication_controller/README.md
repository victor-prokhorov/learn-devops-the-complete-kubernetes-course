```sh
$ kubectl get pods
$ kubectl scale --replicas 4 -f replication_controller.yaml
```

```sh
$ kubectl get deployments
$ kubectl get rs
$ kubectl get pods --show-labels
$ kubectl rollout status deployment/helloworld
$ kubectl set image deployment/helloworld helloworld-container=helloworld-container:2.0.0
$ kubectl rollout undo deployment/helloworld --to-revision=n
```
