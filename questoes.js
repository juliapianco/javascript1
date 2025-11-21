//questão 1
document.getElementById("questao1").addEventListener("click", function() {

    let metros = prompt ("Digite o valor em metros: ");
    let metrosNum = Number(metros);

    let centimetros = metrosNum * 100
    alert(metrosNum + " m equivalem a "+ centimetros + " cm.");
});

//questão 2
document. getElementById("questao2").addEventListener("click", function () {

    let lado = prompt ("Digite o valor de cada lado do seu quadrado: ");
    let ladoNum = Number(lado);

    let area = ladoNum * ladoNum
    let dobroArea = area * 2
    alert("A área do quadrado é: " + area + "\nO dobro dessa área é: " + dobroArea);

});

//questão 3
document.getElementById("questao3").addEventListener("click", function () {

    let valorHora = prompt("Quanto você ganha por hora?");
    let valorHoraNum = Number(valorHora);

    let horasMes = prompt("Quantas horas você trabalhou no mês?");
    let horasMesNum = Number(horasMes);

    let salario = valorHoraNum * horasMesNum;

    alert("Seu salário neste mês é: R$ " + salario.toFixed(2));
});

//questão 4
document.getElementById("questao4").addEventListener("click", function () {

    let fahrenheit = prompt("Digite a temperatura em graus Fahrenheit:");
    let fNum = Number(fahrenheit);

    let celsius = (5 / 9) * (fNum - 32);

    alert(
        fNum + "°F equivalem a " + celsius.toFixed(2) + "°C."
    );
});

// questão 5
document.getElementById("questao5").addEventListener("click", function () {

    let inteiro1 = prompt("Digite o primeiro número inteiro:");
    let int1 = Number(inteiro1);

    let inteiro2 = prompt("Digite o segundo número inteiro:");
    let int2 = Number(inteiro2);

    let real = prompt("Digite um número real:");
    let realNum = Number(real);


    let a = (2 * int1) * (int2 / 2);

    let b = (3 * int1) + realNum;

    let c = realNum ** 3;

    alert(
        "a) O produto do dobro do primeiro com metade do segundo é: " + a +
        "\n\nb) A soma do triplo do primeiro com o terceiro é: " + b +
        "\n\nc) O terceiro elevado ao cubo é: " + c
    );
});

//questão 6
document.getElementById("questao6").addEventListener("click", function () {

    let altura = prompt("Digite sua altura em metros (ex: 1.75):");
    let alturaNum = Number(altura);

    let pesoIdeal = (72.7 * alturaNum) - 58;

    alert(
        "Seu peso ideal é: " + pesoIdeal.toFixed(2) + " kg."
    );
});

// questão 7
document.getElementById("questao7").addEventListener("click", function () {

    let celsius = prompt("Digite a temperatura em graus Celsius:");
    let cNum = Number(celsius);

    let fahrenheit = (cNum * 9/5) + 32;

    alert(
        cNum + "°C equivalem a " + fahrenheit.toFixed(2) + "°F."
    );
});

//questão 8
document.getElementById("questao8").addEventListener("click", function () {

    let raio = prompt("Digite o raio do círculo:");
    let raioNum = Number(raio);

    let area = Math.PI * (raioNum ** 2);

    alert(
        "A área do círculo é: " + area.toFixed(2)
    );
});

//questão 9
document.getElementById("questao9").addEventListener("click", function () {

    let n1 = Number(prompt("Digite a nota do 1º bimestre:"));
    let n2 = Number(prompt("Digite a nota do 2º bimestre:"));
    let n3 = Number(prompt("Digite a nota do 3º bimestre:"));
    let n4 = Number(prompt("Digite a nota do 4º bimestre:"));


    let media = (n1 + n2 + n3 + n4) / 4;

    alert(
        "A média das suas notas é: " + media.toFixed(2)
    );
});

//questão 10
document.getElementById("questao10").addEventListener("click", function () {

    let num1 = prompt("Digite o primeiro número:");
    let n1 = Number(num1);

    let num2 = prompt("Digite o segundo número:");
    let n2 = Number(num2);

    let soma = n1 + n2;

    alert("A soma dos dois números é: " + soma);
});

