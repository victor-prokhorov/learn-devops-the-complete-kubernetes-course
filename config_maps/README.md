```sh
$ kubectl create configmap nginx-config --from-file=reverse_proxy.conf
configmap/nginx-config created

$ kubectl get configmap
NAME               DATA   AGE
kube-root-ca.crt   1      2d3h
nginx-config       1      56s

$ kubectl create -f nginx.yaml
pod/helloworld-nginx-app created

$ kubectl create -f nginx-service.yaml
service/helloworld-nginx-service created

$ minikube service helloworld-nginx-service --url
http://192.168.59.100:30318

# verify that we have express app that replied and server is nginx
$ curl http://192.168.59.100:30318 -vvvv
*   Trying 192.168.59.100:30318...
* Connected to 192.168.59.100 (192.168.59.100) port 30318 (#0)
> GET / HTTP/1.1
> Host: 192.168.59.100:30318
> User-Agent: curl/7.81.0
> Accept: */*
>
* Mark bundle as not supporting multiuse
< HTTP/1.1 200 OK
< Server: nginx/1.11.13
< Date: Thu, 08 May 2025 11:06:49 GMT
< Content-Type: text/html; charset=utf-8
< Content-Length: 12
< Connection: keep-alive
< X-Powered-By: Express
< ETag: W/"c-Lve95gjOVATpfV8EL5X4nxwjKHE"
<
* Connection #0 to host 192.168.59.100 left intact
Hello World!$

# confirm empirically that we have the right reverse proxy config and nginx running inside the pod
$ kubectl get pod
NAME                   READY   STATUS    RESTARTS   AGE
helloworld-nginx-app   2/2     Running   0          28m
$ kubectl exec -i -t helloworld-nginx-app -c nginx -- bash
root@helloworld-nginx-app:/# ps x
    PID TTY      STAT   TIME COMMAND
      1 ?        Ss     0:00 nginx: master process nginx -g daemon off;
      8 pts/0    Ss     0:00 bash
     14 pts/0    R+     0:00 ps x
root@helloworld-nginx-app:/# cat /etc/nginx/conf.d/reverse_proxy.conf
server {
    listen       80;
    server_name  localhost;
    location / {
        proxy_bind 127.0.0.1;
        proxy_pass http://127.0.0.1:3000;
    }
    error_page   500 502 503 504  /50x.html;
    location = /50x.html {
        root   /usr/share/nginx/html;
    }
}
```
