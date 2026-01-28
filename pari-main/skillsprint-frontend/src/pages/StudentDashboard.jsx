import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { challengeAPI, submissionAPI } from '../services/api';
import ChallengeCard from '../components/ChallengeCard';

export default function StudentDashboard() {
  const [challenges, setChallenges] = useState([]);
  const [submissions, setSubmissions] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [challengesRes, submissionsRes] = await Promise.all([
          challengeAPI.getAll(),
          submissionAPI.getMySubmissions(),
        ]);

        setChallenges(challengesRes.data.challenges);

        // Map submissions by challenge ID for quick lookup
        const submissionMap = {};
        submissionsRes.data.submissions.forEach((sub) => {
          submissionMap[sub.challengeId._id] = sub;
        });
        setSubmissions(submissionMap);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading challenges...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8 animate-fadeIn">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Available Challenges</h1>
          <p className="text-sm sm:text-base text-gray-600">Explore and complete skill challenges</p>
        </div>

        {/* Stats Cards - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover-lift">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Challenges</p>
                <p className="text-2xl font-bold text-gray-900">{challenges.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover-lift">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Submitted</p>
                <p className="text-2xl font-bold text-gray-900">{Object.keys(submissions).length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover-lift sm:col-span-2 lg:col-span-1">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  {challenges.length > 0 ? Math.round((Object.keys(submissions).length / challenges.length) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Challenges Grid */}
        {challenges.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow animate-scaleIn">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-600 text-lg">No challenges available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {challenges.map((challenge) => {
              const submission = submissions[challenge._id];
              return (
                <div
                  key={challenge._id}
                  className="relative"
                >
                  <ChallengeCard 
                    challenge={challenge}
                    onClick={() => navigate(`/student/challenge/${challenge._id}`)}
                    onCodeClick={() => navigate(`/student/code-challenge/${challenge._id}`)}
                  />
                  {submission && (
                    <div className="absolute top-3 right-3 bg-green-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Submitted
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* My Submissions Section */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-0">My Submissions</h2>
              <p className="text-sm text-gray-600">Track your submission history</p>
            </div>
            {Object.keys(submissions).length > 0 && (
              <button
                onClick={() => navigate('/student/submissions')}
                className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 sm:px-6 rounded-md transition button-animate w-full sm:w-auto"
              >
                View All Submissions
              </button>
            )}
          </div>
          
          {Object.keys(submissions).length === 0 ? (
            <div className="bg-white rounded-lg shadow p-6 sm:p-8 text-center">
              <svg className="w-12 h-12 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-600">You haven't submitted any challenges yet</p>
              <p className="text-sm text-gray-500 mt-2">Start by selecting a challenge above</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
