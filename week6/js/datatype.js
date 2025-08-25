// // string data type
// let myName = "Nzube";
// let myCountry = 'Canada';
// let myState = `rivers`;
// console.log(typeof(myName));

// // numbers data type
// let myAge = 45;
// let num = 23.01;
// console.log(typeof(num));

// // boolean data type
// let greaterNum = 55;
// let lesserNum = 17;
// console.log(greaterNum > lesserNum);
// console.log(typeof(greaterNum > lesserNum)); 

// // undefined data types
// let digitalWorld;
// console.log(digitalWorld);
// console.log(typeof(digitalWorld));
// // console.log(may);

// // symbol data types
// const id = Symbol("id");
// console.log(id);
// console.log(typeof(id));

// // BigInt data types
// let largeNum = 3452619017673782776178981634667n;
// console.log(largeNum);
// console.log(typeof(largeNum));

// // object data types
// const phantom = {
//     height: 56,
//     name: 'crypto',
//     isMarried: true
// };
// console.log(phantom.name);


// // javascript Arrays
// let myArray = [`Ronaldo`, `Messi`, `Mbappe`];
// console.log(myArray);
// console.log(typeof(myArray));

let favFood = [`Abacha`, `Jollof rice`, `Egusi soup`, `Yam`];
console.log(favFood);
console.log(`this array is ${favFood.length}`);

// push an item to an array
favFood.push("Egg", "Garri");
console.log(favFood);
// console.log(`this array is ${favFood.length}`);

// pop an item from an array
favFood.pop();
console.log(favFood);

// unshift an item, adds an item to the beginning
favFood.unshift("Bread");
console.log(favFood);

// shift an item, removes the first item
favFood.shift();
console.log(favFood);

favFood.splice(1, 2, 'Salad');
console.log(favFood);

let foods = favFood.slice(1, 3);
console.log(foods);

let nums = [1, 2, 3, 4];
nums.fill(0, 1, 3);
console.log(nums);

nums.copyWithin(1, 3);
console.log(nums);

let set = [2, 3];
let combined = nums.concat(set, 5);
console.log(combined);