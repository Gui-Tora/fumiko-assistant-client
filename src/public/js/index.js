function init(){
    const messages = document.getElementById('messages');
    const message = document.getElementById('message');

    document.getElementById('sendB')
        .addEventListener('click',()=>{
            if( message.value == ''){
                document.getElementById('TextP').style.display = 'block';
            }else{
                document.getElementById('TextP').style.display = 'none';
                messages.insertAdjacentHTML('beforeend',`<li class="list-group-item" id="UserMessage"> ${message.value}</li>`);
                message.value=''
            }
        });
}
document.addEventListener('DOMContentLoaded', init);