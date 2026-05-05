


const contenedor = document.getElementById("containermonaschinas")
export function creandocaja (animesjk, callbackCompra){

const comprados = JSON.parse(localStorage.getItem("misComprados")) || [];
    
 const yaComprado = comprados.includes(animesjk.nombrePersonaje);

    const card = document.createElement('DIV');
    card.classList.add('card');
    
    if (animesjk.vendido) {
        card.classList.add('vendido');
    }

    card.innerHTML = `
       
            <div class="cardper">
            ${yaComprado ? '<div class="agotado">Agotado</div>' : ''}
            <img src="${animesjk.imagenUrl}" alt="${animesjk.nombrePersonaje}" class="imagenper"
            style="${yaComprado ? 'filter: grayscale(1) opacity(0.5)' : ''}">

            <h3 class="nombreper">${animesjk.nombrePersonaje}</h3>
            <p class="animeper">${animesjk.nombreAnimes}</p>
           <div class="tradin" ${yaComprado ? 'style="text-decoration: line-through;"' : ''}> <span class="precioper">$${animesjk.precioFicticio}</span>
           <button class="botoncom" ${yaComprado ? 'disabled' : ''}>${yaComprado ? '❌' : '🛒'}</button></div>
    
        </div>
    `;//esta parte de arriba es un poco confunsa pero facil de entender basicamente aplique una variable que llama dependiendo de lo que pase
     // el ya comprado se le aplica la clase de abajo si no se ha comprado se queda asi como esta y sigue con lo normal
    if (!yaComprado) {
        card.querySelector(".botoncom").addEventListener("click", () => {
            callbackCompra(animesjk.precioFicticio, animesjk.nombrePersonaje, card);
        });
    }

    contenedor.appendChild(card);
 }
 
 let tiempo;
 export function configurarBuscador() {
    const input = document.getElementById("buscador");
    
    input.addEventListener("input", (e) => {

       clearTimeout(tiempo)

    tiempo = setTimeout(()=>{
        const textoUsuario = e.target.value.toLowerCase().trim();
        const todasLasCards = document.querySelectorAll(".card");

        todasLasCards.forEach(card => {
            
            const nombrePersonaje = card.querySelector(".nombreper").textContent.toLowerCase();

            if (nombrePersonaje.includes(textoUsuario)) {
                card.style.display = "flex"; 
            } else {                           //buscador simple nada mas para que lea lo que esta en la pagina ya que no tengo tantos elementos
                card.style.display = "none";
            }
        
        })
        },500);   //el tiempo de espera cuando el usuario deje de escribir para realizar la busqueda
    });
}


const verelsaldo = document.getElementById("arribadelinve")
let saldoVisualActual = 0;
let intervaloConteo;
export function saldo(valor){
    let elsaldo = document.getElementById("container1")
  if  (!elsaldo) return;     //!es una funcion matematica llamada not que basicamente lo que hace es poner como algo falso e hace que ignore el return para seguir con la funcion de abajo
  clearInterval(intervaloConteo);      //complicado de entender pero si no lo uso no funciona lo que esta abajo
    intervaloConteo = setInterval(() => {
        
        const diferencia = valor - saldoVisualActual;
        
        // Si la diferencia es muy pequeña, terminamos la animación
        if (Math.abs(diferencia) < 1) {     //Math.abs hace que cualquier numero se vuelva positivo entonces si el valor diferencia se acerca a uno detiene la animacion que quiero ejecutar
            saldoVisualActual = valor;       //forzamos a que no se quede en unos numeros antes que si 99 si no que lo forzamos a que sea 100
            elsaldo.textContent = `$${valor}`;//aqui escribimos el valor final en el hmtl
             if (verelsaldo) {
        verelsaldo.textContent = `mi saldo: $${valor}`; // <--- Agrega esta línea
    }
            clearInterval(intervaloConteo);  //cerramos lit todo el proceso anterior o mejor dicho apagamos el motor para que se vuelva a activar cuando apretemos en el boton minar
            return;
        }
const valorbueno = Math.floor(saldoVisualActual);

if (elsaldo) {
        elsaldo.textContent = `$${valorbueno}`;
    }
if (verelsaldo) {
        verelsaldo.textContent = `mi saldo: $${valorbueno}`;
    }
        // Definimos un "paso" (cuánto suma en cada vuelta)
        
        const paso = diferencia / 10;  //lo dividi entre 10 ya que hace que empiece rápido y frene al llegar al final como un efecto suave
        saldoVisualActual += paso;

        
        elsaldo.textContent = `$${Math.floor(saldoVisualActual)}`;// el match floor es para no mostrar deecimales y ñlo aproxime hacia abajo es decir si tengo 99.8 no sera 100 si no 99
    }, 20); 
}

export function mostrarAlert(texto){
    const modal = document.getElementById("nuevoalert")
    const mensaje = document.getElementById("tituloalert")
   const cerrar = document.getElementById("botonaceptaralert")

 mensaje.textContent = texto;

 modal.classList.add("mostrar");           //logica de mi cuadro cuando compro algo el mensaje que aparece en pocas palabras

 cerrar.onclick = () => {
    modal.classList.remove("mostrar");
 }
}
// este apartado que esta abajo fue la funtion que tuve que crear para cuando se añada un personaje a mi inventario se le ponga otra clase ya que es otro lugar como tal que probamos
export function verelementos(personaje){
    const contenedor = document.getElementById("mispersonajes");
    const card = document.createElement("div");
    card.className = "cardd";
    card.innerHTML = `
        <img class="imagenperr" src="${personaje.imagenUrl}" alt="${personaje.nombrePersonaje}">
        <h3 class="nombreperr">${personaje.nombrePersonaje}</h3>
        <p class="animeper">${personaje.nombreAnimes}</p>
    `;
    contenedor.appendChild(card);
}