const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('fruits.json');
const middleWare = jsonServer.defaults();
const cors = require('cors');

server.use(cors());
server.use(middleWare);
server.use(router);

const PORT = 3000;
const HOST = 'http://localhost';

server.listen(PORT, () => {
    console.log(`Server on ${HOST}:${PORT}`);
});