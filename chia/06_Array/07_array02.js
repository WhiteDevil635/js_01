

const marvel_heros=["thor","Ironman","spiderman"]
const dc_heros=["superman","flash","batman"]

// marvel_heros.push(dc_heros)
// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// const a=marvel_heros.concat(dc_heros);
// console.log(a);


const a = [1, 2];
const b = [3, 4];
const c = [5, 6];

const result = a.concat(b, c);

console.log(result);

const all_new_heros=[...marvel_heros,...dc_heros]
// console.log(all_new_heros);


const ab=[1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real=ab.flat(Infinity)
console.log(real)

console.log(Array.isArray("Hitesh"));
console.log(Array.from("Hitesh"));
console.log(Array.from({name:"Hitesh"})); //intersting


let sc=100
let sc1=200
let sc3=300

console.log(Array.of(sc,sc1,sc3));
