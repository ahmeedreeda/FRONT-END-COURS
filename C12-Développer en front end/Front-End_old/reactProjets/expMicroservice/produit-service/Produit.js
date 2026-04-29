const mongoose = require("mongoose");

const ProduitSchema = mongoose.Schema({
    nom:String,
    desciption: String,
    prix: Number,
    created_at:{
        type:Date,
        default: Date.now(),
    },
});

module.exports = Produit = mongoose.model("produit", ProduitSchema);