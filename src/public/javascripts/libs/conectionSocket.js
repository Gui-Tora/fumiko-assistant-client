// function logIn(socket){
//     const TOKEN = sessionStorage.getItem('TOKEN')
//     if(TOKEN){
//         socket.emit('client:Token', TOKEN)
//     }else{
//         socket.emit('client:LogIn', 'no')
//     }
//     socket.on('server:Token',(data)=>{
//         sessionStorage.setItem("TOKEN",data)
//     })
// }

class Conection{
    
    constructor(socket, token){
        this.socket = socket
        this.token = token
    }
    
    logIn(){
        if(!this.token){
            this.socket.emit('client:LogIn', 'no')

            this.socket.on('server:Token',(data)=>{
                sessionStorage.setItem("TOKEN", data)
            })
        }
    }
    sendData(data,locations){
        layoutClient(data)
        const messgeClientServer={data,locations, token:this.token}
        console.log(messgeClientServer)
        this.socket.emit('client:message', messgeClientServer)
    }
    messageSimple(data){
        MessageSimple(data)
    }
    
}