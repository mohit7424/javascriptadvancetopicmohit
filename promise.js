let promise = new Promise((resolve,reject)=>{
  console.log("promise is created");
  resolve("success");
})
function getdata(dataid,getnextdata){
  return new Promise((reslove,reject)=>{
  setTimeout
  console.log("data is fetched",dataid);
  // reslove("success");
  reject("error");
  if(getnextdata){
    getnextdata();
  }
  },10000);
}

const getpromise = () =>{
  return new Promise((reslove,reject) => {
    console.log(" i am a promise");
    reject("error");
  });
}
let Promise = getpromise();
promise.then((res) =>{
console.log("promise fullfilled",res);
});
promise.catch((err)=>{
  console.log("promise rejected",err);
})
function asyncfunct1(){
  return new Promise((resolve, reject) => {
    setTimeout(() =>{
      console.log("my name is mohit kumawat my branch is ai ml and i am 22 year old students");
      resolve("success");
    },4000);
  });
}
function asyncfunct2(){
  return new Promise((resolve, reject) => {
    setTimeout(() =>{
      console.log("my name is aditya cauhan my branch is ai ml and i am 22 year old students");
      resolve("success");
    },6000);
  });
}
console.log("fatching data1.....");
asyncfunct1().then((res) =>{
  console.log("facting data2.....");
asyncfunct2().then((res)=>{
    console.log("all data is fetched");
  })
})
