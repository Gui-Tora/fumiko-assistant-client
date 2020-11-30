const request = require("request")

exports.HandlerUrl = (data,io) =>{
    const direction = "http://localhost:4000"
    console.log(`${data.messageClient},${data.location}`)
    switch (data.messageClient) {
        case "Noticias":
            request({url:`${direction}/api/newsno`,json:true,method: 'GET',
            headers: {
                'User-Agent': '123'
            }},(er, res, body)=>{
                if(er){
                    console.log(data)
                    console.log(er)
                }else{
                    console.log(body)
                    io.emit('server:res', body)
                } 
            });
        break;

        case "Noticias featured":
            request({url:`${direction}/api/newsyes`,json:true,method:'GET'},(er, res, body)=>{
                if(er){
                    console.log(data)
                    console.log(er)
                }else{
                    console.log(body)
                    io.emit('server:res', body)
                } 
            });
        break;

        case "Tiempo":
            request({url:`${direction}/api/weather${data.location}`,json:true,method:'GET'},(er, res, body)=>{
                if(er){
                    console.log(data)
                    console.log(er)
                }else{
                    console.log(body)
                    io.emit('server:res', body)
                } 
            });
        break;

        default:
        break;
    }
}


