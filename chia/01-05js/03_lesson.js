
// let name="Aftab"

// let repocount=50

// console.log(`Hello my name is ${name} and my repo count is ${repocount}`);

/*{

    let gameName =new String("hiteshhc") 
    
    console.log(gameName);
    console.log(gameName.valueOf());
    console.log(gameName.length);
    
    for (let index = 0; index < gameName.length; index++) {
        console.log(index,gameName[index]);
        
    }
    
    console.log(gameName.indexOf("h"));
    console.log(gameName[gameName.length - 2]);
    console.log(gameName[0]); 
    
    console.log(gameName.charAt);
    console.log(gameName.charCodeAt);
    console.log(gameName.endsWith);


}*/


    let web="Aftab Sayyad  "

    // for (let i = 0; i < web.length; i++) {
    //     console.log(i,web[i]);
        
    // }

    console.log(web.length);
    console.log(web.charAt(4));
    console.log(web.at(4));  // takes -ve  start from back -1
    console.log(web.toUpperCase());
    console.log(web.toLowerCase());
    console.log(web.indexOf('b'));
    console.log(web.lastIndexOf("a"));
    console.log(web.includes("yya"));   // boolean
    console.log(web.startsWith("A"));   // boolean
    console.log(web.endsWith("d"));      // boolean
    console.log(web.slice(2,8));            // takes -ve and does not include the last one
    console.log(web.substring(2,8));             // does not include the last one
    console.log(web.replace("a","b"));
    console.log(web.replaceAll("a","b"));
    console.log(web.trim());   // removes whitespaces
    console.log(web.split(" "));
    console.log(web.repeat(4));
    console.log(web.concat("abc"));
    console.log(web.length);
    console.log(web.padStart(20,"0"));
    console.log(web.padEnd(16,"0"));
   
    
for (let i = 0; i < web.length; i++) {
    console.log(i,web[i]);
    
}


 