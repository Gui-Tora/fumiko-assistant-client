import superagent from 'superagent'

export const logIn = (socket)=>{
    if(data=='no'){
        const url = 'http://localhost:300/api/auth/signin'
        superagent
            .post(url)
            .send({
                "email":"fumiko@gmail.com",
                "password":"password"
            })
            .end((err,res)=>{
                if(err) console.err(err)
                console.log('logiado')
                console.log(res)
                socket.emit('server:Token', res.body.token)
            })
    }else{return}
} 