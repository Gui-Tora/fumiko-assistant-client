const messages = document.getElementById('messages');
const input = document.getElementById('message');
const btnSend = document.getElementById('btnSend');

function init(){

    function send(){
        if(input.value == ''){
            document.getElementById('TextP').style.display = 'block';
        }else{
            document.getElementById('TextP').style.display = 'none';
            messages.insertAdjacentHTML('beforeend',`<li class="list-group-item" id="UserMessage"> ${message.value}</li>`);
            message.value=''
        }
    }
    input.addEventListener('keypress',(e)=> e.key=='Enter' ? send() : 'no' );
    btnSend.addEventListener('click', ()=>send());    
}
document.addEventListener('DOMContentLoaded', init);