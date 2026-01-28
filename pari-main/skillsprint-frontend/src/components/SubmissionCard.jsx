export default function SubmissionCard({ submission }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-green-100 text-green-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500 hover-lift card-entrance">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{submission.challengeId.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[submission.status]}`}>
          {submission.status}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-3">
        <strong>Difficulty:</strong> {submission.challengeId.difficultyLevel}
      </p>

      {submission.submissionText && (
        <div className="bg-gray-50 p-3 rounded mb-3 max-h-20 overflow-auto">
          <p className="text-sm text-gray-700 font-mono">{submission.submissionText}</p>
        </div>
      )}

      {submission.githubLink && (
        <a
          href={submission.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 text-sm hover:underline block mb-3"
        >
          GitHub Link →
        </a>
      )}

      {submission.feedback && (
        <div className="bg-blue-50 p-3 rounded">
          <p className="text-sm text-gray-700">
            <strong>Feedback:</strong> {submission.feedback}
          </p>
        </div>
      )}

      <p className="text-xs text-gray-500 mt-3">
        Submitted: {new Date(submission.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}
