import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { challengeAPI } from '../services/api';
import CodeEditor from '../components/CodeEditor';

export default function CodeChallengePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchChallenge = async () => {
      try {
        const response = await challengeAPI.getById(id);
        setChallenge(response.data.challenge);
      } catch (error) {
        console.error('Error fetching challenge:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChallenge();
  }, [id]);

  const handleSubmitCode = async (submission) => {
    setSubmitting(true);
    try {
      // Call the submission endpoint
      const result = await challengeAPI.submitCode({
        challengeId: id,
        code: submission.code,
        language: submission.language,
      });

      console.log('Submission result:', result);
      
      if (result.data.success || result.status === 200 || result.status === 201) {
        alert('✅ Solution submitted successfully!\n\nKeep solving more challenges.');
        // Optionally navigate back
        setTimeout(() => navigate('/student/dashboard'), 1500);
      } else {
        alert('⚠️ Submission completed but with unexpected response.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('❌ Submission failed: ' + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading challenge...</p>
        </div>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">Challenge not found</p>
          <button
            onClick={() => navigate('/student/dashboard')}
            className="text-blue-400 hover:underline"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-900 overflow-hidden">
      <CodeEditor challenge={challenge} onSubmit={handleSubmitCode} />
    </div>
  );
}
