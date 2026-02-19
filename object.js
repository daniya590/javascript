//syntax :-  key:value
// stud={'name':'rahul','mark':67,'department':'cse'}
// console.log(stud);
// console.log(stud['name']);
// stud['mark']=72
// console.log("uodated",stud)
// stud['grade']="b"
// console.log("after new added key",stud)
// delete stud['grade']
// console.log("after deletion",stud)
// for(let key in stud){
//     document.writeln(key,":",stud[key],"<br>")
// }

test={'a':1,'b':2,'c':3}
output={}
for(let key in test){
    
    output[test[key]]=key
}
console.log("result",output)

