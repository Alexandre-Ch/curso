document.getElementById("submit-button").addEventListener("click", function() {
    let firstNumber = parseFloat(document.getElementById("first-number").value)
    let secondNumber = parseFloat(document.getElementById("second-number").value)

    if (secondNumber > firstNumber) {
        window.alert("FORMULARIO VÁLIDO")
    } else {
        window.alert("FORMULARIO INVÁLIDO")
    }
})