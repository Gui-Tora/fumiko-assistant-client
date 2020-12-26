const send = {
    Send:(data)=>{
        layout.layoutClient(data)
        const messgeClientServer= {data,LOCATION, TOKEN}
        console.log(messgeClientServer)
        socket.emit('client:message', messgeClientServer)
    },

    Validator:()=>{
        if(inputMessage.value == ''){
            layout.messageSimple('Plis type a message')
        }else{
            send.Send(inputMessage.value)
            inputMessage.value=''
        }
    }

}
inputMessage.addEventListener('keypress',(e)=> e.key=='Enter' ? send.Validator() : 'no' );
btnSend.addEventListener('click', ()=> send.Validator()); 