let nombre = document.getElementById("nombre")
let edad = document.getElementById("edad")
let correo = document.getElementById("email")
let ciudad = document.getElementById("ciudad")
let btn = document.getElementById("btn")
let segundo = document.getElementById("segundo")



let personas = JSON.parse(localStorage.getItem("personas")) || []

function enviar(e){
    e.preventDefault();
    let persona = {
        nombre: nombre.value,
        edad: edad.value,
        correo: correo.value,
        ciudad: ciudad.value
    }
    console.log(persona) 
    personas.push(persona)

    localStorage.setItem("personas", JSON.stringify(personas))

    mostrardatos()
}

function mostrardatos(){
    segundo.innerHTML = ""
    for(let i = 0; i < personas.length; i++){
        console.log(personas [i].nombre)
        const contenedor = document.createElement("div");
        contenedor.classList.add("tarjeta")
        const parrafo = document.createElement("h3");
        parrafo.textContent = personas[i].nombre  
        const parrafo2 = document.createElement("p");
        parrafo2.textContent= personas[i].edad + " años"
        const parrafo3 = document.createElement("p");
        parrafo3.textContent = personas[i].correo 
        const parrafo4 = document.createElement("p");
        parrafo4.textContent= personas[i].ciudad 

        contenedor.appendChild(parrafo)
        contenedor.appendChild(parrafo2)
        contenedor.appendChild(parrafo3)
        contenedor.appendChild(parrafo4)

        segundo.appendChild(contenedor)

    }
}

mostrardatos()

btn.addEventListener("click", enviar)