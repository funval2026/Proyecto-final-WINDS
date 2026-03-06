/**
 * Aquí estará la lógica principal de la aplicación.
 * Este bloque de código contiene la funcionalidad principal
 * que define el comportamiento del programa.
 */

import { stays } from './stays.js'

//1er inner para los cards
let contenedorStays = document.querySelector("#cards");

for (let i = 0; i < stays.length; i++) {

    contenedorStays.innerHTML += `
    
    <div class="text-black hover:scale-95 transition ">
 
        <img src ="${stays[i].photo}" class=" mx-auto rounded-3xl w-full h-60 object-cover">
       
        
            <div class="flex justify-between items-center mt-3">  
            
                <div class="flex  mt-3 justify-baseline text-gray-600">
                    
                    <span >${stays[i].superHost ?
            '<span class="border px-2 py-1 rounded-full text-xs font-semibold">SUPERHOST</span>' : ''} 
                    <span>${stays[i].type}</span>
                    <span class="text-center text-black">${stays[i].beds}</span>
                
                </div>

                <div>
                    <span class="text-red-500 mr-1">★</span>
                    <span>${stays[i].rating}</span>
                    
                </div>
          
            </div>


        <p class=" text-black font-medium text-left mt-2">${stays[i].title}</p>
        
    </div>`
}

//MODAL 
//ABRIR si el usuario hace clic fuera del modal
let boton_AbrirModal = document.querySelector("#bt_abrirModal"); // hay un id boton para abrir el MODAL hedear html
const modal = document.getElementById("presentarModal");

boton_AbrirModal.addEventListener("click", function(){
    modal.classList.remove("hidden");
});

//CERRAR si el usuario hace clic 

let boton_CerrarModal = document.querySelector("#bt_cerrarModal"); //hay un id boton cerrar el MODAL en html

boton_CerrarModal.addEventListener("click", function(){
    modal.classList.add("hidden");
});


// FILTROS, eleccion 
let inputLocalizacion = document.querySelector("#localizarCiudad");
let inputInvitados = document.querySelector("#invitados");


