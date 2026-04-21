import express from 'express';
import http from 'http';

const app = express();
const server = http.createServer(app);

server.listen(9000, () => console.log("server is running on port 9000"));