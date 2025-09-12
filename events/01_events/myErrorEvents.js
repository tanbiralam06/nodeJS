const EventEmitter = require("events");

const eventEmitter = new EventEmitter();


eventEmitter.on('error', (err) => {
    console.log(`Error occurred: ${err.message}`);
});

// Emit an error event
eventEmitter.emit('error', new Error('Something went wrong!'));