function logIn(socket){
    const TOKEN = sessionStorage.getItem('Token')
    if(TOKEN){
        socket.emit('client:Token', TOKEN)
    }else{
        socket.emit('client:LogIn', 'no')
    }
    socket.on('server:Token',(data)=>{console.log(data)})
}