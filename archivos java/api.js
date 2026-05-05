
export async function datosapi() {
    try {
        let listaFinal = [];
        for (let i = 1; i <= 2; i++) { //simplemente llamar dos veces a la api para optener otros 25 personajes
            const url = `https://api.jikan.moe/v4/top/characters?page=${i}`;
        const respuesta = await fetch(url);
        const resultado = await respuesta.json();


            const personajesLimpios = resultado.data.map(per => {

              
              const precioFijo = Math.floor(500 + (per.favorites / 8)) - 3000; //establecer el precio de cada personaje por top de favorito lo divido entre 8 para que no cueste tanto y ese resultado le resto 3mil
               const tituloOficial =per.anime && per.anime.length > 0 
                    ? per.anime[0].anime.title 
                    : "Serie Desconocida";
            return{
                nombrePersonaje: per.name,
                imagenUrl: per.images.jpg.image_url,
                nombreAnimes: tituloOficial, 
                precioFicticio: precioFijo,
            };
});
            
            
            listaFinal = [...listaFinal, ...personajesLimpios];
            await new Promise(res => setTimeout(res, 500));  //lo que quiere decir esto es que añadas una espera de 500ms para el siguiente bucle
}
return listaFinal;
    } catch (e) {
        return null;
    }
    }



