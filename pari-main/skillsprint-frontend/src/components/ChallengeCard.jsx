export default function ChallengeCard({ challenge, onClick, onCodeClick }) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-blue-500 hover-lift card-entrance">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{challenge.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[challenge.difficultyLevel]}`}>
          {challenge.difficultyLevel}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{challenge.description}</p>
      <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
        <span>Submissions: {challenge.submissionCount || 0}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onClick}
          className="flex-1 text-blue-600 hover:text-blue-800 font-medium text-sm py-1 px-2 rounded hover:bg-blue-50 transition"
        >
          Details
        </button>
        {onCodeClick && (
          <button
            onClick={onCodeClick}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-1 px-2 rounded transition flex items-center justify-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Solve
          </button>
        )}
      </div>
    </div>
  );
}
