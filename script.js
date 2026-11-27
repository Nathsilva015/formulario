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
        const parrafo = document.createElement("p");
        parrafo.textContent = personas[i].nombre + " - " + personas[i].edad + " - " + personas[i].correo + " - " + personas[i].ciudad 

        contenedor.appendChild(parrafo)

        segundo.appendChild(contenedor)

    }
}

mostrardatos()

btn.addEventListener("click", enviar)