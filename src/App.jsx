import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    projectTitle: '',
    businessIdea: '',
    targetIndustry: '',
    targetInvestors: ''
  });

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showIndustryDropdown, setShowIndustryDropdown] = useState(false);

  // Common industry suggestions
  const industryOptions = [
    'AI/ML', 'FinTech', 'SaaS', 'Deep Tech', 'Biotech', 
    'Climate Tech', 'Web3', 'HealthTech', 'EdTech', 
    'E-commerce', 'Cybersecurity', 'AgriTech', 'PropTech'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'targetIndustry') {
      setShowIndustryDropdown(value.length > 0);
    }
  };

  const handleIndustrySelect = (industry) => {
    setFormData(prev => ({
      ...prev,
      targetIndustry: industry
    }));
    setShowIndustryDropdown(false);
  };

  const analyzeIdea = async () => {
    if (!formData.businessIdea.trim() || !formData.targetIndustry.trim()) {
      setError('Please fill in at least the Business Idea and Target Industry fields.');
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!apiKey) {
        throw new Error('Gemini API key not found. Please set VITE_GEMINI_API_KEY in your .env file.');
      }

      // Construct the prompt
      const userPrompt = `
Analyze the following startup idea and provide a comprehensive evaluation:

**Project Title:** ${formData.projectTitle || 'Untitled Project'}

**Business Idea:**
${formData.businessIdea}

**Target Industry/Field:** ${formData.targetIndustry}

${formData.targetInvestors ? `**Target Investors:**\n${formData.targetInvestors}` : ''}

Please provide your analysis in the following JSON format:
{
  "alignmentScore": <number between 0-100>,
  "executiveSummary": "<concise one-paragraph summary>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "weaknesses": ["<weakness 1>", "<weakness 2>", ...],
  "actionableSuggestions": ["<suggestion 1>", "<suggestion 2>", ...],
  "investorFit": "<analysis of investor fit or suggestions>"
}

Use your knowledge and current market trends to provide the most accurate assessment.
`;

      const requestBody = {
        contents: [{
          parts: [{
            text: userPrompt
          }]
        }],
        systemInstruction: {
          parts: [{
            text: "You are 'VC-GPT', a highly experienced venture capitalist and startup strategist. Your expertise lies in analyzing early-stage business ideas. You are sharp, insightful, and provide direct, actionable advice. When you receive a founder's pitch, you will evaluate it based on market trends, innovation, scalability, and alignment with the specified investment sector. Your response must be in a structured JSON format. Do not include any text outside of the JSON object."
          }]
        },
        tools: [{
          googleSearch: {}
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      };

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody)
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to analyze the idea. Please try again.');
      }

      const data = await response.json();
      
      // Extract the text from the response
      const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!generatedText) {
        throw new Error('No response generated from the AI.');
      }

      // Parse the JSON from the response
      // Remove markdown code blocks if present
      let jsonText = generatedText.trim();
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }

      const analysisData = JSON.parse(jsonText);
      setAnalysis(analysisData);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'An error occurred while analyzing your idea. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredIndustries = industryOptions.filter(industry =>
    industry.toLowerCase().includes(formData.targetIndustry.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Founder's AI Ally</h1>
              <p className="text-sm text-gray-600">AI-powered business idea evaluation for startup founders</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Your Startup Details
              </h2>

              <div className="space-y-5">
                {/* Project Title */}
                <div>
                  <label htmlFor="projectTitle" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Title/Name
                  </label>
                  <input
                    type="text"
                    id="projectTitle"
                    name="projectTitle"
                    value={formData.projectTitle}
                    onChange={handleInputChange}
                    placeholder="e.g., TechFlow AI"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Business Idea */}
                <div>
                  <label htmlFor="businessIdea" className="block text-sm font-medium text-gray-700 mb-2">
                    Business Idea Pitch <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="businessIdea"
                    name="businessIdea"
                    value={formData.businessIdea}
                    onChange={handleInputChange}
                    rows={8}
                    placeholder="Describe your business idea in 300 words or less..."
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.businessIdea.length} characters
                  </p>
                </div>

                {/* Target Industry */}
                <div className="relative">
                  <label htmlFor="targetIndustry" className="block text-sm font-medium text-gray-700 mb-2">
                    Target Industry/Field <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="targetIndustry"
                    name="targetIndustry"
                    value={formData.targetIndustry}
                    onChange={handleInputChange}
                    onFocus={() => setShowIndustryDropdown(true)}
                    onBlur={() => setTimeout(() => setShowIndustryDropdown(false), 200)}
                    placeholder="e.g., AI/ML, FinTech, SaaS"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  
                  {/* Autocomplete Dropdown */}
                  {showIndustryDropdown && filteredIndustries.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
                      {filteredIndustries.map((industry, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleIndustrySelect(industry)}
                          className="w-full text-left px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm text-gray-700"
                        >
                          {industry}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Target Investors */}
                <div>
                  <label htmlFor="targetInvestors" className="block text-sm font-medium text-gray-700 mb-2">
                    Target Investors <span className="text-gray-400 text-xs">(Optional)</span>
                  </label>
                  <textarea
                    id="targetInvestors"
                    name="targetInvestors"
                    value={formData.targetInvestors}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="List venture capital firms or angel investors (one per line)&#10;e.g., Sequoia Capital, a16z, Y Combinator"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Analyze Button */}
                <button
                  onClick={analyzeIdea}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3.5 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Analyze My Idea</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Analysis Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 min-h-[600px]">
              {!loading && !analysis && !error && (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Analyze</h3>
                  <p className="text-gray-600 max-w-md">
                    Fill in your startup details on the left and click "Analyze My Idea" to receive AI-powered insights and recommendations.
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center h-full py-12">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-blue-200 rounded-full"></div>
                    <div className="w-20 h-20 border-4 border-blue-600 rounded-full animate-spin border-t-transparent absolute top-0 left-0"></div>
                  </div>
                  <p className="mt-6 text-lg font-medium text-gray-700 animate-pulse-slow">
                    AI is analyzing your idea...
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    This may take a few moments
                  </p>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <h3 className="text-sm font-medium text-red-800 mb-1">Error</h3>
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {analysis && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Analysis Results
                  </h2>

                  {/* Alignment Score */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Alignment Score</h3>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-1000 ease-out ${
                              analysis.alignmentScore >= 80 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                              analysis.alignmentScore >= 60 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                              analysis.alignmentScore >= 40 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                              'bg-gradient-to-r from-red-500 to-red-600'
                            }`}
                            style={{ width: `${analysis.alignmentScore}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-3xl font-bold text-gray-900">
                        {analysis.alignmentScore}
                        <span className="text-lg text-gray-500">/100</span>
                      </div>
                    </div>
                  </div>

                  {/* Executive Summary */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                      Executive Summary
                    </h3>
                    <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">
                      {analysis.executiveSummary}
                    </p>
                  </div>

                  {/* In-Depth Evaluation */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-2"></span>
                      In-Depth Evaluation
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Strengths */}
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h4 className="font-medium text-green-900 mb-3 flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Strengths
                        </h4>
                        <ul className="space-y-2">
                          {analysis.strengths.map((strength, index) => (
                            <li key={index} className="text-sm text-green-800 flex items-start">
                              <span className="mr-2 mt-1">•</span>
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Weaknesses */}
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <h4 className="font-medium text-orange-900 mb-3 flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          Weaknesses
                        </h4>
                        <ul className="space-y-2">
                          {analysis.weaknesses.map((weakness, index) => (
                            <li key={index} className="text-sm text-orange-800 flex items-start">
                              <span className="mr-2 mt-1">•</span>
                              <span>{weakness}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Actionable Suggestions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2"></span>
                      Actionable Suggestions
                    </h3>
                    <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                      <ul className="space-y-3">
                        {analysis.actionableSuggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-indigo-900 flex items-start">
                            <span className="flex-shrink-0 w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center text-xs font-semibold mr-3 mt-0.5">
                              {index + 1}
                            </span>
                            <span>{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Investor Fit */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-pink-600 rounded-full mr-2"></span>
                      Potential Investor Fit
                    </h3>
                    <p className="text-gray-700 leading-relaxed bg-pink-50 p-4 rounded-lg border border-pink-200">
                      {analysis.investorFit}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-500">
            <p>Powered by Google Gemini AI with real-time web search</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

