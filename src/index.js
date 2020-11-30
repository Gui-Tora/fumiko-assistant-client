import app from  "./app";
import socketIO from  'socket.io'
import conectionIo from './sockets/conection'

const server = app.listen(app.get("port"));
console.log("Server on port", app.get('port'));

// WebSockets
const io = socketIO(server);
conectionIo(io)