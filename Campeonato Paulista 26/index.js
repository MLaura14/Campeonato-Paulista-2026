console.log("BEM VINDO AO SITEMA DO CAMPEONATO PAULISTA!⚽");

import { times } from "./bdTimes.js";

// 🔹 1. Calcular dados automaticamente
times.forEach(t => {
  t.Pontos = (t.Vitorias * 3) + t.Empates;
  t.SG = t.GolsM - t.GolsC;

  let maxPontos = t.Jogos * 3;
  t.aproveitamento = ((t.Pontos / maxPontos) * 100).toFixed(2);
});

// 🔹 2. Ordenar por pontuação
times.sort((a, b) => {
  if (b.Pontos !== a.Pontos) return b.Pontos - a.Pontos;
  return b.SG - a.SG;
});

times.forEach((t, i) => {
  t.posicao = i + 1;
});

// 🔹 3. Buscar time pelo nome
function buscarTime(nome) {
  return times.find(t => t.time.toLowerCase() === nome.toLowerCase());
}

// 🔹 4. Top 8 (classificados)
let classificados = times.slice(0, 8);

// 🔹 5. Top 4 com maior saldo de gols
let topSaldo = [...times]
  .sort((a, b) => b.SG - a.SG)
  .slice(0, 4);

// 🔹 6. Quantidade personalizada
function topN(n) {
  return times.slice(0, n);
  
}

// 🔹 TESTES (pra mostrar pro prof)
console.log("\n🔎 Buscar time:");
console.log(buscarTime("Capivariano"));

console.log("\n🏆 Classificados:");
console.table(classificados);

console.log("\n🔥 Top 4 saldo de gols:");
console.log(topSaldo);

console.log("\n📊 Top 3:");
console.log(topN(3));