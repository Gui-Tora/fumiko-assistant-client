function ValidatorRecive(data){
    let keyword = data.keyword
    switch(keyword){
        case 'clima' :
            layout.MessageTemperature(data.res.element)
        break;
        case 'noticias':
            while(cantNews){

                layout.layoutNews(data.res)
            }
        break;
        default:
            console.log(keyword)
    }
}

socket.on('server:response',(data)=>{
    ValidatorRecive(data)
})

socket.on('server:messageDefault',(data)=>{
    layout.MessageSimple(data)
})
