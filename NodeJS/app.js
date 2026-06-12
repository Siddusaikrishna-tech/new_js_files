/*
when we use sync or async functions to read some
big and larger files it will take more memory and 
also the assigned variable is not be larger or good enough 
to hold that, 
so bcz of these we use streams */

// const {writeFileSync}= require('fs')
// for(let i=0;i<1000;i++){
//     writeFileSync('./content/big.txt', `hello world${i}\n`, {flag: 'a'})
// }

/*
it does not start reading the entire file into your RAM. Instead,
it prepares to read the file in small, manageable chunks.
By default, Node.js sets the chunk size (highWaterMark) to 64 KB.
Node emits the 'data' event and passes that buffer into your callback function as the result argument.
Node immediately clears that chunk from memory and requests the next 64 KB from the OS.
 This loops continuously until the end of the file is reached.
*/

const {createReadStream} = require('fs');
const { result } = require('lodash');

const stream = createReadStream('./content/big.txt');

stream.on('data', (result)=>{
    console.log(result)
})
stream.on('error', (err)=>{
    console.log(err)
})

