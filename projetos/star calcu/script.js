function calcular() {
  const nome = document.getElementById("nome").value;
  const precoSemente = Number(document.getElementById("precoSemente").value);
  const valorColheita = Number(document.getElementById("valorColheita").value);
  const quantidade = Number(document.getElementById("quantidade").value);

  const gastoTotal = precoSemente * quantidade;
  const lucroPorItem = valorColheita - precoSemente;
  const lucroTotal = lucroPorItem * quantidade;

  document.getElementById("gastoTotal").innerHTML =
    `🌱 ${nome}<br>
     Gasto total: <strong>${gastoTotal} ouros</strong>`;

  document.getElementById("lucroInfo").innerHTML =
    `🌾 ${nome}<br>
     Lucro total: <strong>${lucroTotal} ouros</strong>`;
}
