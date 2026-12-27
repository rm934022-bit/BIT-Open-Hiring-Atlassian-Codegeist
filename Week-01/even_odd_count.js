let nums=process.argv.slice(2).map(Number);
let even=0;
let odd=0;
for(let n of nums){
    if(n%2===0){
        even++;
    } else{
        odd++;
    }
}
console.log("Even Count:",even);
console.log("Odd Count:",odd);