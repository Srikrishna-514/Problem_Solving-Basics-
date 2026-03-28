//isPrime or Not
num = 1
if(1>=1){
total = true
for(i=1;i<num;i++){
    if(num%2==0){
        total = false
        console.log("Not prime")
        break
        
    }
}
if(total){
    console.log("prime")
}
}else{
    console.log("1 is prime either composite");
    
}

//Sum of integers
let num = "123467891"
sum=0;
for(i=0;i<num.length;i++){
  sum += Number(num[i])

}
console.log(sum);


//sum of Odd numers
num = prompt("Enter Number:")
odd= 0
Even = 0
for(i=1;i<num.length;i++){
    if(num[i]%2!==0){
        odd += Number(num[i])
    }else{
        Even += Number(num[i])
    }
    
}
console.log(`Sum of Odd Numbers:${odd}`);
console.log(`Sum of Even Numbers:${Even}`);

//difference between even sum and odd sum
num = "16543"
EvenSum = 0;
OddSum = 0;
for( i = 0;i<num.length;i++){
    if(num[i]%2==0){
        EvenSum += Number(num[i])
    }else{
        OddSum += Number(num[i])
    }
}
console.log(`Difference${EvenSum-OddSum}`);
if(EvenSum > OddSum){
    console.log("Even Sum is bigger");
    
}else{
    console.log("odd sum is bigger");
    
}
