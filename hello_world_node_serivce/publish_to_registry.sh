#!/bin/sh
set -e

if [ -z "$VERSION" ]
then
	echo 'set VERSION'
	exit 1
fi
echo "starting buliding and publishing for version $VERSION"
alias docker="$(which podman)"
docker login docker.io
docker build . -t hello-world-node-service:$VERSION
docker tag hello-world-node-service:$VERSION victorprokhorov/hello-world-node-service:$VERSION
docker push victorprokhorov/hello-world-node-service:$VERSION
