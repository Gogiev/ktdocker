const http = require('http');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
    console.log(`Request at: ${new Date().toISOString()}`);
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Hello from KT2');
    } else {
        res.writeHead(404);
        res.end();
    }
});
server.listen(port, () => console.log(`Server running on port ${port}`));
