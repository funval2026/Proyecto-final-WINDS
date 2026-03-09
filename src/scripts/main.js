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

boton_AbrirModal.addEventListener("click", function () {
    modal.classList.remove("hidden");
});

//CERRAR si el usuario hace clic 

let cerrarModal = document.querySelector("#bt_cerrarModal"); //hay un id boton cerrar el MODAL en html

cerrarModal.addEventListener("click", function () {
    modal.classList.add("hidden");
});


// FILTROS: 1, LOCALIZACION ciudad 
let input1 = document.querySelector("#input_localizacion");
let lista = document.querySelector("#lista_ciudades");


input1.addEventListener("input", () => {

    let texto = input1.value.toLowerCase();
    lista.innerHTML = "";

    if(texto === "") return;

    // obtener ciudades sin repetir
    let ciudades = [...new Set(stays.map(item => item.city))];

    // filtrar ciudades
    let filtradas = ciudades.filter(ciudad =>
        ciudad.toLowerCase().includes(texto)
    );

    filtradas.forEach(ciudad => {

        let li = document.createElement("li");
        li.textContent = ciudad + ", Finland";
        li.className = "p-2 cursor-pointer hover:bg-gray-100 rounded-lg";

        // cuando hacen click
        li.addEventListener("click", () => {
            input1.value = ciudad;
            lista.innerHTML = "";
        });

        lista.appendChild(li);

    });

});

//FILTRO NUMERO 2
let invitados = document.querySelector("#input_invitados");
let adultos = 0
let niños = 0

function totalGuests() {
    return adultos + niños
}

const btnAdultosMas = document.querySelector("#btnAdultosMas")
const btnAdultosMenos = document.querySelector("#btnAdultosMenos")
const cantidadAdultos = document.querySelector("#cantidadAdultos")

btnAdultosMenos.addEventListener("click", () => {
    if (adultos > 0) {
        adultos--
        cantidadAdultos.textContent = adultos
    }
});

btnAdultosMas.addEventListener("click", () => {

    adultos++
    cantidadAdultos.textContent = adultos

})

//PARA LA SECCION NIÑOS

const btnNiñosMas = document.querySelector("#btnNiñosMas")
const btnNiñosMenos = document.querySelector("#btnNiñosMenos")
const cantidadNiños = document.querySelector("#cantidadNiños")


btnNiñosMas.addEventListener("click", () => {

    niños++
    cantidadNiños.textContent = niños

})

btnNiñosMenos.addEventListener("click", () => {
    if (niños > 0) {
        niños--
        cantidadNiños.textContent = niños
    }
});


const inputInvitados = document.querySelector("input_Invitados")

function actualizarInput() {

    let total = adultos + niños

    inputInvitados.value = total + " invitados"
}


//filtrado:
function filtrarStays() {

    const total = adultos + niños

    const resultado = stays.filter(stay => stay.maxGuests >= total)

    console.log(resultado)

}

