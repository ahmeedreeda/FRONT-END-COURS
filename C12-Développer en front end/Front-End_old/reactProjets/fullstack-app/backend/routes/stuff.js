const express = require('express');

const router = express.Router();
const Produit = require('../models/produit');

const stuffCtrl = require('../controllers/stuff');
//router.get('/', stuffCtrl.createProduit);

router.get('/', stuffCtrl.getAllProduits);
router.post('/', stuffCtrl.createProduit);
router.get('/:id', stuffCtrl.getOneProduit);
router.put('/:id', stuffCtrl.modifierProduit);
router.delete('/:id', stuffCtrl.deleteProduit);


module.exports = router;
// router.post('/', (req, res, next) => {
//     // const {nom, description, prix} = req.body;
//     delete req.body._id;
//     const produit = new Produit(req.body);
//     produit.save()
//         .then(() => res.status(201).json({ "message": "produit ajouté" }))
//         .catch(error => res.status(400).json({ error }));
// });
// //get all products
// router.get('/', (req, res, next) => {
//     Produit.find({})
//         // Produit.findById(req.params.id)
//         .then(produits => res.status(200).json(produits))
//         .catch(error => res.status(400).json({ error }));
// });

// // recup un produit
// router.get('/:id', (req, res, next) => {
//     Produit.findOne({ _id: req.params.id })
//         .then(produit => res.status(200).json(produit))
//         .catch(error => res.status(404).json({ error }));
// });

// //modifier un produit
// router.put('/:id', (req, res, next) => {
//     const { id, nom, description, prix } = req.body;

//     Produit.updateOne({ _id: req.params.id },
//         { ...req.body, _id: req.params.id })
//         .then(
//             () => res.status(200).json({ "message": "produit modifié" })
//         )
//         .catch((error) => res.status(400).json({ error })

//         );
// });
// //supprimer un produit
// router.delete('/:id', (req, res, next) => {
//     Produit.deleteOne({ _id: req.params.id })
//         .then(() => res.status(200).json({ message: 'Produit supprimé !' }))
//         .catch(error => res.status(400).json({ error }));
// });



