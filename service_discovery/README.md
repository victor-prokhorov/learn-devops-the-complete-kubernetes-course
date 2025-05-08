```sh
$ minikube service helloworld-database-service --url
http://192.168.59.100:32064
$ kubectl get pods
NAME                                              READY   STATUS    RESTARTS   AGE
database                                          1/1     Running   0          31m
helloworld-database-deployment-5f9f745d95-4f5k4   1/1     Running   0          3m56s
helloworld-database-deployment-5f9f745d95-f2gxn   1/1     Running   0          3m56s
helloworld-database-deployment-5f9f745d95-gcvfs   1/1     Running   0          3m56s
$ kubectl logs helloworld-database-deployment-5f9f745d95-4f5k4
Example app listening at http://:::3000
Connection to db established
$ curl http://192.168.59.100:32064
Hello World! You are visitor number 14$ curl http://192.168.59.100:32064
Hello World! You are visitor number 15$ curl http://192.168.59.100:32064
Hello World! You are visitor number 16$ curl http://192.168.59.100:32064
Hello World! You are visitor number 17$
```

```sh
mysql> SHOW databases;
mysql> USE helloworld;
mysql> SELECT * FROM visits;
+----+---------------+
| id | ts            |
+----+---------------+
|  1 | 1746697913695 |
|  2 | 1746697917798 |
|  3 | 1746697918283 |
|  4 | 1746697918455 |
|  5 | 1746697918603 |
|  6 | 1746697918755 |
|  7 | 1746697918883 |
|  8 | 1746697918996 |
|  9 | 1746697919138 |
| 10 | 1746697919296 |
| 11 | 1746697919440 |
| 12 | 1746697919584 |
| 13 | 1746698153537 |
| 14 | 1746698167743 |
| 15 | 1746698168831 |
| 16 | 1746698169712 |
| 17 | 1746698170455 |
+----+---------------+
17 rows in set (0.00 sec)
```

```sh
$ kubectl run -i --tty busybox --image=busybox --restart=Never -- sh
If you don't see a command prompt, try pressing enter.
/ # nslookup helloworld-database-service
Server:		10.96.0.10
Address:	10.96.0.10:53

** server can't find helloworld-database-service.cluster.local: NXDOMAIN

Name:	helloworld-database-service.default.svc.cluster.local
Address: 10.107.197.163

** server can't find helloworld-database-service.cluster.local: NXDOMAIN


** server can't find helloworld-database-service.svc.cluster.local: NXDOMAIN

** server can't find helloworld-database-service.svc.cluster.local: NXDOMAIN

/ # nslookup database-service
Server:		10.96.0.10
Address:	10.96.0.10:53

** server can't find database-service.cluster.local: NXDOMAIN

Name:	database-service.default.svc.cluster.local
Address: 10.97.57.20


** server can't find database-service.cluster.local: NXDOMAIN

** server can't find database-service.svc.cluster.local: NXDOMAIN

** server can't find database-service.svc.cluster.local: NXDOMAIN

/ # telnet helloworld-database-service 3000
Connected to helloworld-database-service
GET /

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 38
ETag: W/"26-yXe8ZoOz6MhHr7TUFD0BRQg/P+o"
Date: Thu, 08 May 2025 10:28:51 GMT
Connection: close

Hello World! You are visitor number 18Connection closed by foreign host
```
