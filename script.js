/* CURSOR */

const cursor=document.querySelector(".cursor")

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px"
cursor.style.top=e.clientY+"px"

})

/* HEADER SCROLL */

window.addEventListener("scroll",()=>{

let header=document.getElementById("header")

if(window.scrollY>50){

header.style.background="rgba(0,0,0,0.7)"

}else{

header.style.background="rgba(0,0,0,0.3)"

}

})

/* SCROLL REVEAL */

const cards=document.querySelectorAll(".card")

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1
entry.target.style.transform="translateY(0)"

}

})

})

cards.forEach(card=>{

card.style.opacity=0
card.style.transform="translateY(50px)"
card.style.transition="1s"

observer.observe(card)

})