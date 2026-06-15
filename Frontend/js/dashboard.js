function agregarTarea() {

    const titulo = document.getElementById("titulo").value;

    const id_usuario = localStorage.getItem("id_usuario");

    fetch("http://localhost:3000/api/tareas", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            titulo,
            id_usuario
        })

    })
    .then(res => res.json())
    .then(data => {

        alert(data.mensaje);

        cargarTareas();

    });

}

function cargarTareas() {

    const id_usuario = localStorage.getItem("id_usuario");

    fetch(`http://localhost:3000/api/tareas/${id_usuario}`)

        .then(res => res.json())

        .then(data => {

            const lista = document.getElementById("listaTareas");

            lista.innerHTML = "";

            data.forEach(tarea => {

                lista.innerHTML += `
                <li>${tarea.titulo}</li>
            `;

            });

        });

}
function cerrarSesion() {
    localStorage.removeItem("id_usuario");
    window.location.href = "login.html";
}

cargarTareas();