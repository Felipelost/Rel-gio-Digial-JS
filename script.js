function carregar(){
    let msg = document.getElementById('msg')
    let img = document.getElementById('imagem')
    let data = new Date()
    let hora = data.getHours()
    let minutos = data.getMinutes().toString().padStart(2,'0')
    let segundos = data.getSeconds().toString().padStart(2,'0')
    
    
    if(hora >= 0 && hora < 12){
        msg.innerHTML = `Bom dia! <br> ${hora}:${minutos}:${segundos} `
        //bom dia
        img.src= 'ftmanha.jpg'
        document.body.style.background = '#e2cd9f'
    }else if (hora >= 12 && hora < 18){
        msg.innerHTML = `Boa tarde! <br> ${hora}:${minutos}:${segundos} `
        //boa tarde
        img.src='fttarde.jpg'
        document.body.style.background = '#a5441ee7'
    }else {
        msg.innerHTML = `Boa noite! <br> ${hora}:${minutos}:${segundos} `
        //boa noite
        img.src='ftnoite.jpg'
        document.body.style.background = '#1d1411e7'
    }
}

carregar()
setInterval(carregar, 1000)
