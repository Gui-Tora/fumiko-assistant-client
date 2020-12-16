import { token } from 'morgan';
import HandlerUrl from './data';
import {logIn} from './logIn'


const conectionIo = (io)=> {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)

        socket.on('client:LogIn', (data)=>{
            logIn(data,socket)
        })

        socket.on('client:message', (data)=>{
            HandlerUrl(data,socket)
        })
        
    })    
};
export default conectionIo 