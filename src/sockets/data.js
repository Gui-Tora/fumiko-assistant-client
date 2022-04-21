import superagent from 'superagent'
import tts from '../libs/Tss'

function http(url, data, socket, keyword) {
    superagent
        .get(url)
        .set('x-access-token', data.TOKEN)
        .end((err, res) => {
            if (err) return console.error(`error data: ${err}`)
            socket.emit('server:responseData', { res: res.body, keyword })
        })
}
function Joke(socket, keyword, keyWordsJoke) {
    superagent
        .get('http://api.icndb.com/jokes/random')
        .end((err, res) => {
            if (err) return console.error(`error data: ${err}`)
            socket.emit('server:responseData', { res: res.body.value.joke, keyword })
            tts(res.body.value.joke);
        })
}

const HandlerUrl = (data, socket) => {
    const base = 'http://localhost:300/api'
    console.log(data);
    switch (data.data) {
        case 'clima':
            http(`${base}/weather${data.LOCATION}`, data, socket, data.data)
            break;
        case 'noticias':
            http(`${base}/newsf`, data, socket, data.data)
            break;
        case 'chiste':
            Joke(socket, data.data, data.keyWordsJoke)
            break;
        default:
            console.log(socket.id)
            socket.emit('server:messageDefault', 'No entiendo lo que dices, perdon')
    }
}

export default HandlerUrl