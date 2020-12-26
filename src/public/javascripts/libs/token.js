function logIn(){
    if(!TOKEN){
        socket.emit('client:LogIn', 'no')
        socket.on('server:Token',(data)=>{
            sessionStorage.setItem("TOKEN", data)
        })
    }
}