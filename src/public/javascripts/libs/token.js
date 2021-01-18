const Token={
    validator:()=>{
        if (!TOKEN) {
            Token.login()
        } else if(TOKEN==null || TOKEN=='null'){
            Token.login()
        }
    },
    login:()=>{
        socket.emit('client:LogIn', 'no')
        socket.on('server:Token', (data) => sessionStorage.setItem("TOKEN", data) )
    },
    tokenUser:()=>{
        sessionStorage.setItem("TOKENU", document.querySelector('#TOKENU').textContent)
        const TOKENU = sessionStorage.getItem('TOKENU')
        socket.emit('client:LogInUser', TOKENU)
    }
}