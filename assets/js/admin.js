import { auth, db, storage } from './firebase-config.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { doc, updateDoc } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";

//Login
window.login = async () => {
    const email = document.getElementById('admin-email').value;
    const pass = document.getElementById('admin-pass').value;
    try {
        await signInWithEmailAndPassword(auth, email, pass);
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
    } catch (error) {
        alert("Acceso denegado");
    }
};

//Pizza del Mes
document.getElementById('btn-update').addEventListener('click', async () => {
    const file = document.getElementById('new-img').files[0];
    const nombre = document.getElementById('new-name').value;
    const desc = document.getElementById('new-desc').value;
    const precio = document.getElementById('new-price').value;

    if (!file) return alert("Selecciona una foto");

    try {
        const storageRef = ref(storage, `pizzas/pizza_del_mes.jpg`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);

        const docRef = doc(db, "configuracion", "pizza_del_mes");
        await updateDoc(docRef, {
            nombre: nombre,
            descripcion: desc,
            precio: Number(precio),
            imagenUrl: url
        });

        alert("¡Pizza del mes actualizada con éxito!");
    } catch (error) {
        console.error(error);
        alert("Error al actualizar");
    }
});