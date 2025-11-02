import { useState } from 'react'

export default function MemeGenerator() {
  const [input, setInput] = useState('')
  const [emotion, setEmotion] = useState('')
  const [loading, setLoading] = useState(false)
  const [meme, setMeme] = useState(null)
  const [error, setError] = useState(null)

  

  const handleGenerate = async () => {
    if (!input.trim()) {
      setError('Please enter a topic, emotion, or sentence')
      return
    }

    setLoading(true)
    setError(null)
    setMeme(null)

    try {
      // Use environment variable for API URL, fallback to '/api' for development
      const apiUrl = import.meta.env.VITE_API_URL || '/api'
      const fullUrl = `${apiUrl}/generate-meme`
      
      // Debug logging (only in development)
      if (import.meta.env.DEV) {
        console.log('API URL:', apiUrl)
        console.log('Full request URL:', fullUrl)
      }
      
      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input, emotion }),
      })

      // Get response as text first to check if it's empty
      const responseText = await response.text()
      
      if (!response.ok) {
        // Try to parse error response, but handle empty/invalid JSON
        let errorMessage = 'Failed to generate meme'
        if (responseText && responseText.trim()) {
          try {
            const errorData = JSON.parse(responseText)
            errorMessage = errorData.message || errorData.error || errorMessage
          } catch (parseErr) {
            // If JSON parsing fails, use the raw text or status message
            errorMessage = responseText || `Server error (${response.status})`
          }
        } else {
          errorMessage = `Server error (${response.status}): Empty response`
        }
        throw new Error(errorMessage)
      }

      // Parse successful response
      if (!responseText || !responseText.trim()) {
        throw new Error('Received empty response from server')
      }

      let data
      try {
        data = JSON.parse(responseText)
      } catch (parseErr) {
        console.error('Failed to parse JSON:', parseErr, 'Response:', responseText)
        throw new Error('Invalid response format from server')
      }

      // Validate response structure
      if (!data.caption || !data.imageUrl) {
        throw new Error('Invalid response: missing caption or imageUrl')
      }

      setMeme(data)
    } catch (err) {
      // Provide user-friendly error messages
      let errorMessage = err.message
      
      if (err.message.includes('fetch')) {
        errorMessage = 'Unable to connect to server. Please check your internet connection and ensure the backend is running.'
      } else if (err.message.includes('JSON')) {
        errorMessage = 'Server returned an invalid response. Please try again.'
      }
      
      setError(errorMessage)
      console.error('Error generating meme:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!meme?.imageUrl) return

    try {
      const response = await fetch(meme.imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `meme-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      console.error('Error downloading image:', err)
      setError('Failed to download image')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl space-y-8 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-4 animate-slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 mb-4 shadow-lg shadow-purple-500/50">
            <span className="text-4xl">🤖</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-3">
            AI Meme Generator
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-xl mx-auto">
            Transform your ideas into hilarious memes with the power of AI
          </p>
        </div>

        {/* Input Form */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl animate-slide-up">
          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="input" className="block text-sm font-semibold text-slate-200 mb-3">
                Topic, Emotion, or Sentence <span className="text-pink-400">*</span>
              </label>
              <input
                id="input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
                placeholder="e.g., 'Monday mornings', 'frustrated', 'When you see your code works on the first try'"
                className="glass-input w-full px-5 py-4 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-base"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="emotion" className="block text-sm font-semibold text-slate-200 mb-3">
                Optional: Emotion/Mood
              </label>
              <input
                id="emotion"
                type="text"
                value={emotion}
                onChange={(e) => setEmotion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
                placeholder="e.g., 'excited', 'sad', 'confused', 'happy'"
                className="glass-input w-full px-5 py-4 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-base"
                disabled={loading}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="shine-effect w-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-500 hover:via-pink-500 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-purple-500/30 text-lg relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating your meme...
                  </>
                ) : (
                  <>
                    <span className="mr-2">🎨</span>
                    Generate Meme
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="glass-card border-red-500/30 bg-red-500/10 backdrop-blur-lg rounded-2xl p-5 shadow-xl animate-slide-up">
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-semibold text-red-300 mb-1">Error</p>
                <p className="text-sm text-red-200">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Meme Display */}
        {meme && (
          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl animate-fade-in space-y-6">
            {/* Caption */}
            <div className="glass-card rounded-2xl p-6 border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Your Meme Caption</h3>
              <p className="text-2xl sm:text-3xl font-bold text-white text-center leading-relaxed">
                "{meme.caption}"
              </p>
            </div>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-2xl bg-slate-800/50 group">
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <img
                src={meme.imageUrl}
                alt="Generated meme"
                className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="shine-effect w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:via-teal-500 hover:to-cyan-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/30 text-lg relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Meme
              </span>
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="text-center pt-8 animate-fade-in">
          <p className="text-sm text-slate-400">
            Powered by <span className="text-purple-400 font-semibold">Google Gemini</span> & <span className="text-pink-400 font-semibold">Pollinations.ai</span>
          </p>
          <p className="text-xs text-slate-500 mt-2">Generate unlimited memes for free</p>
        </div>
      </div>
    </div>
  )
}

