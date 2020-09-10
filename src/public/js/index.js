const messages = document.getElementById('messages');
const input = document.getElementById('message');
const btnSend = document.getElementById('btnSend');

function init(){
    //conecion con el server
    const socket = io()
    function emit(m){
        console.log(m)
        socket.emit('client:message', m)
    }

    socket.on('server:res',(data)=>{
        messages.insertAdjacentHTML('beforeend',`<li class="list-group-item" id="IaMessge"> ${data}</li>`);
    })

    //Funcion inicial
    function send(){
        if(input.value == ''){
            document.getElementById('TextP').style.display = 'block';
        }else{
            document.getElementById('TextP').style.display = 'none';
            let Cmessage = message.value
            emit(Cmessage)
            messages.insertAdjacentHTML('beforeend',`<li class="list-group-item" id="UserMessage"> ${message.value}</li>`);
            input.value=''
        }
    }
    input.addEventListener('keypress',(e)=> e.key=='Enter' ? send() : 'no' );
    btnSend.addEventListener('click', ()=>send());    
}
document.addEventListener('DOMContentLoaded', init);