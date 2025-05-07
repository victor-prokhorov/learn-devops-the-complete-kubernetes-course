import express from 'express';

console.log('app starting...');

await new Promise(resolve => setTimeout(resolve, 30000));

var app = express();
var port = 3000;
var version = 'v1.0.4';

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

app.get('/busyloop', (req, res) => {
	console.log(`${version}: `, req.url);
	while (true) {
		var x = 0;
		for (var i = 0; i < 1000000000; i++) {
			x += i;
		}
		console.log('busyloop...');
	}
});

// just to have a clear idea why we ping the route
app.get('/readinesscheck', async (req, res) => {
	console.log(`${version}: `, req.url);
	res.send(`Ready ${version}!`);
});

app.listen(port, () => {
	console.log(`app ${version} listening on port ${port}`);
});
