
import { datosapi } from "./api.js";
import { creandocaja,configurarBuscador, saldo, mostrarAlert, verelementos } from "./dibujador.js"    //el ./ y from se utiliza para que el jvcrip busque en la carpeta y ya lo demas es el nombre de mi archico
import { Saldo, misaldo, intentodecompra, eventosdelinventario } from "./Tienda.js";
const listaDePersonajes = await datosapi();
async function iniciar () {
    configurarBuscador()
    saldo(Saldo);
    

                                                        //de importancia saber que tengo que ponerle export a los elementos que vaya a extraer y para usarlo el import y los nombres de las funciones a usar aqui ya simplemente
                                                      // las llamo con el()
                                                  
    if (listaDePersonajes) {
        const compradosAlCargar = JSON.parse(localStorage.getItem("misComprados")) || [];
        listaDePersonajes.forEach(personaje => {

        creandocaja(personaje, (precio, nombre, cardElemento) => {

    
  const comprado = intentodecompra(precio, personaje);

   if (comprado) {
  
    saldo(Saldo);


    
let inventariocom= JSON.parse(localStorage.getItem("misComprados")) || [];
    inventariocom.push(personaje.nombrePersonaje); 
    localStorage.setItem("misComprados", JSON.stringify(inventariocom));

const img = cardElemento.querySelector(".imagenper");

            if (img) img.style.filter = "grayscale(1) opacity(0.5)";
                   
            const btn = cardElemento.querySelector(".botoncom");
            if (btn) {
            btn.disabled = true;
            btn.textContent = "❌";                                //en este apartado es donde añadimos las propiedades que se la va a dar a un objeto cuando aprete el boton comprar que se le agrega a que y asi
            }
            const precioper = cardElemento.querySelector(".precioper");
            if (precioper) precioper.style.textDecoration = "line-through";

            const anuncio = document.createElement("div");
            anuncio.textContent = "Agotado";           //esta parte es para que salga el anuncio agotado que previamente se creo en css y ajustarlo a la comodidad
            anuncio.className = "agotado"; 
            cardElemento.querySelector(".cardper").appendChild(anuncio);



    mostrarAlert(`felicidades se te ha agregado en tu inventario a ${nombre}`);
    verelementos(personaje)
   } else{
   mostrarAlert("saldo insuficiente, tienes que chambear mas.")
   }
  }) 
  if (compradosAlCargar.includes(personaje.nombrePersonaje)) {
            ordenenelinventario();
        }
})
}
}

const botonminar = document.getElementById("minar")
    saldo(Saldo);
    botonminar.addEventListener("click",() => {                      //el minador
   const nuevosaldo = misaldo(100);
   saldo(nuevosaldo);
    })

eventosdelinventario()
iniciar()

function ordenenelinventario(){
    const miscomprados = JSON.parse(localStorage.getItem('misComprados')) || [];

    const yacomprados = listaDePersonajes.filter(p => 
        miscomprados.includes(p.nombrePersonaje)
    )
    yacomprados.sort((a, b) => b.precioFicticio - a.precioFicticio);

    const lamochila = document.getElementById("mispersonajes");
    lamochila.innerHTML = ""; // Limpiar el contenedor antes de agregar los elementos ordenados

   yacomprados.forEach(p => verelementos(p));
}

