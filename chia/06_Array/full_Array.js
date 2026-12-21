
// 1. Adding and removing elements

const a = [0, 1, 2, 3, 4, 5, 6]
const b = new Array(10, 11, 12, 13, 14, 15)

/*
console.log("1) ",a);
console.log("2) ",b);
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

const g=a.toSpliced(1,3)
const h=b.toSpliced(1,3)

console.log("19) ",a);
console.log("20) ",b);
console.log("21) ",g);
console.log("22) ",h);

*/


// 2. Searching and checking elements  
/*

console.log("3) ",a.includes(1));
console.log("4) ",b.includes(11));

console.log("5) ",a.indexOf(5));
console.log("6) ",b.indexOf(15));

console.log("7) ",a.lastIndexOf(0));
console.log("8) ",b.lastIndexOf(15));


console.log("9) ",a.find((num)=>num>2));
console.log("10) ",b.find((num)=>num>12));

console.log("11) ",a.findLast((num)=>num>4));
console.log("12) ",b.findLast((num)=>num>13));

console.log("13) ",a.findIndex((num)=>num>4));
console.log("14) ",b.findIndex((num)=>num>13));

console.log("15) ",a.findLastIndex((num)=>num>4));
console.log("16) ",b.findLastIndex((num)=>num>13));
*/


// 3. Iteration methods

/*

console.log("2) ",a.filter((num)=>num>4));
console.log("3) ",b.filter((num)=>num>13));

console.log("4)",a.forEach(num=>console.log(num)));
console.log("5)",b.forEach(num=>console.log(num)));

const g=a.forEach(num=>{console.log(num*2);})
console.log("6) ",g);

const h=b.forEach(num=>{console.log(num*2);})
console.log("7) ",h);

// a.forEach((num, index) => {       // modifying the original array using foreach()
//     a[index] = num * 2;
// });
// console.log(a);


const i=a.map(num=>num*2)
const j=b.map(num=>num*2)
console.log("8) ",i);
console.log("9) ",j);


const k=a.reduce((acc,curr)=>acc+curr,0)
console.log("10) ",k);

const l=b.reduce((acc,curr)=>acc+curr,0)
console.log("11) ",l);


const m=a.reduceRight((acc,curr) => {
    console.log("12) Acc :",acc,"Curr :",curr);
    return acc+curr;
},0);

console.log("13) Result :",m);


const a1 = [1, 2, 3, 4];

const result = a1.flatMap((num) => [num, num * 2]);

console.log("14) ",result);



// 4. Converting and joining arrays


console.log("3) ",a.join("-"));
console.log("4) ",a.toString());
console.log("5) ",Array.from("aftab"));
console.log("6) ",Array.of(10,20,30));
console.log("7) ",Array.isArray(a));

*/


// 5. Sorting and reversing

const c = [40, 10, 30, 20 ,50];
const d = new Array(5, 6, 2, 1, 4, 3)
/*
console.log("3) ",c);
console.log("4) ",d);

console.log("5) ",c.sort((x,y)=>x-y));
console.log("6) ",d.sort((a,b)=>a-b));

console.log("7) ",c.reverse());
console.log("8) ",d.reverse());


console.log("9) ",c.toSorted());
console.log("10) ",d.toSorted());


console.log("11) ",c.toReversed());
console.log("12) ",d.toReversed());



// 6. Extracting and modifying arrays


const arr = [10, 20, 30, 40, 50];



const t=(arr.with(2,60));

console.log(t)
console.log(arr);

console.log(arr.copyWithin(1,4));

console.log(arr.fill(0));



*/
// 7. Flattening arrays


const e = [1, 2, [3, 4, [5, 6]]];

console.log(e.flat());
// console.log(e);

console.log(e.flat(Infinity));
// console.log(e);



