function calcular() {
  
  let peso = parseFloat(document.getElementById('peso').value) || 100;
  let pbDesejada = parseFloat(document.getElementById('pbDesejada').value) || 20;
  let pbMilho = parseFloat(document.getElementById('pbMilho').value) || 9;
  let pbSoja = parseFloat(document.getElementById('pbSoja').value) || 45;
  let precoMilho = parseFloat(document.getElementById('precoMilho').value) || 0;
  let precoSoja = parseFloat(document.getElementById('precoSoja').value) || 0;

  if (pbDesejada <= pbMilho || pbDesejada >= pbSoja) {
    document.getElementById('resultado').innerHTML = `
      <b style="color: red;">Erro: A proteína desejada deve estar entre ${pbMilho}% e ${pbSoja}%.</b>
    `;
    return;
  }

  let partesMilho = pbSoja - pbDesejada;
  let partesSoja = pbDesejada - pbMilho;
  let totalPartes = partesMilho + partesSoja;


  let pctMilho = (partesMilho / totalPartes) * 100;
  let pctSoja = (partesSoja / totalPartes) * 100;

  let qtdMilho = (partesMilho / totalPartes) * peso;
  let qtdSoja = (partesSoja / totalPartes) * peso;


  let custoMilho = qtdMilho * precoMilho;
  let custoSoja = qtdSoja * precoSoja;
  let custoTotal = custoMilho + custoSoja;
  let custoPorKg = custoTotal / peso;


  document.getElementById('resultado').innerHTML = `
    <b>Para ${peso}kg a ${pbDesejada}% PB:</b><br><br>
    🌽 Milho: ${qtdMilho.toFixed(1)}kg (${pctMilho.toFixed(1)}%) - R$ ${custoMilho.toFixed(2)}<br>
    🌱 Farelo: ${qtdSoja.toFixed(1)}kg (${pctSoja.toFixed(1)}%) - R$ ${custoSoja.toFixed(2)}<br><br>
    <div style="background:#dcfce7; padding:10px; border-radius:8px">
      <b>Custo total: R$ ${custoTotal.toFixed(2)}</b><br>
      Custo por kg: R$ ${custoPorKg.toFixed(2)}/kg<br>
      Validação: Proteína final = ${pbDesejada.toFixed(1)}%
    </div>
  `;
}

function limpar() {
  document.getElementById("resultado").innerHTML = "";
  document.getElementById("peso").value = 100;
  document.getElementById("pbDesejada").value = 20;
  document.getElementById("pbMilho").value = 9;
  document.getElementById("pbSoja").value = 45;
  document.getElementById("precoMilho").value = "";
  document.getElementById("precoSoja").value = "";
}
