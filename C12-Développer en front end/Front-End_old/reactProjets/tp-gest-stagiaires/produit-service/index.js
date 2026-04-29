const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;
const mongoose = require("mongoose");
const Produit = require("./Produit");


app.use(express.json());

// mongoose.set('strictQuery', true);
// mongoose.connect("mongodb://localhost:27017/produit-service",
//     {
//         useNewUrlParser: true,
//         useUnifiedTopology: true,
//     },
//     () => {
//         console.log(`Produit-service DB Connected`);
//     }
// );

mongoose.set('strictQuery', true);
mongoose.connect('mongodb://localhost:27017/produit-service',
    {
        useNewUrlParser: true,
        useUnifiedTopology: true
    },
    () => {
        console.log(`Produit-service DB Connected`);
    }
);
// db = mongoose.connection; 
// db.on('error', console.error.bind(console, 'connection error:')); 
// db.once('open', function () { 
//     console.log("connecté à Mongoose") 
// });

app.post("/produit/ajouter", (req, res, next) => {
    const { nom, description, prix } = req.body;
    const newProduit = new Produit({
        nom, description, prix
    });
    console.log("envoi");
    newProduit.save()
        .then(produit => res.status(201).json(produit))
        .catch(error => res.status(400).json({ error }));

});

const premProduit = new Produit({
    nom: "test nom", description : "une description", prix :"3600"
})

const secondProduit = new Produit({
    nom: "test nom2", description : "une description2", prix :"450"
})
console.log(premProduit, secondProduit)
 premProduit.save();
 secondProduit.save();


//const Student = require('./student.js')// Créer un étudiant
// const createProduit = async produitData => {
//     const produit = await Produit.create({
//         nom, description, prix
//     })
//     return produit
//  }
// // // Récupérer un étudiant
// const findProduit = async nom => {
//     const produit = await Produit.findOne({nom})
//     console.log(produit)
//     return produit
// }
// // // Récupérer tous les étudiants
// const findProduits = async nom => {
//     const produit = await Produit.find({})
//     return produit
// }




// app.get("/produit/acheter", isAuthenticated, (req, res, next) => {

//     const { ids } = req.body;
//     Produit.find({ _id: { $in: ids } })
//         .then(produits => res.status(201).json(produits))
//         .catch(error => res.status(400).json({ error }));
// });
app.listen(PORT, () => {
    console.log(`Product-Service at ${PORT}`);
})

