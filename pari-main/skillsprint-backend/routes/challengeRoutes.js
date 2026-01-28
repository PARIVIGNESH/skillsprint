import express from 'express';
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from '../controllers/challengeController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllChallenges);
router.get('/:id', getChallengeById);
router.post('/', protect, authorize('admin'), createChallenge);
router.put('/:id', protect, authorize('admin'), updateChallenge);
router.delete('/:id', protect, authorize('admin'), deleteChallenge);

export default router;
