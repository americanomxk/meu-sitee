let trocou = false;

function trocar() {
  if (!trocou) {
    document.getElementById("frase").innerText = "Funcionou!";
    document.getElementById("imagem").src = "chorinho.png";
    trocou = true;
  } else {
    document.getElementById("frase").innerText = "teste n1";
    document.getElementById("imagem").src = "chorinho2.png";
    trocou = false;
  }
}
