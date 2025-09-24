function calcular(operacao) {
    const n1 = parseFloat(document.getElementById("numero1").value);
    const n2 = parseFloat(document.getElementById("numero2").value);
    let resultado;

    if (isNaN(n1) || isNaN(n2)) {
        alert("Insira dois números válidos");
        return;
    }

    switch (operacao) {
        case '+': resultado = n1 + n2; break;
        case '-': resultado = n1 - n2; break;
        case '*': resultado = n1 * n2; break;
        case '/': 
            if (n2 === 0) {
                alert("Não é possivel dividir por zero");
                return
            }
            resultado = n1 / n2; break;
    }

    document.getElementById("resultado").textContent = resultado;

    const historico = document.getElementById("historico");
    const item = document.createElement("li");
    item.innerHTML = `${n1} ${operacao} ${n2} = ${resultado} <button onClick="this.parentNode.remove()">Remover</button>`;
    historico.appendChild(item);
}


function limparTudo() {
    document.getElementById("numero1").value = "";
    document.getElementById("numero2").value = "";
    document.getElementById("resultado").textContent = "0";
    document.getElementById("historico").innerHTML = "";
}