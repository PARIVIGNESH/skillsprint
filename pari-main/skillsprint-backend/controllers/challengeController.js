import Challenge from '../models/Challenge.js';

export const createChallenge = async (req, res) => {
  try {
    const { title, description, difficultyLevel } = req.body;

    if (!title || !description || !difficultyLevel) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const challenge = await Challenge.create({
      title,
      description,
      difficultyLevel,
      createdBy: req.user.id,
    });

    res.status(201).json({ success: true, challenge });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find().populate('createdBy', 'name email');
    res.status(200).json({ success: true, count: challenges.length, challenges });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getChallengeById = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id).populate('createdBy', 'name email');

    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    res.status(200).json({ success: true, challenge });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateChallenge = async (req, res) => {
  try {
    let challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    // Check if user is the creator
    if (challenge.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this challenge' });
    }

    challenge = await Challenge.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, challenge });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    // Check if user is the creator
    if (challenge.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this challenge' });
    }

    await Challenge.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'Challenge deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
