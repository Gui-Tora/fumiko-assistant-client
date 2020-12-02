const ModelLayout = (i)=>{
    console.log(i)
return `<div class="card flex-md-row mb-4 box-shadow h-md-250" id="${i.PostID}">
    <div class="card-body d-flex flex-column align-items-start">
        <div class="">
                <img src="${i.From.Img}"
                    alt=""
                    height="${i.From.Height}"
                >
                <span class="d-inline-block mb-2">${i.From.web}</span>
        </div>
        <h4 class="mb-0">${i.PostTitle}</h4>
            <div class="mb-1 text-muted">${i.PostTime}</div>
            <p class="card-text mb-auto">${i.PostExtract}</p>
            <a href="${i.PostLink}">Continue reading</a>
    </div>
    <img class="card-img-right"
        src="${i.PostImg.Src}"
        height="${i.PostImg.Height}">
</div>`}

function layoutClient(dataMessage) {
    boxMessage.insertAdjacentHTML('beforeend',`<li class="list-group-item" id="UserMessage"> ${dataMessage}</li>`);
}

function layoutServerClient(dataServer){
    console.log(dataServer)
    document.getElementById('news').insertAdjacentHTML('beforeend',dataServer.map( i=> ModelLayout(i) ));
}



