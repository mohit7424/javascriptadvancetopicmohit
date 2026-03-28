function getdata(dataid){
  return new Promise((resolve,reject)=>{
    setTimeout(() => {
      console.log("data is fetched",dataid);
      resolve("success");
    }, 2000)
    });
}
async function fetchdata(){
  console.log("fetching data1.....");
  await getdata(1);
    console.log("fetching data2.....");
  await getdata(2);
    console.log("fetching data3.....");
  await getdata(3);
    console.log("fetching data4.....");
    await getdata(4);
}
(async function(){
  console.log("fetching data1.....");
  await getdata(1);
    console.log("fetching data2.....");
  await getdata(2);
    console.log("fetching data3.....");
  await getdata(3);
    console.log("fetching data4.....");
    await getdata(4);
}
)();
