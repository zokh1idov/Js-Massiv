// // 1 dan 15 gacha sonlarni chiqaring.

// for (let i = 1; i <= 15; i++) {
//   console.log(i);
// }

// // 1 dan 30 gacha faqat juft sonlarni chiqaring.

// for (let i = 1; i <= 30; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }

// // 1 dan 30 gacha faqat toq sonlarni chiqaring.

// for (let i = 1; i <= 30; i++) {
//   if (i % 2 == 1) {
//     console.log(i);
//   }
// }

// // 1 dan 20 gacha sonlarni kamaytirib chiqaring.

// for (let i = 20; i >= 1; i--){
//     console.log(i);
// }

// // 1 dan 20 gacha sonlarni chiqaring, lekin 12 ga yetganda to‘xtang.

// for (let i = 1; i <= 20; i++){
//     if(i < 12){
//         console.log(i);
//     }
// }

// // Massivdagi barcha sonlarni ekranga chiqaring.

// let numbers = [1, 2, 3, 4, 5, 6, ];

// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// }


// // Massivdagi faqat musbat sonlarni chiqaring.

// let numbers = [-2, 5, 0, -8, 12, 3];

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > 0) {
//         console.log(numbers[i]);
//     }
// }


// // Massivdagi faqat manfiy sonlarni chiqarib yuboring.

// let numbers = [5, -3, 10, -1, 0, -8, 7];
// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] < 0) {
//     console.log(numbers[i]);
//   }
// }


// // Massivdagi birinchi musbat sonni toping va to‘xtating.

// let numbers = [-5, -2, -3, 5, 7];

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] > 0) {
//     break;
//   }
//   console.log(numbers[i]);
// }


// // Massivdagi eng kichik sonni toping.

// let numbers= [15, 3, 10, 8, 2];
// let sum = numbers[0]; 

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] < sum) {
//         sum = numbers[i];
//     }
// }
// console.log(sum); 


// // Massivdagi eng katta sonni toping.

// let numbers= [15, 3, 10, 8, 2];
// let sum = numbers[0]; 

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > sum) {
//         sum = numbers[i];
//     }    
// }
//     console.log(sum);



// // 1 dan 50 gacha sonlardan 5 ga karrali sonlarni chiqaring.

// for (let i = 1; i <= 50; i++) {
//   if (i % 5 === 0) {
//     console.log(i);
//   }
// }


// // 1 dan 50 gacha sonlardan 3 ga karrali sonlarni chiqaring.

// for (let i = 1; i <= 50; i++) {
//   if (i % 3 === 0) {
//     console.log(i);
//   }
// }


// // Massivdagi barcha sonlarni 2 ga ko‘paytiring.

// let numbers = [5, -3, 10, -1, 0, -8, 7];

// for (let i = 0; i < numbers.length; i++) {
//     console.log(numbers[i] * 2);
// }


// // Massivdagi barcha manfiy sonlarni musbatga aylantiring.

// let numbers = [-1, -5, -7, -6, 7, -1, 8];

// for (let a = 0; a < numbers.length; a++) {
//   if (numbers[a] < 0) {
//     numbers[a] = numbers[a] * -1;
//   }
//   console.log(numbers[a] );
// }

// // Massivdagi faqat juft indeksdagi elementlarni chiqaring.

// let numbers = [1, 2, 3, 4, 5, 6];

// for (let i = 0; i < numbers.length; i++) {
//   if (i % 2 === 0) {
//     console.log(numbers[i]);
//   }
// }


// // 1 dan 20 gacha sonlarni chiqarib, 7 dan keyin to‘xtang.

// for (let i = 1; i <= 20; i++) {
//   if (i > 7) {
//     break;
//   }
//   console.log(i);
// }

// // Massivdagi elementlarni teskari tartibda chiqaring.\

// let numbers = [1, 2, 3, 4, 5];

// for (let i = numbers.length - 1; i >= 0; i--) {
//     console.log(numbers[i]);
// }


// // Massivdagi elementlarning yig‘indisini hisoblang.

// let numbers = [1, 2, 3, 7];
// let sum = 0;

// for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
// }
// console.log(sum);


// // Massivda 0 uchraganda siklni to‘xtating.

// let numbers = [4, 7, 2, 0, 9, 5];

// for (let i = 0; i < numbers.length; i++) {
//   if(numbers[i] === 0){
//     break;
//   }
//  console.log(numbers[i]);
// }