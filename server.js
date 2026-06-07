const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('jobs.json');
const middlewares = jsonServer.defaults();
server.use(cors({
  origin: 'https://vuejobs-seven.vercel.app',
  credentials: true
}));
const port = process.env.PORT || 3001; // Uses cloud provider port

server.use(middlewares);
server.use(router);
server.listen(port, () => {
    console.log(`JSON Server is running on port ${port}`);
});