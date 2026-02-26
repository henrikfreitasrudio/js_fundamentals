let alunos = [
    { nome: "Henrik", idade: 27, notas: [null, 10, 10, 10, 10] },
    { nome: "Leticia", idade: 24, notas: [10, 10, 10, 10, 1] }
]

function calcularMedia(alunos) {
    for (let aluno of alunos) {
        if (aluno.notas.includes(null) || aluno.notas.includes(undefined)) {
            console.log("Aluno " + aluno.nome + " tem notas inválidas.")
        } else {
            let soma = aluno.notas.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0)
            let media = soma / aluno.notas.length
            console.log("Aluno " + aluno.nome + " tem média: " + media)
        }

    }
}

calcularMedia(alunos)