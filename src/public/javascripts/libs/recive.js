socket.on('server:response',(data)=>{
    layout.layoutServerClient(data)
})

socket.on('server:messageDefault',(data)=>{
    console.log(data)
    layout.MessageSimple(data)
})
