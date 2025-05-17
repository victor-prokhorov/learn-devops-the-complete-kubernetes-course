```sh
# rename back to minikube otherwise ingress addons want start
$ kubectl config rename-context my-local-cluster minikube
$ istioctl install --set profile=demo -y
$ kubectl get pods -n istio-system
NAME                                    READY   STATUS    RESTARTS   AGE
istio-egressgateway-675cdb9f4b-nptqf    1/1     Running   0          2m26s
istio-ingressgateway-6cd9bc7f5b-ks86l   1/1     Running   0          2m26s
istiod-7f898458c5-bjlxm                 1/1     Running   0          2m50s
$ kubectl label namespace default istio-injection=enabled
# let's start with a demo
$ kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/bookinfo/platform/kube/bookinfo.yaml
# it take quit a while to pull all images
$ watch -n 1 kubectl get pods
Every 1.0s: kubectl get pods                                                           pop-os: Sat May 17 15:28:20 2025

NAME                             READY   STATUS    RESTARTS   AGE
details-v1-684d4f87d4-dbptv      2/2     Running   0          6m44s
productpage-v1-b96964b8f-n5nw8   1/2     Running   0          6m44s
ratings-v1-5fbdcb594d-bs9ls      2/2     Running   0          6m44s
reviews-v1-7bbf79f58d-nl6nj      1/2     Running   0          6m44s
reviews-v2-86f65648b8-frd4s      1/2     Running   0          6m44s
reviews-v3-74d7f98ccb-g5cz8      1/2     Running   0          6m44s

# now apply the gateway
$ kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/bookinfo/networking/bookinfo-gateway.yaml
# try it
$ export INGRESS_HOST=$(minikube ip)
$ export INGRESS_PORT=$(kubectl -n istio-system get service istio-ingressgateway -o jsonpath='{.spec.ports[?(@.name=="http2")].nodePort}')
$ curl http://$INGRESS_HOST:$INGRESS_PORT/productpage
```

```sh
$ kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/addons/jaeger.yaml
$ kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/addons/kiali.yaml
$ kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/addons/prometheus.yaml
$ kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/addons/grafana.yaml
$ kubectl get svc -n istio-system
$ kubectl get pods -n istio-system -l app=jaeger
$ istioctl dashboard kiali
$ istioctl dashboard jaeger
```
