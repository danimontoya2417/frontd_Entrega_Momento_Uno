let contenedor = document.querySelector("#contenedor");
let boton = document.querySelector("button");

//clave de la api de pexels
const API_KEY = "a8UeVWsQL7ApdjEwzJpUz5jHMngnZHcjgMNIvAe8UnJW86jqgM3IDBaL";

boton.addEventListener("click", ()=>{
    getImagenesPexels();
});

//funcion para la api 
async function getImagenesPexels(){
    try {

        let url = "https://api.pexels.com/v1/curated?per_page=20"; 

        let respuesta = await fetch(url, {
            headers: {
                Authorization: API_KEY
            }
        });

        let datos = await respuesta.json();
        console.log(datos);

        contenedor.innerHTML = "";

        datos.photos.forEach(foto => {
            contenedor.innerHTML += `
                <div class="card">
                    <img src="${foto.src.medium}" alt="imagen pexels">
                    <p><strong>Fotógrafo:</strong> ${foto.photographer}</p>
                </div>
            `;
        });

    } catch (error) {
        console.log("Error consultando la API:", error);
    }
}
