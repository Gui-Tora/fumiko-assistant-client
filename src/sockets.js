const HandlerUrl = require('./libs/data');

const conectionIo = ()=> {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)
    
        socket.on('client:message', (data)=>{
            HandlerUrl(data,io)
        })
    })

};
export default conectionIo 