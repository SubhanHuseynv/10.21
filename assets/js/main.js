
function isPowerOfTwo(n) {
    let isPoiwer = false;
    if (n => 1) {
        for (let i = 1; i <= n / 2; i++) {
            if (2 ** i == n) {
                isPoiwer = true;
                break;
            }
        }
    }
    if (isPoiwer == true) {
        console.log("quvvetidir")
        return;
    }
    console.log("quvvet deyil")

}

function isComposite(num){
    if(num<=0){
        return "eded musbet deyil";
    }
    if(num==1){
        return "ne sadedir ne murekkeb";
    }
    for(let i=2;i<=num/2;i++){
        if(num%i==0){
            return true;
        }
    }
    return false    

}

function countNumbers(number){
  if (number==0) {
    console.log("1");
    return;
  }
    if (number<0) {
    console.log("Eded menfidir");
    return;
  }

 let say = 0;
  while (number > 0) {
    number = number / 10; 
    say++;                  
  }
  console.log(say)

}

function countNumbersWithoutLoops(a) {
 
  if (a==0) return 0; 
  return (a % 10) + countNumbersWithoutLoops(Math.floor(a / 10));
}


isPowerOfTwo(-8);
console.log(isComposite(0));
countNumbers(0);
console.log(countNumbersWithoutLoops(4557));
