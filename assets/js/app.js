import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

async function loadPizzaDelMes() {
    const docRef = doc(db, "configuracion", "pizza_del_mes");
    try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            document.getElementById('modal-nombre').innerText = data.nombre;
            document.getElementById('modal-desc').innerText = data.descripcion;
            document.getElementById('modal-precio').innerText = `$${data.precio}`;
            document.getElementById('modal-img').src = data.imagenUrl;
            
            const modal = document.getElementById('pizza-mes-modal');
            if (modal) {
                setTimeout(() => {
                    modal.classList.add('active');
                    console.log("Modal activado con éxito");
                }, 1000);
            }
        } else {
            console.log("No se encontró el documento de la pizza en Firestore.");
        }
    } catch (error) {
        console.error("Error al obtener la pizza del mes:", error);
    }
}

//cerrar el modal ---
document.addEventListener('click', (e) => {
    const modal = document.getElementById('pizza-mes-modal');
    if (modal && (e.target.id === 'close-modal' || e.target === modal)) {
        modal.classList.remove('active');
    }
});

//EJECUTAR
document.addEventListener('DOMContentLoaded', loadPizzaDelMes);