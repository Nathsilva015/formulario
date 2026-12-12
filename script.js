let nombre = document.getElementById("nombre")
let edad = document.getElementById("edad")
let correo = document.getElementById("email")
let ciudad = document.getElementById("ciudad")
let formulario = document.querySelector("form")
let segundo = document.getElementById("segundo")



let personas = JSON.parse(localStorage.getItem("personas")) || []

function enviar(e){
    e.preventDefault();
    if ([nombre.value, edad.value, correo.value, ciudad.value].some(valor => valor.trim() === "")) {
        alert("Por favor, completa todos los campos.");
        return;
    }
    if (edad.value < 0 || edad.value > 99) {
    alert("Debes ingresar una edad valida")
    return
}    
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
    formulario.reset()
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

        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = "Eliminar";
        boton.classList.add("eliminar")
        boton.addEventListener("click", function(){
            personas.splice(i, 1)

            localStorage.setItem("personas", JSON.stringify(personas))

            mostrardatos()
        })


        contenedor.appendChild(parrafo)
        contenedor.appendChild(parrafo2)
        contenedor.appendChild(parrafo3)
        contenedor.appendChild(parrafo4)
        contenedor.appendChild(boton)

        segundo.appendChild(contenedor)

    }
}

mostrardatos()

formulario.addEventListener("submit", enviar)