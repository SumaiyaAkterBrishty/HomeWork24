//Array Destructuring

let numbers = [10, 20, 30];

let [a, b, c] = numbers;

console.log(a);
console.log(b);
console.log(c);

//Object Destructuring

let person = {
    name: "Sumaiya",
    age: 21,
    city: "Dhaka"
};

let { name, age, city } = person;

console.log(name);
console.log(age);
console.log(city);

//Array-te Spread Operator

let number = [10, 20, 30,45];

console.log(...number);

// 2 ta Array with Spread Operator

let numbers1 = [10, 20, 30];
let numbers2 = [40, 50, 60];

console.log(...numbers1,...numbers2);

// addition, for loop in Array 

let num = [10,30,40,50,60];

let sum = 0;

for (let i = 0;i < num.length;i++){

   sum = sum + num[i];

}

console.log(sum);


//Substraction 

let numBer =[32,43,65,78,98];

let sub = 0 ;

for ( let t = 0; t < numBer.length;t++){

    sub =  numBer[t] - sub ;

}

console.log(sub);

// multiplication

let nuM = [32, 43, 65, 78, 98];

let mul = 1;

for (let j = 0; j < nuM.length; j++) {

    mul = nuM[j] * mul;

    console.log(mul);
}
//reduce()

    //addition
let Number = [5,15,25,35,45];

let add = Number.reduce((acc,cur)=>{

   return acc+cur;

},0)

let result = add;

console.log(result);


  //Multiplication

let NuM = [32, 43, 65, 78, 98];

let Mul = 1;

for (let j = 0; j < nuM.length; j++) {

    Mul = NuM[j] * Mul;

    console.log(NuM[j] + " * previous result = " + Mul);
}

  //Modulus


let NUM = [32, 43, 65, 78, 98];

for (let k = 0; k < nuM.length; k++) {

    console.log(NUM[k] + " % 2 = " + (NUM[k] % 2));

}

// reduce() Method

let Numbers =[10,20,40,60,80];

function allSum(...Numbers){

    return Numbers.reduce((acc,cur)=>{
        return acc + cur ;
    },0)

}

let data = allSum(...Numbers)
console.log(data);

//filter() Method

let names = ["Inaya", "Sumaiya", "Tahiya", "Shifa", "Adiba","Amatur"];

let res = names.filter(name => name.length > 5);

console.log(res);



let arr =[100,200,400,600,800];

console.log(arr.filter((i)=>{
    
  return i >= 300;

}))


//find ()--> Array & Object a kaj kore


let ar =[150,230,450,670];

console.log(ar.find((item)=>{

   return item == 670;

}))

//or

let l = ar.find((item)=>{
    return item == 230;
})

console.log(l);
console.log(ar);


//Interval()


let count = 0;

setInterval(() => {

   count+=1;

   if (count <=6){
  
      console.log("Hello ,Sumaiya",count);

   }


}, 2000);


//TimeOut()

setTimeout(() => {
     

    console.log(100);


}, 1000);