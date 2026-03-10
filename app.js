//2. Faça um programa para converter um certo valor em dólar para reais (ver cotação do dia)

// let valorDolar = 5.21
// let valorReal = 100

// let quantidadeDolar = valorReal/valorDolar

// console.log(quantidadeDolar);

// let nota1 = 5
// let nota2 = 7
// let nota3 = 4

// let media = (nota1+nota2+nota3)/3

// if (media >=7) {
//     console.log('Aluno aprovado');


// }else{
//     console.log('Aluno reprovado');

// }

// let decisao = 1

// if (decisao === 1) 
//     console.log('Voce abre a porta e encontra um grupo de zumbis famintos. Game Over!');
//     {

// } else if( decisao === 2){
//     console.log('Voce pula a janela e cai em um arbusto macio. Voce sobreviveu por enquanto!');

// } else {
//     console.log('Escolha invalida! O panico te paralisou e os zumbis te pegaram');

// }

// let valorProduto = 100

// if (valorProduto > 20) {
//     let valorTotal = valorProduto * 1.3
//     console.log(`Valor Total: ${valorTotal}`); 

// } else {
//     let valorTotal = valorProduto * 1.45
//     console.log(`Valor Total: ${valorTotal}`); 
// }

// let numero1 = 1;
// let numero2 = 2;

// let soma = (numero1+numero2)

// if(soma<=20){
//     let valorTotal = soma-5
//     console.log(valorTotal);
// }else{
//     let valorTotal = soma+8
//     console.log(valorTotal);
// }

// let salario = 1700

// if (salario <= 280) {
//     console.log(`Salario antes do Reajuste: ${salario} \n 
//         Percentual de aumento:20% \n
//         Valor do aumento:${salario * 0.2} \n
//         Novo salário: ${salario * 1.2}`);
// } else if (salario > 280 && salario <= 700) {
//     console.log(`Salario antes do Reajuste: ${salario} \n 
//         Percentual de aumento:15% \n
//         Valor do aumento:${salario * 0.15} \n
//         Novo salário: ${salario * 1.15}`);
// } else if (salario > 700 && salario < 1500) {
//     console.log(`Salario antes do Reajuste: ${salario} \n 
//         Percentual de aumento:10% \n
//         Valor do aumento:${salario * 0.10} \n
//         Novo salário: ${salario * 1.10}`);
// } else {
//     console.log(`Salario antes do Reajuste: ${salario} \n 
//         Percentual de aumento:5% \n
//         Valor do aumento:${salario * 0.05} \n
//         Novo salário: ${salario * 1.05}`);
// }
//atividades
// for (let index = 1; index <= 10; index++) {
//     console.log(`O index da rodada é: ${index}`);
    
    
// }

// for (let index = 0; index <= 20; index+=2) {

//     console.log(`O index da rodada é: ${index}`);
    
// }

// for (let index = 1; index <= 20; index+=2) {

//     console.log(`O index da rodada é: ${index}`);
    
// }
//tabuada de numero especifico

// for (let index = 1; index <= 10; index++) {
//     console.log(`5 x ${index} = ${5 * index}`);
    
    
// }

// let soma = 0
// for (let index = 1; index <= 100; index++) {
//     soma += index 
// }
// console.log(soma);

// let soma = 0
// let quantidade = 50
// for (let index = 1; index <= quantidade; index++) {
//     soma += index


// }
// let media = soma/quantidade
// console.log(media);

let estudantes = [
    { id: 1, nome: "Mariana", idade: 17, role: "teacher" },
    { id: 2, nome: "Carlos", idade: 14, role: "student" },
    { id: 3, nome: "Ana", idade: 22, role: "student" },
    { id: 4, nome: "João", idade: 15, role: "teacher" },
    { id: 5, nome: "Fernanda", idade: 19, role: "student" },
    { id: 6, nome: "Lucas", idade: 16, role: "teacher" },
    { id: 7, nome: "Raquel", idade: 20, role: "student" },
    { id: 8, nome: "Gustavo", idade: 13, role: "teacher" },
    { id: 9, nome: "Isabela", idade: 18, role: "student" },
    { id: 10, nome: "Ricardo", idade: 17, role: "student" },
    { id: 11, nome: "Prof. Silva", idade: 40, role: "teacher" },
    { id: 12, nome: "Prof. Oliveira", idade: 35, role: "teacher" }
];

for (let index = 0; index < estudantes.length; index++) {
    if (estudantes[index].role === teacher) {
        console.log(estudantes[index].nome);
    }

    }

    