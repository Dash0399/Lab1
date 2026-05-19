let A = prompt("Введіть значення для A:", "1");
let B = prompt("Введіть значення для B:", "2");
let C = prompt("Введіть значення для C:", "3");
let D = prompt("Введіть значення для D:", "4");
let E = prompt("Введіть значення для E:", "5");

console.log(`Початкові значення: A=${A}, B=${B}, C=${C}, D=${D}, E=${E}`);

let tempB = B;
let tempC = C;

B = E;      
C = tempB; 
E = tempC; 

alert(`Результат перестановки(варіант ACEDB):\nA = ${A}\nB = ${B}\nC = ${C}\nD = ${D}\nE = ${E}`);