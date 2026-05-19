alert("Перевірка потрапляння точки у перетин вертикальної смуги та кола.");

let stripXMin = 2; 
let stripXMax = 6; 

let circleXc = 4;  
let circleYc = 0;  
let circleR = 3;   

alert(`Параметри системи:\n1. Вертикальна смуга: X від ${stripXMin} до ${stripXMax}\n2. Коло: центр (${circleXc}, ${circleYc}), радіус R = ${circleR}`);

let px = parseFloat(prompt("Введіть координату точки X:"));
let py = parseFloat(prompt("Введіть координату точки Y:"));

let inStrip = (px >= stripXMin && px <= stripXMax);
let inCircle = (Math.pow(px - circleXc, 2) + Math.pow(py - circleYc, 2) <= Math.pow(circleR, 2));

if (inStrip && inCircle) {
    alert(`Результат: точка (${px}, ${py}) потрапила у перетин фігур.`);
} 
else {
    let reason = "";
    if (!inStrip) reason += "поза вертикальною смугою\n";
    if (!inCircle) reason += "поза межами кола\n";
    alert(`Результат: точка (${px}, ${py}) НЕ потрапила у перетин.\nПричина: ${reason}`);
}