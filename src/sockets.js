module.exports = io => {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)
    
        socket.on('client:message', (data)=>{
            switch(data){
                case 'hola':
                    io.emit('server:res', 'Hola soy fumiko')
                break;
            }
        })
    })

};
