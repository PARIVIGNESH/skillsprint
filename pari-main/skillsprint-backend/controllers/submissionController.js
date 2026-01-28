import Submission from '../models/Submission.js';
import Challenge from '../models/Challenge.js';

export const createSubmission = async (req, res) => {
  try {
    const { challengeId, submissionText, githubLink, code, language } = req.body;

    // Accept code or submissionText (GitHub link is optional)
    const solutionText = submissionText || code || '';

    if (!challengeId || (!solutionText && !githubLink)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide challengeId and a solution (code/description)',
      });
    }

    // Check if challenge exists
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    // Check if student already submitted
    let submission = await Submission.findOne({ challengeId, studentId: req.user.id });

    if (submission) {
      // Update existing submission
      submission.submissionText = solutionText || submission.submissionText;
      submission.githubLink = githubLink || submission.githubLink;
      submission.language = language || submission.language || 'javascript';
      submission.status = 'pending'; // Reset to pending on resubmission
      await submission.save();
    } else {
      // Create new submission
      submission = await Submission.create({
        challengeId,
        studentId: req.user.id,
        submissionText: solutionText,
        githubLink,
        language: language || 'javascript',
        status: 'pending',
      });
      // Increment submission count
      await Challenge.findByIdAndUpdate(challengeId, { $inc: { submissionCount: 1 } });
    }

    res.status(201).json({ success: true, submission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ studentId: req.user.id })
      .populate('challengeId', 'title difficultyLevel')
      .populate('studentId', 'name email')
      .populate('reviewedBy', 'name');

    res.status(200).json({ success: true, count: submissions.length, submissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getChallengeSubmissions = async (req, res) => {
  try {
    const { challengeId } = req.params;

    // Check if challenge exists
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    const submissions = await Submission.find({ challengeId })
      .populate('studentId', 'name email')
      .populate('reviewedBy', 'name');

    res.status(200).json({ success: true, count: submissions.length, submissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSubmissionStatus = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const { status, feedback } = req.body;

    if (!status || !['pending', 'reviewed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const submission = await Submission.findByIdAndUpdate(
      submissionId,
      {
        status,
        feedback: feedback || '',
        reviewedBy: status === 'reviewed' ? req.user.id : submission.reviewedBy,
        reviewedAt: status === 'reviewed' ? new Date() : submission.reviewedAt,
      },
      { new: true }
    );

    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }

    res.status(200).json({ success: true, submission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSubmissionById = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate('challengeId')
      .populate('studentId', 'name email')
      .populate('reviewedBy', 'name');

    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }

    res.status(200).json({ success: true, submission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
