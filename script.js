var h1=document.querySelector("h1")
var inc=document.querySelector("#inc")
var dec=document.querySelector("#dec")

var num=0

inc.addEventListener('click',function(){
num++
h1.innerHTML=num
})

dec.addEventListener('click',function(){
num--
h1.innerHTML=num
})