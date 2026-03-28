// All original tutorial code preserved + Superclass Program added

// const { useCallback } = require("react");

// age = 69;
// fullname = "mohit kumawat";
// price = 1000.500;
// isfollow = true;
// notfollow = false;
// follow = null;
//  follower = undefined;
// console.log(age);
// console.log(typeof age);
// console.log(fullname);
// console.log(price);
// console.log(isfollow);
// console.log(notfollow);
// console.log(follow);
// console.log(follower);
// let a = 10;
// let b = 20;
// console.log("the value of a + b is", a+b);
// console.log("the value of a-b is",a-b);
// console.log("the value of a*b is",a*b);
// console.log("the value of a/b is",a/b);
// console.log("the value of a%b is",a%b);

// console.log("the value of ++a is",a++);
// console.log("the value of a is", a);
//  c=a == b;
//  c = b !== a;
// console.log(c);
// logical operators
// let x = 10;
// let y = 5;
// cond1 = x>y;
// cond2 = y===10;
// console.log("cond1 && cnd2 is", cond1 && cond2);
// console.log("cond1 || cond2 is", cond1 || cond2);
// console.log("cond1 is not equal to cond2 is",!10<5);

// conditional statements
// if- condition example
// let age = 18;
// if(age>=18){
//
//     console.log("you can vote");
//
// }
// if(age<18){
//
//     console.log("you can not vote");
// }
// // if dark and light mode condition example
// let mode = "light";
// if(mode == "dark"){
//
//     console.log("dark mode is enabled");
// }
// if(mode== "light"){
//
//     console.log("lght mode is enabled");
// }
//  let num = 25;
//  if(num% 2 == 0){
//
//     console.log("the number is even");
//  }
//  else{
//
//     console.log("the number is odd");
//  }
// let mode = "dark";
//  let color;
//  if(mode== "dark"){
//
//     color = "black";
//
//  }else if(mode=="blue"){
//
//     color = "blue";
//  }else if(mode=="light"){
//
//     color = "white";
//  }else{
//
//     color= WebGLQuery;
//  }
//  console.log("the color is", color);

//  let num = prompt("enter a number");
//  if (num%5 == 0){
//
//     document.write("the number is divisible by 5"); 
//
//  }else{
//
//     document.write("the number is not divisible by 5");
//  }
//  let score  = prompt("enter your score");
// let score = 22;
//  if(score>=80 && score<=100){
//
//      document.  write("<h1> your grade is A+</h1>");
//
//  }

//  else if(score>=70 && score<=89)
//  {
//
// document.write("your grade is B+");
//  }
// else if(score>=60 && score<=69)
// {
//
//     document.write("your grade is C+");
// }
// else if(score>=50 && score<59)
// {
//
//     document.write("your grade is D+");
// }
// else if(score<50)
// {
//
//     document.write("your grade is F");
//
// }
// loopig statements
// for(let i=1; i<10; i++){
//
//     console.log("mohit kumawat");
// }
// let i = 0;
// while(i<10){
//
//     console.log("hello world");
//     i++;
// }
// let str = "lorem ipsum dolor sit amet consectetur adipisicing elit.";

// let sum = 0;
// for(let i  of  str){
//
//     sum = sum+1; 
//  console.log( "i = ",i,sum );
// }
// console.log("lorem length is",sum);

// for loop in 
// let students = {
//
//     name : "mohit kumawat",
//
//     age : 22,
//
//     course : " btech ai ml",
//
//     collage : "modern institute of technology and research",
//
//     address : "alwar rajasthan",
//
//     pin_code :301001,
//
//     father_name : "manohar lal kumawat",
//
//     mother_name : "sarla devi",
//
//     mob_no :7424908833,
//
// }
//
// for(let i in students){
//
//     console.log(i,":", students[i]);
//
// }
//
// for(let i = 0;i<=100;i++){
//
//   禁止

