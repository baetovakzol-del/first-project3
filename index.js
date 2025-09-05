/* // for 
//for in 
//for of 
//while 
//do while   */

// let user = {name: "Esterbek", age: 17}

// for(let key in user){
//   console.log(user[key]);
// }

// let result = [2,5,6,89,4,6,2,90,12,16,]

// for(let value of result){
//     if(value === 4) continue;
//     console.log(value);
// }

// let i = 0;

// while(i < 3){
//     console.log("hello",i);
//     i++;
// }


// let y = 5;

// do {
//     console.log("Kalyi", y);
//     y++;
//    }while(y < 3)
//   let y = 0;

// do {
//     y++
//     console.log("hello",y);
// }while(y < 4)


// let box = document.querySelector(".box")

// for(let i = 0; i < 3; i++){
//     for(let j = 0; j < 4; j++){
//         console.log(`${i+j}`);
//         box.innerHTML += ``
//     }
//     box.innerHTML +="<hr>"
//  }
let bool = prompt("birinchi san")
let bol = prompt("ekinchi san")

for(let i = 1; i <= bool; i++){
    for(let j = 1; j <= bol; j++){
       document.write(i + " * " + j + " = " + (i * j) + "<br>");
    }
    document.write("<hr>");
 }
 

// let firstNumber = Number(prompt("birinchi san"));

// let secondNumber = Number(prompt("ekinchi san"));


// let bollDiv = document.getElementById("boll");

// if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
//   alert("false");
// } else {
  
//   let from = Math.min(firstNumber, secondNumber);
//   let to   = Math.max(firstNumber, secondNumber);

//   for (let i = from; i <= to; i++) {
    
//     let title = document.createElement("h3");
//     title.textContent = i + " сан үчүн таблица";
//     bollDiv.appendChild(title);

//     for (let j = 1; j <= to; j++) {
//        let line = i + " * " + j + " = " + (i * j);
//       let p = document.createElement("p");
//       p.textContent = line;
//       bollDiv.appendChild(p);
//     }

//     let hr = document.createElement("hr");
//     bollDiv.appendChild(hr);
//   }
// }