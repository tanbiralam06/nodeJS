import fs from 'fs';
import path from 'path';


const content = fs.readFileSync('example.txt', 'utf-8');

console.log(content)