// let gameNum = "100";
// let userNum = prompt("entet a number between 1 to 150");
// while(userNum!=gameNum){
//
//     userNum = prompt("wrong number please try again");
// }
// document.write("<h1>congratulations! you guessed the correct number.</h1>");
// let obj ={
//
//     name: "mohit kumawat",
//
//     age: 22,
//
// }
//
// let ouptput = `<h1>my name is ${obj.name} and my age is ${obj.age}
//
// </h1>`;
//
// document.writeln(ouptput);
//
//  let str1 = prompt("enter your name");
//
//  document.write("<h1>your name is:</h1>",str1);
//
//  let username1 =`<h1>@${str1}${str1.length}</h1>`;
//
//     document.write("<h1>your user name is</h1>",username1);

// console.log(arr1);
// console.log(typeof(arr1));
// console.log(arr1[4]=55);
// console.log(arr1);
// let heroes = ["ironman","saktiman","hulk","thor","spiderman","antman"]
// for(let hero of heroes){
//
//     console.log(hero);
//
// }
// program of average marks of students
// let arr1 = [98,97,96,95,94,91,92,95,93];
// let sum=0;
// for(let val of arr1){
//
//     sum +=val;
//
// }
//
// const avg = sum/arr1.length;
//
// console.log(`the avg value of marks is ${avg}`);
//
//  discount price array
// let val=0;
// for(let i of prices){
//
//   let offers=i/100;
//
//    prices[val] = prices[val]-offers;
//
//     console.log(`the after discount price is ${prices[val]}`);
//
//   val++;
//
// }
//
// let prices = [250,645,300,900,50]
//
// for(let i = 0;i<prices.length;i++){
//
//     let offer = prices[i] / 10;
//
//     prices[i] -= offer;
//
// }
//
// console.log(prices);
//
// let fooditems = ["pototo","tomato","burger","panner"]
//
// fooditems.push("chips");
//
// console.log(fooditems);
//
// let deleteditems = fooditems.pop();
//
// console.log(deleteditems);
//
// let marvelhero = ["thor","spiderman","ironman"]
//
// let dchero = ["spiderman","batman"]
//
// let indianheros = ["shaktiman","krish"]
//
// let hero = marvelhero.concat(dchero,indianheros);
//
// console.log(hero);

// slice and splice array in java script
// let heros = ["thor", "batman","Antman","spiderman","shaktiman"]
//
// console.log(heros.slice(1,3));

// let num = [1,2,5,4,3,10,4,56,6,7,4]
//
// let val = num.splice(3,1,101);
//
// console.log(val);
//
// let company = ["amazon","uber","google","netflex","meta","microsoft"]
//
// let val = company.shift();
//
// console.log(val);
//
// let val = company.splice(1,1,"ola")
//
// console.log(company);
//
// console.log(company.push("i"))

// function myfunction(x,y){
//
//     sum = x+y;
//
//     console.log(sum);
//
// }
//
// myfunction(5,5);

// const multi = (x,y)=>{
//
//     return x*y
//
// }
//
//  console.log(multi(5,2));
//
// function countvowels(str){
//
//     count = 0;
//
//     for(const val of str){
//
//         if(
//
//         val === "a"||
//
//         val === "e"||
//
//         val === "i"||
//
//         val === "o"||
//
//         val === "u"
//
//         ){
//
//             count ++;
//
//         }
//
//     }
//
//   禁止

//  const vowels = (str)=>{
//
//     count = 0;
//
//     for(const val of str){
//
//         if(val==="a"||val==="e"||val==="i"||val==="o"||val==="u"){
//
//             count ++;
//
//         }
//
//         
//
//     }
//
//     console.log(count);
//
//  }
//
// vowels("mohit");
//
// arr = ["alwar","jaipur","delhi","ajmer","udaipur"];
//
// arr.forEach((val, idx, arr) => {
//
//     console.log(val.toUpperCase(), idx, arr);
//
// });
//
//  arr = [1,2,3,4,5,6,7,8,9,10];
//
// arr.forEach(element => {
//
//    let cude =  element*element;
//
//     console.log(cude);
//
// });
//
// arr = [1,2,3,4,5,6,7,8,9,10];
//
// arr.map(val=>{
//
//     console.log(val*val,arr);
//
// });
//
// console.log(arr);
//
// arr = [1,2,3,4,5,6,7,8,9,10];
//
// let even = arr.filter(val=>{
//
//     return val%2===0;
//
// });
//
// console.log(even);
//
// arr = [0,1,2,3,4,5,6,7,8,900,10];
//
// let sum = arr.reduce((reverse , curr)=>{
//
//     return reverse<curr ? reverse : curr;
//
// });
//
// console.log(sum);
//
//         practice question of array method
//
// let n = prompt("ente a number");
//
// arr = [0];
//
// for(let i=1; i<= n; i++){
//
// arr[i-1]=i;
//
// }
//
// let topper = arr.filter(val=>{
//
//     return val>=90;
//
// })
//
// document.write(topper);
//
// let sum = arr.reduce((previ,curr)=>{
//
//     return previ+curr;
//
// });
//
// console.log(sum);

