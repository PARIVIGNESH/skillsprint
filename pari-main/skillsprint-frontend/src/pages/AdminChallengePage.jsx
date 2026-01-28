import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { challengeAPI, submissionAPI } from '../services/api';

export default function AdminChallengePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState(null);
  const [reviewData, setReviewData] = useState({ feedback: '', status: 'reviewed' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [challengeRes, submissionsRes] = await Promise.all([
          challengeAPI.getById(id),
          submissionAPI.getChallengeSubmissions(id),
        ]);

        setChallenge(challengeRes.data.challenge);
        setSubmissions(submissionsRes.data.submissions);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleReview = async (submissionId) => {
    try {
      await submissionAPI.updateStatus(submissionId, reviewData);
      // Update local state
      setSubmissions((prev) =>
        prev.map((sub) =>
          sub._id === submissionId
            ? { ...sub, ...reviewData, status: reviewData.status }
            : sub
        )
      );
      setReviewingId(null);
      setReviewData({ feedback: '', status: 'reviewed' });
    } catch (error) {
      console.error('Error updating submission:', error);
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate('/admin/dashboard')}
        className="text-blue-600 hover:text-blue-800 mb-6 font-medium"
      >
        ← Back to Dashboard
      </button>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{challenge.title}</h1>
          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${difficultyColors[challenge.difficultyLevel]}`}>
            {challenge.difficultyLevel}
          </span>
        </div>

        <p className="text-gray-700 whitespace-pre-wrap">{challenge.description}</p>

        <div className="mt-6 pt-6 border-t">
          <p className="text-sm text-gray-600">
            <strong>Total Submissions:</strong> {submissions.length}
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Submissions</h2>

      {submissions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No submissions yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <div key={submission._id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {submission.studentId.name}
                  </h3>
                  <p className="text-sm text-gray-600">{submission.studentId.email}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    submission.status === 'reviewed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {submission.status}
                </span>
              </div>

              {submission.submissionText && (
                <div className="bg-gray-50 p-4 rounded mb-4 max-h-32 overflow-auto">
                  <p className="text-sm text-gray-700 font-mono">{submission.submissionText}</p>
                </div>
              )}

              {submission.githubLink && (
                <a
                  href={submission.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm block mb-4"
                >
                  GitHub Link →
                </a>
              )}

              {submission.feedback && (
                <div className="bg-blue-50 p-3 rounded mb-4">
                  <p className="text-sm text-gray-700">
                    <strong>Your Feedback:</strong> {submission.feedback}
                  </p>
                </div>
              )}

              <p className="text-xs text-gray-500 mb-4">
                Submitted: {new Date(submission.createdAt).toLocaleDateString()}
              </p>

              {reviewingId === submission._id ? (
                <div className="bg-gray-50 p-4 rounded">
                  <textarea
                    value={reviewData.feedback}
                    onChange={(e) => setReviewData({ ...reviewData, feedback: e.target.value })}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm mb-3"
                    placeholder="Add feedback for the student..."
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReview(submission._id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-md transition text-sm"
                    >
                      Submit Review
                    </button>
                    <button
                      onClick={() => setReviewingId(null)}
                      className="px-4 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 rounded-md transition text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setReviewingId(submission._id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition text-sm"
                >
                  {submission.status === 'reviewed' ? 'Update Review' : 'Review Submission'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
