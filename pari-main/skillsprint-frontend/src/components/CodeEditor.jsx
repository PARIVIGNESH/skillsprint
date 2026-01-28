import { useState, useRef } from 'react';
import Editor from '@monaco-editor/react';

export default function CodeEditor({ challenge, onSubmit }) {
  const [code, setCode] = useState(`// Solution for: ${challenge.title}\n// Write your solution below\n\nfunction solve(input) {\n  // Your code here\n  return input;\n}\n\n// Don't modify below\nmodule.exports = solve;`);
  const [language, setLanguage] = useState('javascript');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [testResults, setTestResults] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [summaryStatus, setSummaryStatus] = useState('');

  const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
  ];

  // Sample test cases
  const testCases = [
    { input: '[1, 2, 3]', expected: '6', description: 'Sum array elements' },
    { input: '[1, 1, 1]', expected: '3', description: 'All same values' },
    { input: '[]', expected: '0', description: 'Empty array' },
    { input: '[10, 20, 30]', expected: '60', description: 'Larger numbers' },
  ];

  const handleRun = async () => {
    setIsRunning(true);
    setShowOutput(true);
    setTestResults([]);
    
    try {
      if (language === 'javascript') {
        const results = [];
        let allPassed = true;

        for (const testCase of testCases) {
          try {
            // Create a safe execution environment
            const wrappedCode = `
              (function() {
                ${code}
                const input = ${testCase.input};
                return solve(input).toString();
              })()
            `;

            const result = eval(wrappedCode);
            const passed = result === testCase.expected;
            allPassed = allPassed && passed;

            results.push({
              input: testCase.input,
              expected: testCase.expected,
              output: result,
              passed,
              description: testCase.description,
            });
          } catch (err) {
            allPassed = false;
            results.push({
              input: testCase.input,
              expected: testCase.expected,
              output: `Error: ${err.message}`,
              passed: false,
              description: testCase.description,
            });
          }
        }

        setTestResults(results);
        
        const passedCount = results.filter(r => r.passed).length;
        setSummaryStatus(allPassed ? '✅ All tests passed' : '❌ Some tests failed');
        setOutput(
          `${allPassed ? '✅ All tests passed!' : '❌ Some tests failed.'} (${passedCount}/${results.length})\n` +
          results.map((r, i) => 
            `\nTest Case ${i + 1}: ${r.description}\n` +
            `Input: ${r.input}\n` +
            `Expected: ${r.expected}\n` +
            `Output: ${r.output}\n` +
            `Status: ${r.passed ? '✅ PASSED' : '❌ FAILED'}`
          ).join('\n')
        );
      } else {
        setOutput(`⚠️ ${language} execution requires a backend compiler service.\n\nCurrently supported: JavaScript`);
        setSummaryStatus('⚠️ Language not supported in browser');
      }
    } catch (error) {
      setOutput(`❌ Error: ${error.message}\n\nPlease check your code syntax.`);
      setTestResults([]);
      setSummaryStatus('❌ Runtime error');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!code.trim()) {
      alert('❌ Please write some code before submitting!');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Run test cases first
      let allPassed = false;
      if (language === 'javascript') {
        const results = [];
        for (const testCase of testCases) {
          try {
            const wrappedCode = `
              (function() {
                ${code}
                const input = ${testCase.input};
                return solve(input).toString();
              })()
            `;
            const result = eval(wrappedCode);
            const passed = result === testCase.expected;
            results.push(passed);
          } catch {
            results.push(false);
          }
        }
        allPassed = results.every(r => r);
      }

      if (!allPassed && language === 'javascript') {
        alert('⚠️ Some test cases failed! Please review your solution.\n\nClick "Run Code" to see detailed results.');
        setIsSubmitting(false);
        return;
      }

      // Call the submission callback
      await onSubmit({
        code,
        language,
        description: challenge.title,
      });

      alert('✅ Solution submitted successfully!');
    } catch (error) {
      alert(`❌ Submission error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-screen bg-gray-900">
      {/* Left Side - Problem Description */}
      <div className="bg-gray-800 text-white overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">{challenge.title}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <span className={`px-3 py-1 rounded text-sm font-semibold ${
                challenge.difficultyLevel === 'beginner' ? 'bg-green-500' :
                challenge.difficultyLevel === 'intermediate' ? 'bg-yellow-500' :
                'bg-red-500'
              }`}>
                {challenge.difficultyLevel.charAt(0).toUpperCase() + challenge.difficultyLevel.slice(1)}
              </span>
              <span className="text-gray-400">Submissions: {challenge.submissionCount || 0}</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-gray-300 whitespace-pre-wrap text-sm">{challenge.description}</p>
          </div>

          {/* Test Cases */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Test Cases</h2>
            <div className="bg-gray-700 p-4 rounded space-y-3 text-sm">
              {testCases.map((testCase, i) => (
                <div key={i} className="border-l-2 border-blue-400 pl-3">
                  <p className="text-gray-400 font-semibold">{testCase.description}</p>
                  <p className="font-mono text-green-400">Input: {testCase.input}</p>
                  <p className="font-mono text-green-400">Output: {testCase.expected}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Constraints */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Constraints</h2>
            <ul className="text-gray-300 space-y-2 text-sm">
              <li>• Time Complexity: O(n)</li>
              <li>• Space Complexity: O(1)</li>
              <li>• Input size: 1 to 10^5</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Side - Code Editor */}
      <div className="bg-gray-900 text-white flex flex-col">
        {/* Toolbar */}
        <div className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="flex justify-between items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-sm">Language:</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-700 text-white px-3 py-1 rounded text-sm"
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleRun}
                disabled={isRunning}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition disabled:opacity-50 flex items-center gap-2 font-medium"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                {isRunning ? 'Running...' : 'Run Code'}
              </button>

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition flex items-center gap-2 font-medium disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            defaultLanguage="javascript"
            language={language}
            value={code}
            onChange={(value) => setCode(value || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              insertSpaces: true,
              padding: { top: 10, bottom: 10 },
              wordWrap: 'on',
            }}
          />
        </div>

        {/* Output Panel */}
        {showOutput && (
          <div className="bg-gray-800 border-t border-gray-700 p-4 max-h-56 overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-lg">Test Results</h3>
              <button
                onClick={() => setShowOutput(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
              {summaryStatus && (
                <div className="mb-3 text-sm font-semibold text-white">
                  {summaryStatus}
                </div>
              )}

              {testResults.length > 0 ? (
                <div className="space-y-2 text-sm">
                  {testResults.map((result, i) => (
                    <div key={i} className={`p-2 rounded border-l-4 ${result.passed ? 'border-green-500 bg-green-900' : 'border-red-500 bg-red-900'}`}>
                      <p className="font-mono text-xs text-gray-300">
                        <span className={result.passed ? 'text-green-400' : 'text-red-400'}>
                          {result.passed ? '✅' : '❌'} Test {i + 1}: {result.description}
                        </span>
                      </p>
                      <p className="text-gray-300 text-xs mt-1">Expected: <span className="text-green-300">{result.expected}</span></p>
                      <p className="text-gray-300 text-xs">Got: <span className={result.passed ? 'text-green-300' : 'text-red-300'}>{result.output}</span></p>
                    </div>
                  ))}
                </div>
              ) : null}

              {output && (
                <pre className="mt-3 font-mono text-sm text-green-400 whitespace-pre-wrap break-words">
                  {output}
                </pre>
              )}
          </div>
        )}
      </div>
    </div>
  );
}

