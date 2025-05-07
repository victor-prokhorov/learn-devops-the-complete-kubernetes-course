var express = require('express');
var app = express();
var port = 3000;
var version = 'v1.0.2';

app.get('/', (req, res) => {
	console.log(`${version}: `, req.url);
	res.send(`Hello World ${version}!`);
});

app.get('/healthcheck', (req, res) => {
	console.log(`${version}: `, req.url);
	res.send(`OK ${version}!`);
});

app.get('/kill', (req, res) => {
	console.log(`${version}: `, req.url);
	process.exit(1);
});

app.listen(port, () => {
	console.log(`Example app ${version} listening on port ${port}`);
});
