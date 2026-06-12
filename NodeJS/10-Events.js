//The events module (EventEmitter): This is the foundational tool.
//  It is a generic blueprint for handling any custom event in Node.js. 
// It doesn't know anything about the internet, web browsers, or ports.
//  It just knows: "When X happens, trigger Y function."

//The http module: This is a specialized, high-level tool built specifically
// for web networking. However, the http.Server class inherits from EventEmitter.

const EventEmitter= require('events');

const customEmitter = new EventEmitter();
//on - listen for an event
//emit - emit an event

customEmitter.on('response', (name, id)=>{
    console.log(`data recieved user ${name} with id: ${id}`)
})
customEmitter.emit('response', 'john', 34)
