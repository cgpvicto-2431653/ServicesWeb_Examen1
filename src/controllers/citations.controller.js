import citationsModel from '../models/citations.model.js';

export const getRandomCitation = async (req, res) => {
    const auteur = req.query.auteur;

    try {
        const citation = await citationsModel.getAleatoire(auteur);

        if (!citation) {
            return res.status(404).json({ 
                erreur: `Aucune citation trouvée pour l'auteur ${auteur}` 
            });
        }

        res.status(200).json(citation);
    } catch (err) {
        console.error(`Erreur SQL: ${err.code} - ${err.message}`);
        res.status(500).json({ 
            erreur: "Une erreur est survenue lors de la récupération de la citation" 
        });
    }
};

export const updateCitation = async (req, res) => {
    const { id } = req.params;
    const { texte, auteur } = req.body;

    if (!texte || !auteur) {
        return res.status(400).json({ 
            erreur: "Les paramètres texte et auteur sont requis" 
        });
    }

    try {
        const success = await citationsModel.update(id, texte, auteur);

        if (!success) {
            return res.status(404).json({ 
                erreur: `La citation avec l'id ${id} n'existe pas` 
            });
        }

        res.status(200).json({ id, texte, auteur });
    } catch (err) {
        console.error(`Erreur SQL: ${err.code} - ${err.message}`);
        res.status(500).json({ 
            erreur: "Une erreur est survenue lors de la modification de la citation" 
        });
    }
};