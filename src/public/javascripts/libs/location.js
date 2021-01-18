function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position)=>{
        let location =`${position.coords.latitude},${position.coords.longitude}`
        if( !sessionStorage.getItem("location") ){
          sessionStorage.setItem("location", location)
        }else  if(LOCATION == null || LOCATION == 'null'){
          sessionStorage.setItem("location", location)
        }
      },e=>console.error(e));
    } else { 
      console.log("Geolocation is not supported by this browser.")
    }
}
