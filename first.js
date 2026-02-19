// console.log(num)
// var num=5

// if(true)
// {
//     let a=10
//     var b=20
//     const c=30
//     console.log("inside block:",a);
//     console.log("inside block:",b);
//     console.log("inside block:",c);
// }
// console.log("outside block",a);
// console.log("outside block",b);
// console.log("outside block",c);

let mark=[10,10,10,10]
let sum=0;
let avg=0;
for(let i=0;i<mark.length;i++)
{
   
    sum=sum+mark[i]
    avg=sum/4;

}
console.log(avg);