

export let Saldo =parseInt(localStorage.getItem('mi-saldo')) || 0; //mi saldo inicial
export const inventario = JSON.parse(localStorage.getItem('miinventario')) || [];     // cree una caja para ahi guardar los personajes que compre
export function misaldo(cantidad) {
    Saldo += cantidad;


  localStorage.setItem('mi-saldo', Saldo);
    return Saldo;
}


const botoncerrar = document.getElementById("cerrar")
const botonabrir = document.getElementById("botoninventario")
const mipanel = document.getElementById("inventario")
const overlay = document.getElementById("overlay-inventario")

export function eventosdelinventario(){


      //aqui los eventos del boton para abrir mi inventario de mostrar quitar y asi
    botonabrir.addEventListener("click",() => {

        mipanel.classList.add("activo");
        overlay.classList.add("activo");
    })
  const cerrar = () => {
    mipanel.classList.remove("activo")
    overlay.classList.remove("activo")
  };

  botoncerrar.addEventListener("click", cerrar)
  overlay.addEventListener("click", cerrar);

}




export function intentodecompra(precio , personaje){

if (Saldo >= precio){
   Saldo -= precio;      //si el saldo es mayor o igual a mi personaje lo compro y se me resta en mi saldo lo que cuesta el
   localStorage.setItem('mi-saldo', Saldo);                 //guardar mi saldo

   inventario.push(personaje);
   localStorage.setItem('miinventario', JSON.stringify(inventario)); //guardar mi inventario

   

   return true;
}

return false
}