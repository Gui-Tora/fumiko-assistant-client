import superagent from 'superagent'
 

function http(url,data,socket){+
    console.log(data)
    superagent
    .get(url)
    .set('x-access-token', data.TOKEN)
    .end((err,res)=>{
        if(err) return console.error(`error data: ${err}`)
        socket.emit('server:response', res.body)
    })
}


 const HandlerUrl = (data,socket) =>{
    const base = 'http://localhost:300/api'

    switch(data.data){
        case 'Clima':
            http(`${base}/weather${data.LOCATION}`,data,io)
        break;
        case 'Noticias':
            http(`${base}/newsf`,data,socket)
        break;
        default:
            console.log(socket.id)
            socket.emit('server:messageDefault', 'No entiendo lo que dices, perdon')
    }

}

export default HandlerUrl