import superagent from 'superagent'
 
function http(url,data,io){
    superagent
    .get(url)
    .set('x-access-token', data.token)
    .end((err,res)=>{
        if(err) return console.error(err)
        console.log(res.body)
        io.emit('server:response', res.body)
    })
}


 const HandlerUrl = (data,io) =>{
    const base = 'http://localhost:300/api'

    switch(data.data){
        case 'Clima':
            http(`${base}/weather${data.locations}`,data,io)
        break;
        case 'Noticias':
            http(`${base}/newsf`,data,io)
        break;
        default:    
        console.log('no hay mas')
    }

}

export default HandlerUrl