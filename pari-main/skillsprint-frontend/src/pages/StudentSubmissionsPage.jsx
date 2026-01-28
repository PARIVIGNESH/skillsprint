import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submissionAPI } from '../services/api';
import SubmissionCard from '../components/SubmissionCard';

export default function StudentSubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await submissionAPI.getMySubmissions();
        setSubmissions(response.data.submissions);
      } catch (error) {
        console.error('Error fetching submissions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading submissions...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Submissions</h1>
        <button
          onClick={() => navigate('/student/dashboard')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md transition"
        >
          Back to Challenges
        </button>
      </div>

      {submissions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">You haven't submitted any challenges yet</p>
          <button
            onClick={() => navigate('/student/dashboard')}
            className="text-blue-600 hover:underline"
          >
            View available challenges
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <SubmissionCard key={submission._id} submission={submission} />
          ))}
        </div>
      )}
    </div>
  );
}
