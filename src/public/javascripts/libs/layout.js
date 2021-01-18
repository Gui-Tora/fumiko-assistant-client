const layout = {
    ModelLayout: (i) => {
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
            </div>`
    },
    layoutClient: (dataMessage) => {
        boxMessage.insertAdjacentHTML('beforeend', `<div class="media text-right" id="clientMessage">
        <p class="lead media-body p-1">${dataMessage}</p>
        <img alt="32x32" class="ml-2 rounded" style="width: 38px; height: 38px;"
        src="data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2232%22%20height%3D%2232%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_17668809498%20text%20%7B%20fill%3A%23007bff%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A2pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_17668809498%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20fill%3D%22%23007bff%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%2211.5390625%22%20y%3D%2216.9%22%3E32x32%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E"
        data-holder-rendered="true">
        </div>`);
    },
    layoutNews: (data) => {
        console.log('hola, aqui las noticias')
        for (let i = 0; i < cantNews; i++) {
            const element = data[i];
            console.log(element);
            document.getElementById('news').insertAdjacentHTML('beforeend', layout.ModelLayout(element));

        }
    },
    MessageSimple: (data) => {
        boxMessage.insertAdjacentHTML('beforeend', `<div class="media" id="messageSimple">
        <img alt="32x32" class="mr-2 rounded" style="width: 38px; height: 38px;"
          src="data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2232%22%20height%3D%2232%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_17668809498%20text%20%7B%20fill%3A%23007bff%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A2pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_17668809498%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20fill%3D%22%23007bff%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%2211.5390625%22%20y%3D%2216.9%22%3E32x32%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E"
          data-holder-rendered="true">
          <div class="lead media-body">${data}</div>
      </div>`)
    },
    MessageTemperature: (data) => {
        boxMessage.insertAdjacentHTML('beforeend', `
        <div class="media" id="IaMessge">
        <img alt="32x32" class="mr-2 rounded" style="width: 38px; height: 38px;"
        src="data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2232%22%20height%3D%2232%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_17668809498%20text%20%7B%20fill%3A%23007bff%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A2pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_17668809498%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20fill%3D%22%23007bff%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%2211.5390625%22%20y%3D%2216.9%22%3E32x32%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E"
        data-holder-rendered="true">
        <div class="lead media-body p-1">
          Hoy va a hacer una temperatuda de ${data.tem}${data.scale}
          
            <div class="card mt-2" id="temperature">
                <div class="card-body text-center">
                    <h6 class="card-subtitle mb-2 text-muted" id="status">Actual</h6>
                    <h4 class="card-title display-3"><span id="temNumber">${data.tem}</span><small id="temScal">°${data.scale}</small> </h4>
                    <p class="card-text" id="where">
                        <span id="Day">${day} ·</span>
                        <span id="where">${data.when}</span>
                        <div>
                            <span id="lo">Minima: ${data.lo} ${data.scale}</span>
                            <span id="hi">Maxima: ${data.hi ? data.tem : ''}${data.scale}</span>
                        </div>
                    </p>
                </div>
            </div>
        </div>
    </div>
    
    `)
    },

    MessageIa: (data) => {
        boxMessage.insertAdjacentHTML("beforeend", `
        <div class="media" id="IaMessge">
        <img alt="32x32" class="mr-2 rounded" style="width: 38px; height: 38px;"
          src="data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2232%22%20height%3D%2232%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_17668809498%20text%20%7B%20fill%3A%23007bff%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A2pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_17668809498%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20fill%3D%22%23007bff%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%2211.5390625%22%20y%3D%2216.9%22%3E32x32%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E"
          data-holder-rendered="true">
        <p class="lead media-body p-1">${data}</p>
      </div>
        `)
    }
}


