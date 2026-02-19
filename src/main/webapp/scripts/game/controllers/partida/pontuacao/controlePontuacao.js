function pontuar(pontos) {
    pontuacaoTotal = parseInt(pontuacaoTotal) + parseInt(pontos);
}

function mostrarPontuacao() {
    document.getElementById("pontuacao").innerHTML = pontuacaoTotal;
}