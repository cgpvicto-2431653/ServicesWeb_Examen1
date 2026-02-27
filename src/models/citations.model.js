import pool from '../config/db.js';

const getAleatoire = async (auteur = null) => {
    let sql = "SELECT * FROM citations";
    let params = [];

    if (auteur) {
        sql += " WHERE auteur = ?";
        params.push(auteur);
    }

    sql += " ORDER BY RAND() LIMIT 1";

    try {
        const [rows] = await pool.query(sql, params);
        return rows[0];
    } catch (err) {
        console.error(`Erreur SQL: ${err.code} - ${err.sqlMessage}`);
        throw err;
    }
};

const update = async (id, texte, auteur) => {
    const sql = "UPDATE citations SET texte = ?, auteur = ? WHERE id = ?";
    const [resultat] = await pool.query(sql, [texte, auteur, id]);
    return resultat.affectedRows > 0;
};

export default { getAleatoire, update };