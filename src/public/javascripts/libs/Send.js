const send = {
    Send: (message) => {
        layout.layoutClient(message)
        Context(message);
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