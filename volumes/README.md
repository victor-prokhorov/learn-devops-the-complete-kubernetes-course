```sh
# write from a read from b
$ kubectl exec -i -t pod-a -- sh
/ # echo 'pod-a' > /data/messages.txt
/ # exit
$ kubectl exec -i -t pod-b -- sh
/ # echo 'pod-b' >> /data/messages.txt
/ # cat /data/messages.txt
pod-a
pod-b

# check the data from the volume
$ minikube ssh
$ sudo find / -name messages.txt 2>/dev/null
/mnt/sda1/hostpath-provisioner/default/shared-pvc/messages.txt
/tmp/hostpath-provisioner/default/shared-pvc/messages.txt
$ cat /mnt/sda1/hostpath-provisioner/default/shared-pvc/messages.txt
pod-a
pod-b
$ cat /tmp/hostpath-provisioner/default/shared-pvc/messages.txt
pod-a
pod-b

$ kubectl describe pv shared-pv
$ kubectl describe pvc shared-pvc
```
