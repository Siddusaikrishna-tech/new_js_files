//2nd module path
const path = require('path')

console.log(path.sep)

const filePath = path.join('content','test.txt')
console.log(filePath)

const base = path.basename(filePath)
console.log(base)

const exactPath= path.resolve(__dirname, '2ndContent','text.txt')
console.log(exactPath)