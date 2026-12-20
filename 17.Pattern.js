// Pattern Problem in JavaScript

// Right Angle Triangle Pattern
// * 
// * * 
// * * * 
// * * * * 
// * * * * * 


for(let i=0; i<5; i++){
    let row = "";
    for(let j=0; j<=i; j++){
        row += "*"; 
    } console.log(row);
}


//2.  Inverted Right-Angled Triangle Star

for(let i=5; i>0; i--){
    let row = "";
    for(let j=0; j<-n-i; j++){
        row += "*"; 
    } console.log(row);
}

//3 .Pyramid Pattern

for(let i=1; i<=5; i++){
    let row = "";
    for(let j=1; j<=5-i; j++){
        row += " "; 
    } 
    for(let k=1; k<=2*i-1; k++){
        row += "*"
    }
    console.log(row);
}