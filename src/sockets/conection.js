import HandlerUrl from './data';
import {logIn, logInUser} from './logIn'


const conectionIo = (io)=> {
    io.on('connection', (socket)=>{
        
        console.log('new conection', socket.id)
        socket.on('client:message', (data)=>{
            HandlerUrl(data,socket)
        })
        
    })    
};
export default conectionIo 