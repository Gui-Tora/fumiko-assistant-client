import HandlerUrl from './data';
import {logIn} from './logIn'


const conectionIo = (io)=> {
    io.on('connection', (socket)=>{
        console.log('new conection', socket.id)

        socket.on('client:LogIn', (data)=>{
            logIn(data,io)
        })

        socket.on('client:Token', (data)=>{
            console.log(data)
        })
    })    
};
export default conectionIo 