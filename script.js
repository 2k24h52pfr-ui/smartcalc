
function calculateTVA() {
    const price = parseFloat(document.getElementById('tvaPrice').value);
    const result = price * 1.20;
    document.getElementById('tvaResult').innerText =
        "Prix TTC : " + result.toFixed(2) + " €";
}

function calculateSalary() {
    const salary = parseFloat(document.getElementById('salary').value);
    const result = salary * 0.78;
    document.getElementById('salaryResult').innerText =
        "Salaire net estimé : " + result.toFixed(2) + " €";
}

function calculateFreelance() {
    const tjm = parseFloat(document.getElementById('tjm').value);
    const result = tjm * 20;
    document.getElementById('tjmResult').innerText =
        "Revenu mensuel estimé : " + result.toFixed(2) + " €";
}
