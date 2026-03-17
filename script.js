const perguntas = [

{
pergunta:"Qual estrutura envolve a célula e controla a entrada e saída de substâncias?",
respostas:["Membrana plasmática","Mitocôndria","Ribossomo","Lisossomo"],
correta:0
},

{
pergunta:"Qual organela celular é responsável pela produção de energia?",
respostas:["Mitocôndria","Complexo de Golgi","Lisossomo","Vacúolo"],
correta:0
},

{
pergunta:"Os ribossomos são responsáveis por:",
respostas:["Produção de proteínas","Respiração celular","Digestão celular","Armazenamento"],
correta:0
},

{
pergunta:"Qual característica é comum a todos os seres vivos?",
respostas:["Possuir células","Voar","Produzir luz","Ser microscópico"],
correta:0
},

{
pergunta:"A capacidade de gerar novos indivíduos chama-se:",
respostas:["Digestão","Reprodução","Respiração","Circulação"],
correta:1
},

{
pergunta:"Um conjunto de células semelhantes forma:",
respostas:["Sistema","Órgão","Tecido","Organismo"],
correta:2
},

{
pergunta:"Um conjunto de órgãos forma:",
respostas:["Sistema","Célula","Tecido","Organela"],
correta:0
},

{
pergunta:"Os vírus são considerados acelulares porque:",
respostas:["Não possuem células","Não possuem proteínas","Não possuem DNA","Não possuem cápsula"],
correta:0
},

{
pergunta:"Os vírus conseguem se reproduzir apenas:",
respostas:["No ar","Dentro de células","Na água","No solo"],
correta:1
}

]

let indice=0
let pontuacao=0

const pergunta=document.getElementById("pergunta")
const respostas=document.getElementById("respostas")
const resultado=document.getElementById("resultado")

/* embaralhar perguntas */

perguntas.sort(()=>Math.random()-0.5)

/* botão iniciar */

document.getElementById("btn-iniciar").onclick=function(){

document.getElementById("tela-inicial").style.display="none"

document.getElementById("quiz").style.display="flex"

mostrarPergunta()

}

function mostrarPergunta(){

respostas.innerHTML=""

let atual=perguntas[indice]

pergunta.innerText=atual.pergunta

atual.respostas.forEach((resposta,i)=>{

let botao=document.createElement("button")

botao.innerText=resposta

botao.classList.add("resposta")

botao.onclick=function(){

let botoes = document.querySelectorAll(".resposta")

botoes.forEach((btn,index)=>{

if(index === atual.correta){
btn.style.backgroundColor = "green"
btn.style.color = "white"
}else{
btn.style.backgroundColor = "red"
btn.style.color = "white"
}

})

if(i===atual.correta){
pontuacao++
}

setTimeout(()=>{

indice++

if(indice<perguntas.length){

mostrarPergunta()

}else{

mostrarResultado()

}

},1000)

}

respostas.appendChild(botao)

})

}

function mostrarResultado(){

document.getElementById("quiz").style.display="none"

resultado.style.display="flex"

resultado.innerHTML=`

<h1>🏆 Resultado Final</h1>

<p>Você acertou <strong>${pontuacao}</strong> de <strong>${perguntas.length}</strong> perguntas!</p>

<button onclick="location.reload()" style="margin-top:30px;padding:15px 30px;font-size:18px;border:none;border-radius:10px;cursor:pointer;">
Jogar novamente
</button>

`

}