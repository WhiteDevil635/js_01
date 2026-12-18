"use strict";
/*
console.log("hello world");

function istrue(well){
    if(well==3){
        return true;
    }else{
        return false;
    }
}

let well=3;
console.log(istrue(3));


function istrue1(well){
    if(well=='3'){
        return true;
    }else{
        return false;
    }
}

console.log(istrue1(3));


function istrue2(well){
    if(well==='3'){
        return true;
    }else{
        return false;
    }
}

console.log(istrue2(3));


let state={
    "name":"Delhi",
    "temp" : "hot",
    "popu" :"over"
};
  
state.color="white";
console.log(state.color);
console.log(state["color"]);
console.table([state]);

let accid="ac";

console.table([accid]);
*/

var myGlobal=10;

function fun1(){
    let oppsGlobal=5;
}

function fun2(){
    var output=" ";
    if(typeof myGlobal !="undefined"){
        output+="myGlobal :"+ myGlobal;
    }

    if(typeof oppsGlobal!="undefined"){
        output+="oppsGlobal :"+oppsGlobal;
    }
    console.log(output);
}
fun1();
fun2();


function  nextline(arr,item){
    arr.push(item);
    return arr.shift();
}

var testArr=[1,2,3,4,5];
console.log("Before : "+JSON.stringify(testArr));
console.log(nextline(testArr,6));
console.log("After :"+JSON.stringify(testArr));

testArr.push(7);
testArr.pop();
testArr.unshift(0);
console.log(testArr);

let ourdog={
    "name" :"Cap",
    "legs":4,
    "tails":1,
    "friends":"bad1"
};


console.log(ourdog);
console.log(ourdog.name);
console.log(ourdog["legs"]);
console.table(ourdog);

ourdog.name="Happy";
ourdog.bark="woh";
console.table(ourdog);
delete ourdog.bark;
console.table(ourdog);

let name = "Aft";

alert(name);




