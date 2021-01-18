import HandlerUrl from './data';
import {logIn, logInUser} from './logIn'


const conectionIo = (io)=> {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)

        socket.on('client:LogIn', (data)=>{
            logIn(data,socket)
        })

        socket.on('client:message', (data)=>{
            HandlerUrl(data,socket)
        })
        
        socket.on('client:LogInUser', (data)=>{
            logInUser(data,socket)
        })
        
    })    
};
export default conectionIo 