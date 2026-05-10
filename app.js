function comparar() {
    const N1 = parseInt(document.getElementById("num1").value);
    const N2 = parseInt(document.getElementById("num2").value);
    const RESULTADO = document.getElementById("resultado");

    if (N1 > N2) {
        RESULTADO.innerText = `El número mayor es: ${N1}`;
    } else if (N2 > N1) {
        RESULTADO.innerText = `El número mayor es: ${N2}`;
    } else {
        RESULTADO.innerText = `¡Ambos números son iguales!`;
    }
}
