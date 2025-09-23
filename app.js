let amigos = []


function agregarAmigo() { 
    const adicionaAmigo = document.getElementById("amigo");
    const amigo = adicionaAmigo.value; 


    if (amigo === "") {
        alert("Porfavor, ingrese un nombre");
        return;
    }
    if (amigos.includes(amigo)) {
        alert("Este amigo ya está en la lista");
        return;
    }   
    if (amigos.length >= 10) {
        alert("No se pueden agregar más de 10 amigos");
        return;
    }
    if (!/^[a-zA-Z\s]+$/.test(amigo)) {
        alert("El nombre del amigo no puede contener números ni caracteres especiales");
        return;
    }

    amigos.push(amigo); 
    console.log(amigos);
    limpiarcampo();
    mostrarAmigos();
}

function limpiarcampo() {
    document.querySelector("#amigo").value = "";
}


function mostrarAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(function(amigo) {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });

 }

   function sortearAmigo() {
    if(amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }
    if(amigos.length === 2) {
        alert("Se necesitan al menos 3 amigos para sortear");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong>!! 🎉</li>`;
 }