//  let textchange = document.querySelector("h1"); 
//
//  console.log(textchange);
//
//  textchange.innerText = "welcome to java script my name is mohit kumawat";
//
//  let textchange1 = document.querySelector("h2");
//
//  textchange1.innerHTML = "<i>what are you doing i learn java script<i>";
//
// let heading = document.querySelector("h2");
//
// heading.append(" form apna collage students");
//
// boxes[0].innerText = "box1 is changed1";
//
// boxes[0].style = "background-color:violet;";
//
// boxes[1].innerText = "box1 is changed2";
//
// boxes[1].style = "background-color:yellow;";
//
// boxes[2].innerText = "box1 is changed3";
//
// boxes[2].style = "background-color:pink;";
//
// let boxes = document.querySelectorAll(".box");
//
// let idx = 0;
//
// let color = ["violet","yellow","pink","cyan",
//
//     "orange","green","blue","red","grey","black",
//
//     "brown","purple","magenta","lime","maroon",
//
//     "navy","olive","teal","aqua","silver"];
//
// for(box of boxes){
//
//     box.innerText = `box is changed${idx +1}`;
//
//     box.style = `background-color:${color[idx -1]}`;
//
//     idx ++;
//
// }

// Double-click event handler
// let btn1 = document.querySelector("#btn1");
//
// btn1.ondblclick = () => {
//
// console.log("butten is clicked");
//
// }
//
// btn1.addEventListener("click",(evt)=>{
//
//     console.log("butten is clicked");
//
// });
//
// btn1.addEventListener("click",()=>{
//
//     console.log("butten is clicked2");
//
// });
//
// const handler3 = ()=>{
//
//     console.log("butten is clicked3");
//
// };
//
// btn1.addEventListener("click",handler3);
//
// btn1.addEventListener("click",()=>{
//
//     console.log("butten is clicked4");
//
// });
//
// btn1.removeEventListener("click",handler3);
//
// let btn2 = document.querySelector("#btn2");
//
// let currmode = "light";
//
// btn2.addEventListener("click",()=>{
//
//    if(currmode == "light"){
//
//     currmode = "dark";
//
//     console.log(currmode);
//
//     document.querySelector("body").style.backgroundColor = "black";
//
//    }
//
//    else if(currmode == "dark"){
//
//     currmode = "aqua";
//
//        document.querySelector("body").style.backgroundColor = "white";
//
//        console.log(currmode);
//
//    }
//
//    else if(currmode == "aqua"){
//
//     currmode = "red";
//
//     document.querySelector("body").style.backgroundColor = "aqua";
//
//     console.log(currmode);
//
//    }
//
//       else if(currmode == "red"){
//
//     currmode = "yellow";
//
//     document.querySelector("body").style.backgroundColor = "red";
//
//     console.log(currmode);
//
//    }
//
//    else if(currmode == "yellow"){
//
//     currmode = "blue";
//
//     document.querySelector("body").style.backgroundColor = "yellow";
//
//     console.log(currmode);
//
//    }
//
//    else if(currmode == "blue"){
//
//     currmode = "green";
//
//     document.querySelector("body").style.backgroundColor = "blue";
//
//     console.log(currmode);
//
//    }
//
//    else if(currmode == "green"){
//
//     currmode = "light";
//
//     document.querySelector("body").style.backgroundColor = "green";
//
//     console.log(currmode);
//
//    }
//
// });
//
// const employees = {
//
//    caltex (){
//
//       console.log("the salary of employee is redaction by 10%");
//
//    },
//
// };

