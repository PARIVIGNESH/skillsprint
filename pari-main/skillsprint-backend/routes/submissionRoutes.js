import express from 'express';
import {
  createSubmission,
  getStudentSubmissions,
  getChallengeSubmissions,
  updateSubmissionStatus,
  getSubmissionById,
} from '../controllers/submissionController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createSubmission);
router.get('/student/my-submissions', protect, getStudentSubmissions);
router.get('/challenge/:challengeId', protect, authorize('admin'), getChallengeSubmissions);
router.get('/:id', protect, getSubmissionById);
router.put('/:submissionId', protect, authorize('admin'), updateSubmissionStatus);

export default router;
