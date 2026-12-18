
// 1. Adding and removing elements

const a=[0,1,2,3,4,5,6]
const b=new Array(10,11,12,13,14,15)

console.log("1) ",a);
console.log("2) ",b);
/*

a.push(7)
b.push(7)

console.log("3) ",a);
console.log("4) ",b);

a.pop()
b.pop()

console.log("5) ",a);
console.log("6) ",b);

a.shift()
b.shift()

console.log("7) ",a);
console.log("8) ",b);

a.unshift(0)
b.unshift(9)

console.log("9) ",a);
console.log("10) ",b);


const c=a.slice(1,3)
const d=b.slice(1,3)

console.log("11) ",a);
console.log("12) ",b);
console.log("13) ",c);
console.log("14) ",d);

const e=a.splice(1,3)
const f=b.splice(1,3)

console.log("15) ",a);
console.log("16) ",b);
console.log("17) ",e);
console.log("18) ",f);

const e=a.toSpliced(1,3)
const f=b.toSpliced(1,3)

console.log("15) ",a);
console.log("16) ",b);
console.log("17) ",e);
console.log("18) ",f);



// 2. Searching and checking elements  


console.log("19) ",a.includes(1));
console.log("20) ",b.includes(11));

console.log("21) ",a.indexOf(5));
console.log("22) ",b.indexOf(15));

console.log("23) ",a.lastIndexOf(0));
console.log("24) ",b.lastIndexOf(15));


let num;
console.log("25) ",a.find((num)=>num>2));
console.log("26) ",b.find((num)=>num>12));

console.log("27) ",a.findLast((num)=>num>4));
console.log("28) ",b.findLast((num)=>num>13));

console.log("29) ",a.findIndex((num)=>num>4));
console.log("30) ",b.findIndex((num)=>num>13));

console.log("31) ",a.findLastIndex((num)=>num>4));
console.log("32) ",b.findLastIndex((num)=>num>13));


// 3. Iteration methods

let num;
console.log("33) ",a.filter((num)=>num>4));
console.log("34) ",b.filter((num)=>num>13));

console.log("35)",a.forEach(num=>console.log(num)));
console.log("36)",b.forEach(num=>console.log(num)));

const g=a.forEach(num=>{console.log(num*2);})
console.log("37) ",g);

const h=b.forEach(num=>{console.log(num*2);})
console.log("38) ",h);

// a.forEach((num, index) => {        modifying the original array using foreach()
//     a[index] = num * 2;
// });
// console.log(a);


const i=a.map(num=>num*2)
const j=b.map(num=>num*2)
console.log("39) ",i);
console.log("40) ",j);

*/

const k=a.reduce((acc,curr)=>acc+curr,0)
console.log("41) ",k);

