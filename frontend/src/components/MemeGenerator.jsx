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
      const response = await fetch('/api/generate-meme', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input, emotion }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to generate meme')
      }

      const data = await response.json()
      setMeme(data)
    } catch (err) {
      setError(err.message)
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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
          🤖 AI Meme Generator
        </h1>
        <p className="text-xl text-blue-200">
          Turn your ideas into hilarious memes powered by AI
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 shadow-2xl border border-white/20">
        <div className="space-y-4">
          <div>
            <label htmlFor="input" className="block text-white font-semibold mb-2">
              Topic, Emotion, or Sentence *
            </label>
            <input
              id="input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
              placeholder="e.g., 'Monday mornings', 'frustrated', 'When you see your code works on the first try'"
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="emotion" className="block text-white font-semibold mb-2">
              Optional: Emotion/Mood
            </label>
            <input
              id="emotion"
              type="text"
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
              placeholder="e.g., 'excited', 'sad', 'confused', 'happy'"
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              disabled={loading}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !input.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating your meme...
              </span>
            ) : (
              '🎨 Generate Meme'
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-red-100 px-4 py-3 rounded-lg mb-6">
          <p className="font-semibold">Error: {error}</p>
        </div>
      )}

      {/* Meme Display */}
      {meme && (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20 animate-fade-in">
          <div className="space-y-4">
            {/* Caption */}
            <div className="bg-white/10 rounded-lg p-4 border border-white/20">
              <h3 className="text-white font-semibold mb-2">Your Meme Caption:</h3>
              <p className="text-2xl font-bold text-white text-center">
                "{meme.caption}"
              </p>
            </div>

            {/* Image */}
            <div className="relative rounded-lg overflow-hidden border-4 border-white/30 shadow-2xl">
              <img
                src={meme.imageUrl}
                alt="Generated meme"
                className="w-full h-auto"
              />
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              💾 Download Meme
            </button>
          </div>
        </div>
      )}

      {/* Features Section */}
      <div className="mt-8 text-center text-white/80">
        <p className="text-sm">
          Powered by Google Gemini & Pollinations.ai • Generate unlimited memes for free
        </p>
      </div>
    </div>
  )
}

