const HandlerUrl = require('./libs/data');

module.exports = io => {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)
    
        socket.on('client:message', (data)=>{
            HandlerUrl(data,io)
        })
    })

};
