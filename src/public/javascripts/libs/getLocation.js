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
