// class ToyotaCar{
//     constructor(brand){
//         console.log("creating new car");
//         this.brandName = brand
//     }
//     // setbrand(brand){
//     //     this.brandName = brand
//     // }
// }
// let fortuner= new ToyotaCar("fortuner");



// function getData(dataId, getNextData){
//     setTimeout(()=> {
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }

// //getData(1,getData(2));  this is wrong

// //callBack hell
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3,()=>{
//             getData(4);
//         });
//     });
// });


//Promises
// let promise = new Promise((resolve, reject)=>{
//     console.log("I am Amarendra Bahubali and I am giving promise");
//     resolve(" vijayam manadhe");
//     reject("Otami needhe");
// })

// function getData2(Id, getNextData2){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data", Id);
//             resolve("success");
//             if(getNextData2){
//                 getNextData2();
//             }
//         },7000);
//     });
// }

// const getPromise= () =>{
//     return new Promise((res, rej)=>{
//         console.log("i am a promise");
//         res("success");
//         rej("error");
//     })
// }

// let promise= getPromise();
// //execute only when promise is fulfilled
// promise.then((res)=>{
//     console.log("promise fulfilled", res);
// })
// //executes only when promise is rejected
// promise.catch((err)=> {
//     console.log("rejected", err);
// })

//Promise Chaining
// function asyncFunc1(){
//     return new Promise((resolve , reject)=> {
//         setTimeout(()=> {
//             console.log("data1");
//             resolve("success");
//         }, 4000);
//     })
// }
// function asyncFunc2(){
//     return new Promise((resolve , reject)=> {
//         setTimeout(()=> {
//             console.log("data2");
//             resolve("success");
//         }, 4000);
//     })
// }
// console.log("fetching data1....");
// asyncFunc1().then((res)=>{
//     console.log("fetching data2...");
//     asyncFunc2().then((res)=>{})
// })

// function getData(dataId){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=> {
//             console.log("data", dataId);
//         },2000);
//     })
// }
// console.log("getting data1....");
// getData(1)
//     .then((res)=>{
//         console.log("getting data2....");
//         return getData(2);
//     })
//     .then((res)=>{
//         console.log("getting data3....");
//         return getData(3);
//     })
//     .then((res)=>{
//         console.log(res);
//     });

//async function
// async function hello() {
//     console.log("hello");
// }

//Async-await
//await must use only in async function
function getData(dataId){
    return new Promise((resolve, reject)=>{
        setTimeout(()=> {
            console.log("data", dataId);
            resolve("success");
        },2000);
    });
}

async function getAllData() {
    console.log("getting data 1");
    await getData(1);
    console.log("getting data 2");
    await getData(2);
    console.log("getting data 3");
    await getData(3);
    console.log("getting data 4");
    await getData(4);
}

//to avoid unnecessarily creating and calling a function 
(async function(){
    console.log("getting data 1");
    await getData(1);
    console.log("getting data 2");
    await getData(2);
    console.log("getting data 3");
    await getData(3);
    console.log("getting data 4");
    await getData(4);
})();
