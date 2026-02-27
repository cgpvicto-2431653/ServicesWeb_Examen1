import express from 'express';
import { getRandomCitation, updateCitation } from '../controllers/citations.controller.js';
import authentification from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/aleatoire', getRandomCitation);

router.put('/:id', authentification, updateCitation);

export default router;