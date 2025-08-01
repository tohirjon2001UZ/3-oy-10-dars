// ================================
//        OSON MASALALAR (7 ta)
// ================================

// 1-masala
// Berilgan arrayga bitta qiymat qoвЂshing.
// Foydalanish: push()
// function addToEnd(arr, value) {
//   arr.push(value);
//   return arr;
// }

// let arr = [1, 2, 3, 4, 5];
// let value = 6;
// console.log(addToEnd(arr, value));

// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()
// function removeLast(arr) {
//     arr.pop()
//     return arr
// }
// let arr=[1,2,3,4,5,6]
// console.log(removeLast(arr));

// 3-masala
// Array boshiga yangi element qoвЂshing.
// Foydalanish: unshift()
// function addToStart(arr, value) {
//     arr.unshift(value);
//     return arr;
// };
// let arr=[1,2,3,4,5];
// let value=0;

// console.log(addToStart(arr, value));

// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()
// function removeFirst(arr) {
//     arr.shift();

//     return arr;
// };

// let arr=["Ali", "Vali", "Hasan", "Husan"];
// console.log(removeFirst(arr));

// 5-masala
// Stringdagi boвЂsh joylarni olib tashlang.
// Foydalanish: trim()
// function cleanString(str) {
//     console.log(str.trim());
// }

// let str="      Hello World       "
// cleanString(str)

// 6-masala
// Berilgan string katta harflarga oвЂtkazilsin.
// Foydalanish: toUpperCase()
// function shout(str) {
//     console.log(str.toUpperCase());

// };

// let str="hello world";
// shout(str);

// 7-masala
// Massivda qiymat bor-yoвЂqligini tekshiring.
// Foydalanish: includes()
// function hasValue(arr, value) {
//   console.log(arr.includes(value,1));
// }
// let arr = ["Ali", "Vali", "Hasan"];
// let value = "Vali";

// hasValue(arr, value)

// ================================
//     OвЂRTACHA DARAJADAGI MASALALAR (7 ta)
// ================================

// 8-masala
// Berilgan soвЂz "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()
// function startsWithA(str) {
//   console.log(str.toLowerCase().startsWith("a"));
// }

// let str = "Ali";
// startsWithA(str)

// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()
// function containsApple(arr) {
//     console.log(arr.includes("apple"));

// }
// let arr=["orange", "quince", "apple"];

// containsApple(arr);

// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()
// function getKeys(obj) {
//     console.log(Object.keys(obj));

// };
// const obj={
//     firstName:"Ali",
//     lastName:"Aliyev",
//     age:18,
// }

// getKeys(obj)

// 11-masala
// Object ichidagi barcha qiymatlarni arrayga oвЂtkazing.
// Foydalanish: Object.values()
// function getValues(obj) {
//   console.log(Object.values(obj));
// };
// const obj={
//     firstName:"Ali",
//     lastName:"Aliyev",
//     age:18,
// };

// getValues(obj)

// 12-masala
// String ichidagi barcha boвЂsh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")
// function removeSpaces(str) {
//     console.log(str.replaceAll(" ",""));

// };

// let str="Hello World, Salom Dunyo";
// removeSpaces(str);

// 13-masala
// Arrayning teskari koвЂrinishini qaytaring.
// Foydalanish: reverse()
// function reverseArray(arr) {
//   console.log(arr.reverse());
// };
// let arr=[1,2,3,4,5];
// reverseArray(arr)

// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()
// function objectToEntries(obj) {
//     console.log(Object.entries(obj));

// };

// const obj={
//     firstName:"Ali",
//     lastName:"Aliyev",
//     age:18,
// };

// objectToEntries(obj);

// ================================
//         QIYIN MASALALAR (7 ta)
// ================================

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()
// function hasAdmin(obj) {
//     console.log(obj.hasOwnProperty("admin"));

// };

// let obj={
//     name:"Ali",
//     age:24,
//     admin:"salom"
// };
// hasAdmin(obj)

// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()
// function lastThree(str) {
//     console.log(str.slice(-3));

// };

// let str="Salomat";
// lastThree(str)

// 17-masala
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qoвЂshing.
// function increaseAge(obj) {
//   let entries = Object.entries(obj);
//   let i = 0;
//   while (i < entries.length) {
//     if (entries[i][0] == "age") {
//       entries[i][1] += 1;
//     }
//     i++
//   }
//   return Object.fromEntries(entries)
// }

// let obj = {
//   firstName: "Ali",
//   lastName: "Xasanov",
//   age: 24,
// };

// console.log(increaseAge(obj));

// 18-masala
// Stringni ichidagi har bir boвЂshliqdan keyin vergul qoвЂshing.
// Masalan: "salom dunyo" => "salom, dunyo"
// function addComma(str) {
//     console.log(str.replaceAll(" ",", "));

// }
// let str="salom dunyo";
// addComma(str);

// 19-masala
// Massivda oxirgi boвЂlib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()
// function lastBananaIndex(arr) {
//     console.log(arr.lastIndexOf("banana"));

// };
// let arr=["quince", "pear", "banana", "pomegranate", "banana", "lemon"];
// lastBananaIndex(arr);

// 20-masala
// Massivda 2-dan 5-gacha boвЂlgan elementlarni kesib oling.
// Foydalanish: slice()
// function sliceMiddle(arr) {
//     console.log(arr.slice(2,5));

// };
// let arr=[1,2,3,4,5,6,7,8,9,10];
// sliceMiddle(arr)

// 21-masala
// String ichida "javascript" soвЂzini "JS" bilan almashtiring.
// Foydalanish: replaceAll()
// function shortenJS(str) {
//   console.log(str.replaceAll("javascript", "JS"));
// };

// let str="javascript bu dasturlash tili";
// shortenJS(str)
