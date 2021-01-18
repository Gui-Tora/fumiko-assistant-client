const send = {
    Send: (data) => {
        layout.layoutClient(data)
        const messgeClientServer = { data, LOCATION, TOKEN }
        console.log(messgeClientServer)
        socket.emit('client:message', messgeClientServer)
    },
    Validator: () => {
        if (inputMessage.value == '') {
            alertify.notify('Plis type a message', 'success', 4)
        } else {
            send.Send(inputMessage.value)
            inputMessage.value = ''
        }
    }

}
inputMessage.addEventListener('keypress', (e) => e.key == 'Enter' ? send.Validator() : 'no');
btnSend.addEventListener('click', () => send.Validator()); 