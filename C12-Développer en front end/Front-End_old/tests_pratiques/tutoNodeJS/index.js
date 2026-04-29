const express = require('express')
const app = express()

app.use(express.json())
const equipes = require('./equipes.json')

app.listen(82,()=>{
    console.log('API REST VIA EXPRESS JS');
});

app.get('/equipes',(req,res)=>{
   // res.send('Liste des equipes')
    res.status(200).json(equipes)
})

app.get('/equipes/:code',(req,res)=>{
    const code = req.params.code
    const equipe = equipes.find(equipe=>equipe.code===code)
     res.status(200).json(equipe)
 })

 app.post('/equipes',(req,res)=>{
    equipes.push(req.body)
     res.status(200).json(equipes)
 })

 app.put('/equipes/:code',(req,res)=>{
    const code = req.params.code
    let equipe = equipes.find(equipe=>equipe.code===code)
    equipe.name = req.params.name
    equipe.country = req.params.country

     res.status(200).json(equipe)
 })