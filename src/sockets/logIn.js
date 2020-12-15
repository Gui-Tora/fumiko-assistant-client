import superagent from 'superagent'

export const logIn = (data,io)=>{
    if(data=='no'){
        const url = 'http://localhost:300/api/auth/signin'
        superagent
            .post(url)
            .send({
                "email":"fumiko@gmail.com",
                "password":"password"
            })
            .end((err,res)=>{
                if(err) console.error(err)
                console.log('logiado')
                io.emit('server:Token', res.body.token)
            })
    }else{return}
} 