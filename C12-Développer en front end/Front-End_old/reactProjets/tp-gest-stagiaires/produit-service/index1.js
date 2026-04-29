const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

const MongoClient = require('mongodb').MongoClient;
const url = 'mongodb://localhost:27017';
const dbName = 'monProjetMongo';
MongoClient.connect(url, function (err, client) {
    console.log("Connecté à MongoDB");
    const db = client.db(dbName);
    client.close();
}

);


app.listen(PORT, ()=>{
    console.log(`Product-Service at ${PORT}`);
})