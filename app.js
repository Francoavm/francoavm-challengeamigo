let amigos = []

function agregarAmigo() { 
    let adicionaAmigo = document.getElementById("amigo");
    let amigo = adicionaAmigo.value; 


    if (amigo === "") {
        alert("Porfavor, ingrese un nombre");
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

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong>!! 🎉</li>`;
 }



