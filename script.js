function calcularTotal() {
  const tipo=document.getElementById("clave").value;
  const litros = Number(document.getElementById("litros").value);

  if (!litros || litros <= 0) {
    document.getElementById("resultado").textContent = "Por favor, ingrese un número válido de litros.";
    return;
  }
  const precios={
    A:  7.00,
    B:  7.50,
    C:  5.00
  };
  const total = litros * precios[tipo];
  document.getElementById("resultado").textContent = `Total a pagar: $${total.toFixed(2)} pesos`;
} 