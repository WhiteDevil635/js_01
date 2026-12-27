const user={
    name:"Aftab",
    age:18,
    greetings:function(){
        console.log(`Hello ,${this.name}`);
        console.log(this);
        
    }
}


const user1={
    name:"Rohan",
    greetings:user.greetings
}


// user.greetings()
// user1.greetings() 
// user.name="dog"
// user.greetings()

console.log(this);


function chai(){
    let username = "hitesh"
    console.log(this.username);
}

chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }


const chai = () => {
    let username = "hitesh"
    console.log(this.username);
}
chai()




