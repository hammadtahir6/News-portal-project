const fs = require('fs');
const content = fs.readFileSync('.next/server/chunks/611.js', 'utf8');
const match = content.match(/.{0,100}should not be imported outside of pages\/\_document.{0,100}/g);
console.log(match);
