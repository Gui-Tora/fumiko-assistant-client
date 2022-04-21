function ValidatorRecive(data) {
    let keyword = data.keyword
    switch (keyword) {
        case 'clima':
            layout.MessageTemperature(data.res.element)
            break;
        case 'noticias':
            layout.layoutNews(data.res)
            break;
        default:
            layout.MessageSimple(data.res)
    }
}

socket.on('server:responseData', (data) => {
    ValidatorRecive(data)
})

socket.on('server:messageDefault', (data) => {
    layout.MessageSimple(data)
})
socket.on('server:user', (data) => {
    sessionStorage.setItem('userEmail', data.user.email);
    document.querySelector('#user p').innerHTML = data.user.username
    layout.MessageIa(`Hola ${data.user.username} ¿como estas?`)
})