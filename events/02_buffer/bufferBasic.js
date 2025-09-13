const {Buffer} = require("buffer")


// const buf = Buffer.alloc(4)
// console.log(buf[2])

// const buf = Buffer.from('Hello Tanbir')
// console.log(buf)
// console.log(buf.toString())



// const bufTwo = Buffer.allocUnsafe(10)
// console.log(bufTwo)

// const buf = Buffer.alloc(10)
// buf.write("Hello")
// console.log(buf.toString())

// const buf = Buffer.from("Hello World")
// console.log(buf.toString())
// console.log(buf.toString('utf-8', 0, 5))


// const buf = Buffer.from("Chai")
// console.log(buf);
// buf[0] = 0x4A
// console.log(buf)
// console.log(buf.toString());


const buf1= Buffer.from("Hello")
const buf2 = Buffer.from(" World")

const merged = Buffer.concat([buf1, buf2])
console.log(merged.toString());
console.log(merged.length);