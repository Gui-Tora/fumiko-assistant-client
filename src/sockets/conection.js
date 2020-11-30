import HandlerUrl from './data';
import {logIn} from './logIn'

const conectionIo = (io)=> {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)
    })
    io.on('client:LogIn', (socket)=>{
        console.log('logIn')
        logIn(socket)
    })
    io.on('client:Token', (socket)=>{
        console.log('token')
    })    
};
export default conectionIo 