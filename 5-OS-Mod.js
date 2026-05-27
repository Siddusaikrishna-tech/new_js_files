//1st module os
const os= require('os');
//now we have all methods in os

//info about user
const user = os.userInfo()
console.log(user);

//method returns the system uptime in seconds
const time= os.uptime();
console.log(`the uptime is ${time} seconds`)

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOS)

