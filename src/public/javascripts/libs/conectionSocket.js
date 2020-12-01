function logIn(socket){
    const TOKEN = sessionStorage.getItem('TOKEN')
    if(TOKEN){
        socket.emit('client:Token', TOKEN)
    }else{
        socket.emit('client:LogIn', 'no')
    }
    socket.on('server:Token',(data)=>{
        sessionStorage.setItem("TOKEN",data)
    })
}
