// const tinderUser=new Object() // singelton object

/*
const tinderUser={}
tinderUser.id="123abc"
tinderUser.name="Sammy"
tinderUser.isLoggedIn=false

console.log("1) ",tinderUser);

// 5. Nested objects

const regularUser={
    email:"some@gamil.com",
    fullname:{
        userfullname:{
            firstName:"Aftab",
            lastName:"Sayyad"
        }
    }
}

console.log("2) ",regularUser.fullname.userfullname.firstName);
console.log("3) ",regularUser.fullname.userfullname);


const a1={1:"a",2:"b"}
const b1={3:"c",4:"d"}
const c1={5:"e",6:"f"}

console.log("4) ",a1);
const g=Object.assign({},a1,b1)
console.log("5) ",g);
console.log("6) ",a1);
const h={...a1,...b1,...c1}
console.log("7) ",h);

const users=[
    {

    },
    {

    },
    {

    }
]
users[1].email

// console.log("8) ",tinderUser);

// 6. Important Object methods

console.log("8) ",Object.keys(tinderUser));
console.log("9) ",Object.values(tinderUser));
console.log("10) ",Object.entries(tinderUser));


console.log("11) ",tinderUser.hasOwnProperty('isLoggedIn'));


class Singleton {
    constructor() {
        if (Singleton.instance) {
            return Singleton.instance;
        }

        Singleton.instance = this;
        this.name = "Aftab";
    }
}

const obj1 = new Singleton();
const obj2 = new Singleton();

console.log("14) ",obj1 === obj2);


// 1. Normal class (Non-Singleton)

// class User {
//     constructor(name) {
//         this.name = name;
//     }
// }

// const user1 = new User("Aftab");
// const user2 = new User("Rahul");

// console.log(user1 === user2); // false




// 2. Singleton class

// class User {
//     constructor(name) {
//         if (User.instance) {
//             return User.instance;
//         }

//         User.instance = this;
//         this.name = name;
//     }
// }

// const user1 = new User("Aftab");
// const user2 = new User("Rahul");

// console.log(user1 === user2); // true

// console.log(user1.name); // Aftab
// console.log(user2.name); // Aftab

*/



// Object Destructuring

 
const course={
    coursename:"js in hindi",
    price:"999",
    courseInstructor:"hitesh",
    duration: "3 months",
    platform: "youtube"
}

// course.courseInstructor

// const {courseInstructor}=course     //Normal destructuring
// const {courseInstructor:instr}=course   //Destructuring with renaming

// console.log(courseInstructor)


// console.log(instr);

// const {coursename, age = 18} = course;  //Extract with default

const {
    coursename,
    price,
    courseInstructor, // Extract multiple properties
    duration,
    platform
} = course;

console.log(coursename);
console.log(age);
