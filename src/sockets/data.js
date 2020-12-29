import superagent from 'superagent'
 

function http(url,data,socket,keyword){+
    superagent
    .get(url)
    .set('x-access-token', data.TOKEN)
    .end((err,res)=>{
        if(err) return console.error(`error data: ${err}`)
        socket.emit('server:response', {res:res.body,keyword})
    })
}


 const HandlerUrl = (data,socket) =>{
    const base = 'https://fumiko-brain-c.herokuapp.com/api'
    
    switch(data.data){
        case 'clima':
            http(`${base}/weather${data.LOCATION}`,data,socket,data.data)
        break;
        case 'noticias':
            http(`${base}/newsf`,data,socket, data.data)
        break;
        default:
            console.log(socket.id)
            socket.emit('server:messageDefault', 'No entiendo lo que dices, perdon')
    }

}

export default HandlerUrl