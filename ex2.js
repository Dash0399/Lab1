alert("Обчислення діаметра описаного кола трикутника за координатами його вершин.");

let x1 = parseFloat(prompt("Вершина 1. Введіть X1:"));
let y1 = parseFloat(prompt("Вершина 1. Введіть Y1:"));
let x2 = parseFloat(prompt("Вершина 2. Введіть X2:"));
let y2 = parseFloat(prompt("Вершина 2. Введіть Y2:"));
let x3 = parseFloat(prompt("Вершина 3. Введіть X3:"));
let y3 = parseFloat(prompt("Вершина 3. Введіть Y3:"));

let a = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
let b = Math.sqrt(Math.pow(x3 - x2, 2) + Math.pow(y3 - y2, 2));
let c = Math.sqrt(Math.pow(x1 - x3, 2) + Math.pow(y1 - y3, 2));

if (a + b <= c || a + c <= b || b + c <= a) {
    alert("Помилка! Точки лежать на одній прямій, трикутник не існує.");
} 
else {
    let p = (a + b + c) / 2; 
    let S = Math.sqrt(p * (p - a) * (p - b) * (p - c));

    let diameter = (a * b * c) / (2 * S);

    alert(`Довжини сторін:\na = ${a.toFixed(2)}\nb = ${b.toFixed(2)}\nc = ${c.toFixed(2)}\n\nПлоща трикутника: ${S.toFixed(2)}\nДіаметр описаного кола: ${diameter.toFixed(4)}`);
}