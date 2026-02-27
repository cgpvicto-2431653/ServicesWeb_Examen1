import 'dotenv/config';
import express from 'express';
import citationsRouter from './src/routes/citations.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/', citationsRouter); 

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});