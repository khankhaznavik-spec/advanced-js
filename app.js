// =======================================================
// Section 1 – Objects (1–5)
// =======================================================

// Q1.
// JavaScript Object kya hota hai?
// Answer:
// Object JavaScript ka ek data type hai jo key-value pairs me data store karta hai.

// Real-world Example

const student = {
  name: "Ali",
  age: 20,
  city: "Karachi"
};

// name, age aur city keys hain
// Ali, 20 aur Karachi values hain


// =======================================================

// Q2.
// Dot notation aur Bracket notation me kya difference hai?

const user = {
  name: "Hasan",
  age: 22
};

// Dot Notation
console.log(user.name); // Hasan

// Bracket Notation
console.log(user["name"]); // Hasan

// Difference:
// Dot notation simple property access ke liye use hoti hai.
// Bracket notation dynamic property names aur spaces wali properties ke liye use hoti hai.


// =======================================================

// Q3.
// Output predict karein.

const student2 = {
  name: "Ali",
  age: 20
};

student2.city = "Karachi"; // Property add ki
delete student2.age; // age delete ki

console.log(student2);

// Output:
// {
//   name: "Ali",
//   city: "Karachi"
// }


// =======================================================

// Q4.
// Object.keys(), Object.values(), Object.entries()

const person = {
  name: "Ali",
  age: 20
};

console.log(Object.keys(person));
// Output:
// ["name","age"]

console.log(Object.values(person));
// Output:
// ["Ali",20]

console.log(Object.entries(person));
// Output:
// [["name","Ali"],["age",20]]


// =======================================================

// Q5.
// Object ki total properties count karein.

function countProperties(obj) {
  return Object.keys(obj).length;
}

console.log(
  countProperties({
    name: "Ali",
    age: 20,
    city: "Lahore"
  })
);

// Output:
// 3


// =======================================================
// Section 2 – Arrays (6–10)
// =======================================================

// Q6.
// Array aur Object me difference

// Array:
// - Index se access hota hai.
// - [] use hota hai.
// - Ordered data store karta hai.

// Object:
// - Key se access hota hai.
// - {} use hota hai.
// - Key-value pairs store karta hai.


// =======================================================

// Q7.
// Output predict karein.

const arr = [10, 20, 30];

arr.push(40); // Last me add
arr.pop(); // Last remove

console.log(arr);

// Output:
// [10,20,30]


// =======================================================

// Q8.
// First aur Last element print karne ke 2 methods

const numbers = [10, 20, 30];

// Method 1

console.log(numbers[0]); // First
console.log(numbers[numbers.length - 1]); // Last

// Method 2

console.log(numbers.at(0)); // First
console.log(numbers.at(-1)); // Last


// =======================================================

// Q9.
// Array ka Sum

function sum(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}

console.log(sum([10, 20, 30]));

// Output:
// 60


// =======================================================

// Q10.
// Duplicate values remove karein.

const duplicateArray = [1, 2, 2, 3, 4, 4, 5];

const uniqueArray = [...new Set(duplicateArray)];

console.log(uniqueArray);

// Output:
// [1,2,3,4,5]


// =======================================================
// Section 3 – Destructuring (11–14)
// =======================================================

// Q11.
// Destructuring kya hoti hai?

// Destructuring ka matlab hai array ya object ki values ko
// alag variables me nikalna.

// Array Destructuring

const colors = ["Red", "Blue"];

const [color1, color2] = colors;

// Object Destructuring

const userInfo = {
  name: "Ali",
  age: 20
};

const { name, age } = userInfo;


// =======================================================

// Q12.
// Output predict karein.

const color = ["red", "blue", "green"];

const [a, b, c] = color;

console.log(b);

// Output:
// blue


// =======================================================

// Q13.
// Output predict karein.

const user3 = {
  name: "Hasan",
  age: 22
};

const { name: userName, age: userAge } = user3;

console.log(userAge);

// Output:
// 22


// =======================================================

// Q14.
// Nested Object Destructuring

const user4 = {
  name: "Ali",
  address: {
    city: "Karachi"
  }
};

const {
  address: { city }
} = user4;

console.log(city);

// Output:
// Karachi


// =======================================================
// Section 4 – Shallow Copy & Deep Copy (15–18)
// =======================================================

// Q15.

// Shallow Copy:
// Sirf first level copy hoti hai.
// Nested object same reference share karta hai.

// Deep Copy:
// Pura object copy hota hai.
// Nested object bhi alag hota hai.


// =======================================================

// Q16.
// Output predict karein.

const user1 = {
  name: "Ali",
  address: {
    city: "Karachi"
  }
};

