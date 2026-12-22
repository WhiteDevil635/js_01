
const mysym=Symbol("mykey1" )

const jsu={
    name:"aftab",
    "fullname":"Aftab sayyad",
    age:18,
    location:"pune",
    email:"aftabsayyad@gmail.com",
    isLoginDays:["Monday","Sturday"],
    [mysym]:"myjek"
}


console.log("1) ",jsu.name);
console.log("2) ",jsu["age"]);
console.log("3) ",jsu.fullname);
console.log("4) ",jsu["fullname"]);
console.log("5) ",jsu[mysym]);



// Adding
jsu.date=22-12-2026 


//Updating data
jsu.email="aftab@gmail.com" 
console.log("6) ",jsu["email"]);


// Deleting
delete jsu.name;

console.log(jsu);


//  freezing data values 
// Object.freeze(jsu)
jsu.email="aftabsayyad@gmail.com" 

jsu.greeting=function(){
    console.log("8) ","Hello JS user")
}

console.log("7) ",jsu.greeting);
console.log("9) ",jsu.greeting());


// using string interpolation 
// 4. Objects can contain functions (Methods)
jsu.greeting2=function(){
    console.log("11) "+`Hello JS , ${this.name} user`)
}

console.log("10) ",jsu.greeting2);
console.log("12) ",jsu.greeting2());

