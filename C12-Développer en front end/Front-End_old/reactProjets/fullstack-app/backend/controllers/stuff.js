
//AJouter un produit
exports.createProduit = (req, res, next) => {
    delete req.body._id;
    const produit = new Produit({
        nom: req.body.nom,
        description: req.body.description,
        prix: req.body.prix,
        created_at: req.body.created_at
    });
    produit.save()
        .then(() => res.status(201).json({ "message": "produit ajouté" }))
        .catch(error => res.status(400).json({ error }));
};

//rechercher un produit
exports.getOneProduit = (req, res, next) => {
    Produit.findOne({ _id: req.params.id })
        .then(produit => res.status(200).json(produit))
        .catch(error => res.status(404).json({ error }));
}

//Modifier produit
exports.modifierProduit = (req, res, next) => {
    const { id, nom, description, prix } = req.body;

    Produit.updateOne({ _id: req.params.id },
        { ...req.body, _id: req.params.id })
        .then(
            () => res.status(200).json({ "message": "produit modifié" })
        )
        .catch((error) => res.status(400).json({ error })

        );
}

//supprimer produit
exports.deleteProduit = (req, res, next) => {
    Produit.deleteOne({ _id: req.params.id })
        .then(() => res.status(200).json({ message: 'Produit supprimé !' }))
        .catch(error => res.status(400).json({ error }));
};

exports.getAllProduits = (req, res, next) => {
    Produit.find().then(
        (produits) => {
            res.status(200).json(produits);
        }
    ).catch(
        (error) => {
            res.status(400).json({
                error: error
            });
        }
    );
};
