import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { challengeAPI, submissionAPI } from '../services/api';

export default function ChallengeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ submissionText: '', githubLink: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const challengeRes = await challengeAPI.getById(id);
        setChallenge(challengeRes.data.challenge);

        try {
          const submissionsRes = await submissionAPI.getMySubmissions();
          const studentSubmission = submissionsRes.data.submissions.find(
            (sub) => sub.challengeId._id === id
          );
          if (studentSubmission) {
            setSubmission(studentSubmission);
            setFormData({
              submissionText: studentSubmission.submissionText,
              githubLink: studentSubmission.githubLink,
            });
          }
        } catch (err) {
          // User might not have submitted yet
        }
      } catch (error) {
        console.error('Error fetching challenge:', error);
        setError('Failed to load challenge');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    if (!formData.submissionText && !formData.githubLink) {
      setError('Please provide either submission text or GitHub link');
      setSubmitting(false);
      return;
    }

    try {
      await submissionAPI.create({
        challengeId: id,
        submissionText: formData.submissionText,
        githubLink: formData.githubLink,
      });
      setSuccess('Submission saved successfully!');
      setTimeout(() => navigate('/student/submissions'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading challenge...</div>;
  }

  if (!challenge) {
    return <div className="text-center py-12 text-red-600">Challenge not found</div>;
  }

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/student/dashboard')}
          className="text-blue-600 hover:text-blue-800 mb-4 sm:mb-6 font-medium inline-flex items-center"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Challenges
        </button>

        {/* Challenge Details Card */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">{challenge.title}</h1>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${difficultyColors[challenge.difficultyLevel]} inline-block w-fit`}>
              {challenge.difficultyLevel.charAt(0).toUpperCase() + challenge.difficultyLevel.slice(1)}
            </span>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap text-sm sm:text-base">{challenge.description}</p>
          </div>

          {submission && (
            <div className={`mt-6 p-4 rounded-lg ${submission.status === 'reviewed' ? 'bg-green-50 border-l-4 border-green-500' : 'bg-yellow-50 border-l-4 border-yellow-500'}`}>
              <div className="flex items-start">
                <svg className={`w-5 h-5 mr-2 mt-0.5 ${submission.status === 'reviewed' ? 'text-green-600' : 'text-yellow-600'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">
                    Status: <span className="capitalize">{submission.status}</span>
                  </p>
                  {submission.feedback && (
                    <p className="mt-2 text-gray-700 text-sm sm:text-base">
                      <strong>Feedback:</strong> {submission.feedback}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submission Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
            {submission ? 'Update Your Submission' : 'Submit Your Response'}
          </h2>

          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm flex items-start">
              <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 text-green-700 p-3 rounded-md mb-4 text-sm flex items-start">
              <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {success}
            </div>
          )}

          <div className="space-y-4 sm:space-y-6">
            <div>
              <label htmlFor="submissionText" className="block text-sm font-medium text-gray-700 mb-2">
                Your Solution (Text)
              </label>
              <textarea
                id="submissionText"
                name="submissionText"
                value={formData.submissionText}
                onChange={handleChange}
                rows="8"
                className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-mono text-sm"
                placeholder="Paste your solution code or explanation here..."
              />
            </div>

            <div>
              <label htmlFor="githubLink" className="block text-sm font-medium text-gray-700 mb-2">
                GitHub Link (Optional)
              </label>
              <input
                type="url"
                id="githubLink"
                name="githubLink"
                value={formData.githubLink}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                placeholder="https://github.com/username/repo"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition disabled:opacity-50 button-animate"
              >
                {submitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  submission ? 'Update Submission' : 'Submit'
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/student/dashboard')}
                className="sm:w-auto px-6 bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 rounded-md transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