// const mohit ={
//
//       salary : 100000,
//
// }
//
// mohit.__proto__ = employees;
//
// class toyoyta{
//
//    constructor(model, year,millage){
//
//       this.model=model;
//
//       this.year=year;
//
//       this.millage=millage;
//
//    }
//
//    start(){
//
//       console.log("the car is starting");
//
//    }
//
//    stop(){
//
//       console.log("the car is stoping");
//
//    }
//
// }
//
// let car1 = new toyoyta("innova",2020,50000);
//
// console.log(car1);
//
// car1.start();
//
// car1.stop();
//
// let car2 = new toyoyta("fortuner",2021,30000);
//
// console.log(car2);
//
// car2.start();
//
// car2.stop();
//
//inheritance in class
//
// class parent{
//
//    constructor(){
//
//       this.species = "homo sapiens";
//
//    }
//
//    eat(){
//
//       console.log("i am eating");
//
//    }
//
//    sleep(){
//
//       console.log("i am sleeping");
//
//    }
//
//    work(){
//
//       console.log("i am work anything");
//
//    }
//
// }
//
// class engineer extends parent{
//
//  code(){
//
//    console.log("i am slove the problem");
//
//  }
//
// }
//
// class doctor extends parent{
//
//  work(){
//
//    console.log("i am treating the patient");
//
//  }
//
// }
//
// let engg1 = new doctor();
//
// console.log(engg1);
//
// let a = 10;
//
// let b = 20;
//
// console.log("a+b=", a+b);
//
// console.log("a+b=", a+b);
//
// console.log("a+b=", a+b);
//
// try{
//
//    console.log("a+b=", a+c);
//
// }
//
// catch(err){
//
// console.log(err);
//
// }
//
// console.log("a+b=", a+b);
//
// console.log("a+b=", a+b);
//
// console.log("a+b=", a+b);
//
// console.log("a+b=", a+b);
//
// console.log("a+b=", a+b);

// ================= SUPER CLASS PROGRAM =================
// console.log("Super Class Program:");

// class Shape {  // Superclass
//   constructor(name) {
//     this.name = name;
//   }
//   area() {
//     console.log(`Area of ${this.name} not defined.`);
//   }
// }

// class Rectangle extends Shape {
//   constructor(name, width, height) {
//     super(name);
//     this.width = width;
//     this.height = height;
//   }
//   area() {
//     return this.width * this.height;
//   }
// }

// class Circle extends Shape {
//   constructor(name, radius) {
//     super(name);
//     this.radius = radius;
//   }
//   area() {
//     return Math.PI * this.radius * this.radius;
//   }
// }

// let rect = new Rectangle("Rectangle", 5, 10);
// let circle = new Circle("Circle", 7);

// console.log(rect.area());
// console.log(circle.area());
// console.log("one program ");
// console.log("two program ");
// console.log("three program ");
// console.log("four program ");
// setTimeout(() => {
//   console.log("five program ");
// }, 5000);
// console.log("six program ");
// console.log("seven program ");
// console.log("eight program ");
// console.log("nine program ");
// console.log("ten program ");
// function sum(a,b) {
//   console.log("the sum of a and b is", a+b);
// }
// function calculator(a,b,sumcallback){
//   sumcallback(a,b);
// }
// calculator(5,10,sum);
// const hello1=()=>{
//   console.log("hello world1");
// }
// const hello2=()=>{
//   console.log("hello world2");
// }
// const hello3=()=>{
//   console.log("hello world3");
// }
// setTimeout(hello1,3000);
// setTimeout(hello2,2000);
// setTimeout(hello3,4000);
// function getdata(dataid,getnextdata){
//   setTimeout(() => {
//     console.log("data is fetched",dataid);
//     if(getnextdata){
//       getnextdata();
//     }
//   }, 2000);
// }
// getdata(1,()=>{
// console.log("next data is fetched...");
// getdata(2,()=>{
// console.log("next data is fetched...");
// getdata(3,()=>{
// console.log("next data is fetched...");
// });
// });
// });
