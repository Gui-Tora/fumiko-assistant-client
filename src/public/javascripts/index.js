const messages = document.getElementById('messages');
const input = document.getElementById('message');
const btnSend = document.getElementById('btnSend');

function init(){
    getLocation()
    
    //conecion con el server
    const socket = io()
    conectionSocket(socket)

    socket.on('server:res',(data)=>{
        console.log(`Index: ${data}`)
        layoutClient(data)
    })

    //Funcion inicial
    function send(){
        if(input.value == ''){
            document.getElementById('TextP').style.display = 'block';
        }else{
            document.getElementById('TextP').style.display = 'none';
            conectionSocket(message.value,socket)
            messages.insertAdjacentHTML('beforeend',`<li class="list-group-item" id="UserMessage"> ${message.value}</li>`);
            input.value=''
        }
    }
    input.addEventListener('keypress',(e)=> e.key=='Enter' ? send() : 'no' );
    btnSend.addEventListener('click', ()=>send());    
}
document.addEventListener('DOMContentLoaded', init);