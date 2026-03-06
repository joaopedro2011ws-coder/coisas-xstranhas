function login(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

if(user && pass){

localStorage.setItem("user",user)

document.getElementById("login").style.display="none"
document.getElementById("app").style.display="block"

}

}

function mod(valor){

let m=(valor-10)/2
return Math.ceil(m)

}

function rolar(attr){

let val=parseInt(document.getElementById(attr).value)
let modificador=mod(val)

let dado=Math.floor(Math.random()*20)+1

let total=dado+modificador

document.getElementById("resultado").innerText=
"d20: "+dado+" + mod "+modificador+" = "+total

}

function rolarCustom(){

let texto=document.getElementById("dados").value

let partes=texto.split("d")
let qtd=parseInt(partes[0])
let resto=partes[1]

let mod=0

if(resto.includes("+")){
let p=resto.split("+")
resto=p[0]
mod=parseInt(p[1])
}

let faces=parseInt(resto)

let total=0

for(let i=0;i<qtd;i++){
total+=Math.floor(Math.random()*faces)+1
}

total+=mod

document.getElementById("resultado").innerText="Resultado: "+total

}
