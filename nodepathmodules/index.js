const path =require('path');
const fs = require('fs');
console.log("filename",path.basename(__filename));
console.log(path.dirname(__filename));
console.log(path.extname(__filename));

const datafolder = path.join(path.dirname(__filename),"data");

if(!fs.existsSync(datafolder)){
    fs.mkdirSync(datafolder);
}

const filepath = path.join(datafolder,"app.txt");
fs.writeFileSync(filepath,"Hello World");
 
const content = fs.readFileSync(filepath,"utf-8");
 console.log( content);
 fs.appendFileSync(filepath,"\nI am learning Node.js");
  const newcontent = fs.readFileSync(filepath,"utf-8");
    console.log( "newcontent:",newcontent);