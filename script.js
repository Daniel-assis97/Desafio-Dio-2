const nomes = [
    {nome: "luisa", vitorias: 50, derrotas: 45},
    {nome: "adriana", vitorias: 60, derrotas: 42},
    {nome: "josemar", vitorias: 80, derrotas: 35},
    {nome: "miguel", vitorias: 120, derrotas: 60},
    {nome: "rodrigo", vitorias: 150, derrotas: 65},
    {nome: "Daniel", vitorias: 200, derrotas: 80}
]

function calcularSaldo(num1, num2){
        let diferenca = num1 - num2
        return diferenca    
    }

for(let i = 0; i < nomes.length; i++){
    let nomeSelect = nomes[i].nome
    let vitoria = nomes[i].vitorias
    let derrota = nomes[i].derrotas
    let nivel = ""

    let saldoVitorias = calcularSaldo(vitoria, derrota)

    if (saldoVitorias <= 10) {
    nivel = "Ferro";
  } else if (saldoVitorias <= 20) {
    nivel = "Bronze";
  } else if (saldoVitorias <= 50) {
    nivel = "Prata";
  } else if (saldoVitorias <= 80) {
    nivel = "Ouro";
  } else if (saldoVitorias <= 90) {
    nivel = "Diamante";
  } else if (saldoVitorias <= 100) {
    nivel = "Lendário";
  } else if (saldoVitorias >= 101) {
    nivel = "Imortal";
  }

  console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
}


