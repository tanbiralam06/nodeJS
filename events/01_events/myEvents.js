const EventEmitter = require("events");

const eventEmitter = new EventEmitter()


eventEmitter.on('greet', () => {
    console.log("hello welcome to events in node js")
})


//Emit the Event

eventEmitter.emit("greet")


const myListener = () => {
    console.log(`hello, I am a listener`)
}

eventEmitter.on('test', myListener)
eventEmitter.emit('test')

//Remove the listener   
eventEmitter.removeListener('test', myListener)