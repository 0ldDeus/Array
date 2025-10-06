// Задание №1

let fruits = ["Яблоко", "Банан", "Апельсин"];
console.log(fruits);

//Задание №2

console.log (fruits[0]);
console.log(fruits [2]);
fruits.push ("Груша");
console.log (fruits);

// Задание №3 

let fruits2 = fruits.pop(); // Удаление последнего элемента массива
console.log(fruits);
let fruits3 = fruits.shift(); // Удаление первого элемента массива
console.log(fruits);

// Задание №4

fruits.forEach(
    function(fruits){
        console.log(fruits);
    }

);

// Задание №5 

let length = fruits.map(fruits => fruits.length);
console.log(length);

// Задание №6

let numbers = [1,2,3,4,5,6,7,8,9,10];
let evenNumbers = numbers.filter(numbers => numbers % 2 === 0);
console.log(evenNumbers);

// Задане №7

let sum = numbers.reduce ((acc, num) => acc + num, 0); // num - сокращенное названние(можно использовать любые)/ acc тоже. Первый элемент acc это аккумулятор(хранит промежуточный результат)
console.log(sum);

// Задание №8

let result = numbers.find (numbers => numbers > 5);
console.log(result);

// Задание №9

let arr1 = [1,2,3];
let arr2 = [4,5,6];
let arr3 = arr1.concat(arr2);
console.log(arr3);

// Задание №10

let Banana  =fruits.includes("Банан");
console.log(Banana);

// Задание №11
let reverseFriuts = fruits.reverse();
console.log(reverseFriuts);