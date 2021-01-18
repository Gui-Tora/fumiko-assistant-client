import superagent from 'superagent'

export const logIn = (data, io) => {
    if (data == 'no') {
        const url = 'https://fumiko-brain-c.herokuapp.com/api/auth/signin'
        superagent
            .post(url)
            .send({
                "email": "fumiko@gmail.com",
                "password": "Fumiko2021@B"
            })
            .end((err, res) => {
                if (err) console.error(err)
                console.log('logiado')
                io.emit('server:Token', res.body.token)
            })
    } else { return }
}

export const logInUser = (data, io) => {
    const base = 'http://localhost:300/api'
    superagent
        .post(`${base}/auth/me${data.trim()}`)
        .end((err, res) => {
            if (err) console.error(err)
            io.emit('server:user', res.body)
        })
}
