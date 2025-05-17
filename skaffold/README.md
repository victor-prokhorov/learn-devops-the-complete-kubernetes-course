- stderr: "X Exiting due to ENV_MULTINODE_CONFLICT: The docker-env command is incompatible with multi-node clusters. Use the 'registry' add-on: https://minikube.sigs.k8s.io/docs/handbook/registry/\n" 
- it looks like as of today you need to make skaffold belive you are not using minikube https://github.com/GoogleContainerTools/skaffold/issues/5494
```sh
$ kubectl config get-contexts
CURRENT   NAME       CLUSTER    AUTHINFO   NAMESPACE
*         minikube   minikube   minikube   default
          victor     minikube   victor
$ kubectl config rename-context minikube my-local-cluster
Context "minikube" renamed to "my-local-cluster".
$ export SKAFFOLD_KUBE_CONTEXT=my-local-cluster
$ skaffold dev
WARN[0000] Could not get docker context: starting command docker context inspect --format {{.Endpoints.docker.Host}}: exec: "docker": executable file not found in $PATH, falling back to the default docker host  subtask=-1 task=DevLoop
Generating tags...
```
