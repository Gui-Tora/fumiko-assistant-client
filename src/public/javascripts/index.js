const boxMessage = document.getElementById('zoneMessages');
const inputMessage = document.getElementById('message');
const btnSend = document.getElementById('btnSend');

function init(){
    getLocation()
    
    //conecion con el server
    const socket = io()
    const TOKEN = sessionStorage.getItem('TOKEN')
    const location = sessionStorage.getItem("location")

    let conectionSocket = new Conection(socket,TOKEN)
    conectionSocket.logIn()

    socket.on('server:response',(data)=>{
        layoutServerClient(data)
    })

    socket.on('server:messageDefault',(data)=>{
        console.log(data)
        MessageSimple(data)
    })
    
    //Funcion inicial
    function send(){
        if(inputMessage.value == ''){
            conectionSocket.messageSimple('Plis type a message')
        }else{
            conectionSocket.sendData(inputMessage.value,location)
            inputMessage.value=''
        }
    }
    inputMessage.addEventListener('keypress',(e)=> e.key=='Enter' ? send() : 'no' );
    btnSend.addEventListener('click', ()=>send());    
}
document.addEventListener('DOMContentLoaded', init);