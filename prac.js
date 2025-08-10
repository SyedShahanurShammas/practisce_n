function load(name){
   const newName=name.split(" ")
   let longestWord =newName[0]
//   for( let i=1;i<newName.length;i++){
//     if(newName[i].length>longestWord.length){
//         longestWord=newName[i];
//     }
//   }
for(let n of newName){
    if(n.length>longestWord.length){
       longestWord=n;
    }
}
 console.log(longestWord)
}
load('I am syed shahanur shammas')