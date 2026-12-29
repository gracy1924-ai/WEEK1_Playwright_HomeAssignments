// Arrrays metthods

let arr = [1, 2, 3, 4, 5, 9, 11];

console.log(arr.push(6));
console.log(arr); 
console.log(arr.pop()); 
console.log(arr); 
console.log(arr.shift()); 
console.log(arr);
console.log(arr.unshift(24,55));
console.log(arr);

console.log(arr.indexOf(5));
console.log(arr.includes(5));

console.log(arr.reverse());
console.log(arr.sort((a, b) => b - a));
console.log(arr.sort((a, b) => a - b));


let funArrow = ()=>{
    console.log('Hello team i am an arrow function');
    let getTotalPrice = (price,tax)=>price+tax
console.log(getTotalPrice(1000,25))
    
}
funArrow()

// Reverse text 
let text ="testleaf";
console.log(text.split("").reverse().join(""));


// Duplicate numbers

 let num=[56,78,90,23,90,76,43,56]
 console.log(num.length);
  for(let i=0;i<num.length;i++){
   for(let j=i+1;j<num.length;j++){
    if(num[i]==num[j]){
        console.log(num[i]);
    }
   }
  }
