let input1=document.getElementById("uno")
let input2=document.getElementById("dos")
let but1=document.getElementById("suma")
let but2=document.getElementById("resta")
let but3=document.getElementById("multi")
let but4=document.getElementById("divi")
let resultado=document.getElementById("resultado")


but1.addEventListener("click", su)
function su(){
    let a=Number(uno.value)
    let b=Number(dos.value)
    let sumita
    sumita=a+b;
    resultado.textContent=sumita
}
but2.addEventListener("click", re)
function re(){
    let c=Number(uno.value)
    let d=Number(dos.value)
    let restita
    restita=c-d;
    resultado.textContent=restita
}
but3.addEventListener("click", mul)
function mul(){
    let e=Number(uno.value)
    let f=Number(dos.value)
    let multipli
    multipli=e*f;
    resultado.textContent=multipli
}
but4.addEventListener("click", di)
function di(){
    let g=Number(uno.value)
    let h=Number(dos.value)
    let divis
    divis=g/h;
    resultado.textContent=divis
}