const user2 = user1;

user2.address.city = "Lahore";

console.log(user1.address.city);

// Output:
// Lahore


// =======================================================

// Q17.
// Spread operator ka issue

const obj1 = {
  name: "Ali",
  address: {
    city: "Karachi"
  }
};

const obj2 = {
  ...obj1
};

obj2.address.city = "Lahore";

console.log(obj1.address.city);

// Output:
// Lahore

// Explanation:
// Spread operator sirf first level copy karta hai.
// Nested object same reference share karta hai.


// =======================================================

// Q18.
// Deep Copy ke 3 methods

// Method 1

structuredClone(obj);

// Method 2

JSON.parse(JSON.stringify(obj));

// Method 3

_.cloneDeep(obj);

// =======================================================
// Section 5 – Rest & Spread Operator (19–22)
// =======================================================

// Q19.

// Rest Operator (...)
// Multiple values ko ek array me collect karta hai.

// Spread Operator (...)
// Array ya object ko expand karta hai.


// =======================================================

// Q20.
// Output predict karein.

const array = [10, 20, 30];

const newArray = [...array, 40];

console.log(newArray);

// Output:
// [10,20,30,40]


// =======================================================

// Q21.
// Output predict karein.

function total(...numbers2) {
  console.log(numbers2);
}

total(10, 20, 30, 40);

// Output:
// [10,20,30,40]


// =======================================================

// Q22.
// 2 Objects merge karein.

const firstObj = {
  name: "Ali"
};

const secondObj = {
  age: 20
};

const mergedObj = {
  ...firstObj,
  ...secondObj
};

console.log(mergedObj);

// Output:
// {
//   name: "Ali",
//   age: 20
// }


// =======================================================
// Section 6 – Higher Order Methods (23–26)
// =======================================================

// Q23.

// map()
// New array return karta hai.

// forEach()
// Koi new array return nahi karta.


// =======================================================

// Q24.
// filter() se even numbers

const nums = [1, 2, 3, 4, 5, 6];

const even = nums.filter(num => num % 2 === 0);

console.log(even);

// Output:
// [2,4,6]


// =======================================================

// Q25.
// reduce() se sum

const marks = [10, 20, 30];

const totalMarks = marks.reduce((sum, value) => {
  return sum + value;
}, 0);

console.log(totalMarks);

// Output:
// 60


// =======================================================

// Q26.

// find()
// Sirf pehla matching element return karta hai.

// filter()
// Saare matching elements array me return karta hai.


// =======================================================
// Section 7 – call(), apply(), bind() (27–29)
// =======================================================

// Q27.

// call()
// Arguments comma se pass hote hain.

// Example:
// fn.call(obj, a, b);

// apply()
// Arguments array me pass hote hain.

// Example:
// fn.apply(obj, [a, b]);

// bind()
// Naya function return karta hai.

// Example:
// const newFunction = fn.bind(obj);


// =======================================================

// Q28.
// Output predict karein.

const user5 = {
  name: "Hasan"
};

function greet(city) {
  console.log(this.name, city);
}

greet.call(user5, "Karachi");

// Output:
// Hasan Karachi


// =======================================================

// Q29.
// Output predict karein.

const user6 = {
  name: "Ali"
};

function sayHello(country) {
  console.log(this.name, country);
}

const result = sayHello.bind(user6);

result("Pakistan");

// Output:
// Ali Pakistan


// =======================================================
// Final Mixed Question (30)
// =======================================================

const originalUser = {
  name: "Hasan",
  skills: ["HTML", "CSS"]
};

const copy = {
  ...originalUser
};

copy.skills.push("JavaScript");

console.log(originalUser.skills);

console.log(copy.skills);

// Output:
// ["HTML","CSS","JavaScript"]
// ["HTML","CSS","JavaScript"]


// Explanation:
// Spread operator ne sirf first level copy ki.
// skills array same reference share kar rahi hai.
// Isliye copy me change karne se original bhi change ho gaya.


// Is code me Shallow Copy hui hai ya Deep Copy?

// Answer:
// Shallow Copy hui hai.


// Deep Copy ka solution

const deepCopy = structuredClone(originalUser);

deepCopy.skills.push("React");

console.log(originalUser.skills);

// Output:
// ["HTML","CSS","JavaScript"]

console.log(deepCopy.skills);

// Output:
// ["HTML","CSS","JavaScript","React"]


// structuredClone() use karne se kya farq padega?

// Answer:
// structuredClone() nested arrays aur objects ki bhi
// alag copy banata hai.
// Isliye deepCopy me changes karne se original object
// bilkul change nahi hota.