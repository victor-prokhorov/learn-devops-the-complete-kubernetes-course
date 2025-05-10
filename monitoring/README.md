- the course uses deprecated https://github.com/kubernetes-retired/heapster i will go with prometheus and grafana instead
- https://helm.sh/docs/intro/install/
```sh
$ helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
$ helm repo add grafana https://grafana.github.io/helm-charts
$ helm repo update

$ helm install prometheus prometheus-community/prometheus
Get the Prometheus server URL by running these commands in the same shell:
  export POD_NAME=$(kubectl get pods --namespace default -l "app.kubernetes.io/name=prometheus,app.kubernetes.io/instance=prometheus" -o jsonpath="{.items[0].metadata.name}")
  kubectl --namespace default port-forward $POD_NAME 9090

$ helm repo update
Hang tight while we grab the latest from your chart repositories...
1. Get your 'admin' user password by running:

   kubectl get secret --namespace default grafana -o jsonpath="{.data.admin-password}" | base64 --decode ; echo


2. The Grafana server can be accessed via port 80 on the following DNS name from within your cluster:

   grafana.default.svc.cluster.local

   Get the Grafana URL to visit by running these commands in the same shell:
     export POD_NAME=$(kubectl get pods --namespace default -l "app.kubernetes.io/name=grafana,app.kubernetes.io/instance=grafana" -o jsonpath="{.items[0].metadata.name}")
     kubectl --namespace default port-forward $POD_NAME 3000

3. Login with the password from step 1 and the username: admin
```

```sh
$ curl -I http://localhost:9090/-/healthy
HTTP/1.1 200 OK

# check that we can reach prometheur server from grafana
$ kubectl exec -it pod/grafana-7b756b777b-kpt2d -- bash
grafana-7b756b777b-kpt2d:/usr/share/grafana$ curl -v prometheus-server:80/-/healthy
* Host prometheus-server:80 was resolved.
* IPv6: (none)
* IPv4: 10.105.171.154
*   Trying 10.105.171.154:80...
* Connected to prometheus-server (10.105.171.154) port 80
* using HTTP/1.x
> GET /-/healthy HTTP/1.1
> Host: prometheus-server
> User-Agent: curl/8.12.1
> Accept: */*
>
* Request completely sent off
< HTTP/1.1 200 OK
< Date: Fri, 09 May 2025 15:23:21 GMT
< Content-Length: 30
< Content-Type: text/plain; charset=utf-8
<
Prometheus Server is Healthy.
* Connection #0 to host prometheus-server left intact

# prometheus server url to add data source connection in grafana
$ kubectl exec -it grafana-7b756b777b-kpt2d -- curl -I http://prometheus-server.default.svc.cluster.local:80/-/healthy
HTTP/1.1 200 OK
```

```sh
$ helm list -A
$ helm uninstall prometheus
$ helm uninstall grafana
$ kubectl get pods
No resources found in default namespace.
```
