const express = require("express");
const path =require('path');

const app = express();
app.use(express.json());



app.get('/',(req,res)=>{
   res.send('hello world');
   //res.sendFile(path.join(__dirname + '/index.html'));
console.log(__dirname);

})

app.post('/user', (req,res)=>{
    console.log(req.body);
    res.end();
})




app.listen(3000,()=>{console.log("server started on port 3000")});
