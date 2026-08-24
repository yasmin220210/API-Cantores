//Botao 1
function Cantor1() {
    console.log("Apertou")

    fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
        console.log(corpo)

    document.getElementById('image1').innerHTML = corpo.image1
    document.getElementById('nome1').innerHTML = corpo.nome1
    document.getElementById('album1').innerHTML = corpo.album1
    document.getElementById('estilo1').innerHTML = corpo.style1
    document.getElementById('preco1').innerHTML = corpo.price1

})
}
//Botao 2

function Cantor2() {
    console.log("Apertou")

    fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
        console.log(corpo)


    document.getElementById('image2').innerHTML = corpo.image2
    document.getElementById('nome2').innerHTML = corpo.nome2
    document.getElementById('album2').innerHTML = corpo.album2
    document.getElementById('estilo2').innerHTML = corpo.style2
    document.getElementById('preco2').innerHTML = corpo.price2

})
}

//Botao 3

function Cantor3() {
    console.log("Apertou")

    fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
        console.log(corpo)

    document.getElementById('image3').innerHTML = corpo.image3
    document.getElementById('nome3').innerHTML = corpo.nome3
    document.getElementById('album3').innerHTML = corpo.album3
    document.getElementById('estilo3').innerHTML = corpo.style3
    document.getElementById('preco3').innerHTML = corpo.price3

})
}

 //Botão 4
    function Cantor4() {
    console.log("Apertou")

    fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
        console.log(corpo)
    console.log(corpo)

    document.getElementById('image4').innerHTML = corpo.image4
    document.getElementById('nome4').innerHTML = corpo.nome4
    document.getElementById('album4').innerHTML = corpo.album4
    document.getElementById('estilo4').innerHTML = corpo.style4
    document.getElementById('preco4').innerHTML = corpo.price4
    })
    }

   //Botão 5
    function Cantor5() {
    console.log("Apertou")

    fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
        console.log(corpo)

    document.getElementById('image5').innerHTML = corpo.image5
    document.getElementById('nome5').innerHTML = corpo.nome5
    document.getElementById('album5').innerHTML = corpo.album5
    document.getElementById('estilo5').innerHTML = corpo.style5
    document.getElementById('preco5').innerHTML = corpo.price5

})
}