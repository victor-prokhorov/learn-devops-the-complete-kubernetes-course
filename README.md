- https://www.udemy.com/course/learn-devops-the-complete-kubernetes-course/
- https://github.com/wardviaene/kubernetes-course
- https://kubernetes.io/docs/reference/kubectl/
- https://kops.sigs.k8s.io/
- https://podman.io/
- `alias docker="$(which podman)"`
- https://minikube.sigs.k8s.io/docs/start/
- hello minikube
```sh
$ kubectl create deployment hello-minikube --image=gcr.io/google-containers/echoserver:1.10
$ kubectl expose deployment hello-minikube --type=NodePort --port=8080
$ minikube service hello-minikube
```
- https://quickref.me/yaml.html
- collect for llms
```sh
for f in *; do [ -f "$f" ] && echo "$f" && cat "$f"; done | xclip -selection clipboard
```
- the course uses now archived https://github.com/kubernetes-retired/heapster
