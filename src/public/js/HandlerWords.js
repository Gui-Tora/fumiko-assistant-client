

const showPosition = (position) =>{
    // console.log(`Latitude: ${position.coords.latitude} Longitude: ${position.coords.longitude}`)
    return Messages = {
        messageClient:'',
        location:`${position.coords.latitude},${position.coords.longitude}`
    }
}

function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition);
    } else { 
      console.log("Geolocation is not supported by this browser.")
    }
}



const HandlerWords = (message,socket)=>{
    getLocation()
    Messages.messageClient=message
    console.log(`locacion ${Messages.location}`)
    if(message=="Tiempo"){
        socket.emit('client:message', Messages)
    }
    else{
        socket.emit('client:message', Messages)
    }
}