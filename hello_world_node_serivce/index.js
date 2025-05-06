var express = require('express');
var app = express();
var port = 3000;
var version = 'v1.0.1';

app.get('/', (req, res) => {
	console.log(`${version}: `, req.url);
	res.send(`Hello World ${version}!`);
});

app.listen(port, () => {
	console.log(`Example app ${version} listening on port ${port}`);
});
