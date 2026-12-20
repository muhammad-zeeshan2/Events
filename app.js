// console.log("Hello");

// let h1 = document.getElementById("Heading");
// console.log("h1");
// h1.innerHTML = "Hello Abduallah";

// function submit(){
//     let name = document.getElementById("Name");
//     console.log(name.value);
// }

let div = document.getElementById("div1");
let button = document.getElementById ("button1");

// button.addEventListener("click" , function(){
// div.style.backgroundColor = "yellow"
// 
   
// })

function OFF(){
     div.style.backgroundColor = "yellow";
     button.innerHTML= "OFF";
     button.style.backgroundColor="red"
}

function ON(){
    div.style.backgroundColor = "black";
    button.innerHTML = "ON";
     button.style.backgroundColor="green"
}

