const authentification = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("cle_api ")) {
        return res.status(401).json({ 
            erreur: "Autorisation nécessaire pour accéder à cette route" 
        });
    }
    next();
};

export default authentification;