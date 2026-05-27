const {readFile,writeFile}= require('fs')

//Without utf8: If you read a file without specifying an encoding,
//  Node.js gives you a Buffer. If you try to print that, 
// you will see something like <Buffer 21 48 65 6c 6f>

readFile('./content/first.txt','utf8', (err,result)=> {
    if(err){
        console.log(err)
        return
    }
    console.log(result)
})

// const first = readFile('./first.txt'); // This won't work!
// const second = readFile('./second.txt');
// writeFile(first + second);
//we should not write like this bcz this is async 
//this means code would try to write the file before the
// first two files were even finished reading, leading to errors

//so we need to nest the code so it will execute one after another
readFile('./content/first.txt','utf8', (err,result)=> {
    if(err){
        console.log(err)
        return
    }
    const first=result
    readFile('./content/second.txt', 'utf8', (err,result)=>{
        if(err){
            console.log(err)
            return
        }
        const second= result
        writeFile( 
            './content/result.txt',
            `here is the result: ${first}, ${second}`,
            (err,result) => {
                if(err){
                    console.log(err)
                    return
                }
                console.log(result)
            }
        )
    })
})
//but above code leads to callback hell
