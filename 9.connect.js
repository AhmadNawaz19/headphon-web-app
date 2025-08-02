let container=document.querySelector(".container");
let div1=document.createElement("div");
let box1=document.querySelector(".box1");
let p1=document.createElement("p");
p1.innerText="RS: 3999";
p1.classList="p1class";
div1.append(p1);


box1.addEventListener("click",()=>{
    box1.remove();
    div1.classList="div1class";
    container.append(div1);
    setTimeout(() => {
        container.append(box1);
        div1.remove();
    }, 2000);
})

// div 2


 let div2=document.createElement("div");
 let box2=document.querySelector(".box2");
let p2=document.createElement("p");
p2.innerText="RS: 3999";
p2.classList="p1class";
div2.append(p2);


box2.addEventListener("click",()=>{
    box2.remove();
    div2.classList="div1class";
    container.append(div2);
    setTimeout(() => {
        container.append(box2);
        div2.remove();
    }, 2000);
})

// div 3

let div3=document.createElement("div");
let box3=document.querySelector(".box3");
let p3=document.createElement("p");
p3.innerText="RS: 3999";
p3.classList="p1class";
div3.append(p3);


box3.addEventListener("click",()=>{
   box3.remove();
   div3.classList="div1class";
   container.append(div3);
   setTimeout(() => {
       container.append(box3);
       div3.remove();
   }, 2000);
})

// div 4

let div4=document.createElement("div");
let box4=document.querySelector(".box4");
let p4=document.createElement("p");
p4.innerText="RS: 3999";
p4.classList="p1class";
div4.append(p4);


box4.addEventListener("click",()=>{
   box4.remove();
   div4.classList="div1class";
   container.append(div4);
   setTimeout(() => {
       container.append(box4);
       div4.remove();
   }, 2000);
})