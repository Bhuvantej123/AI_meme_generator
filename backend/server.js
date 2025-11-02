import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Google Gemini API configuration (Free tier available)
// Get your free API key at: https://aistudio.google.com/app/apikey
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Meme Generator API is running' });
});

// Generate meme caption using Google Gemini
app.post('/api/generate-caption', async (req, res) => {
  try {
    const { input, emotion } = req.body;

    if (!input) {
      return res.status(400).json({ error: 'Input is required' });
    }

    if (!GEMINI_API_KEY) {
      return res.status(400).json({ 
        error: 'GEMINI_API_KEY is required. Get your free API key at: https://aistudio.google.com/app/apikey' 
      });
    }

    const prompt = emotion 
      ? `Create a funny, meme-worthy caption based on the topic: "${input}" with the emotion/mood: "${emotion}". Make it short, witty, and hilarious (max 150 characters).`
      : `Create a funny, meme-worthy caption based on: "${input}". Make it short, witty, and hilarious (max 150 characters).`;

    const systemInstruction = 'You are a creative meme caption generator. Generate funny, relatable, and viral-worthy meme captions that are concise and punchy.';

    // Use Gemini 2.5 Flash model (fast and free)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${systemInstruction}\n\n${prompt}`
            }]
          }],
          generationConfig: {
            maxOutputTokens: 2000,  // Increased significantly to account for thinking tokens (Gemini 2.5 Flash uses thinking mode)
            temperature: 0.9,
          }
        }),
      }
    );

    // Read response as text first to handle incomplete JSON and check status
    const responseText = await response.text();
    
    if (!response.ok) {
      throw new Error(`Google Gemini API error (${response.status}): ${responseText}`);
    }

    // Check if response is empty
    if (!responseText || responseText.trim().length === 0) {
      throw new Error('Empty response received from Gemini API');
    }
    
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Failed to parse JSON response. Status:', response.status, 'Content-Type:', response.headers.get('content-type'));
      console.error('Response text:', responseText);
      throw new Error(`Failed to parse Gemini API response: ${parseError.message}. Response length: ${responseText.length}, First 500 chars: ${responseText.substring(0, 500)}`);
    }
    
    // Log response for debugging
    console.log('Gemini API Response:', JSON.stringify(data, null, 2));
    
    // Extract caption from Gemini response with better error handling
    let caption = '';
    if (data.candidates && data.candidates.length > 0 && data.candidates[0]) {
      const candidate = data.candidates[0];
      
      // Check if response hit token limit
      if (candidate.finishReason === 'MAX_TOKENS') {
        // Try to extract partial content if available
        if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
          caption = candidate.content.parts[0].text?.trim() || '';
        }
        if (!caption) {
          throw new Error('Response was cut off due to token limit. The model used all tokens for thinking. Please increase maxOutputTokens or use a simpler prompt.');
        }
      } else if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
        caption = candidate.content.parts[0].text?.trim() || '';
      } else if (candidate.text) {
        caption = candidate.text.trim();
      } else {
        throw new Error(`Unexpected response format. finishReason: ${candidate.finishReason}. Response: ${JSON.stringify(data, null, 2)}`);
      }
    } else {
      throw new Error(`No candidates in response. Response: ${JSON.stringify(data, null, 2)}`);
    }
    
    if (!caption) {
      throw new Error('Empty caption generated. finishReason may indicate an issue. API response: ' + JSON.stringify(data, null, 2));
    }

    // Limit to 150 characters
    if (caption.length > 150) {
      caption = caption.substring(0, 147) + '...';
    }

    res.json({ caption });
  } catch (error) {
    console.error('Error generating caption:', error);
    res.status(500).json({ 
      error: 'Failed to generate caption',
      message: error.message 
    });
  }
});

// Generate meme image using Pollinations.ai (completely free, no API key needed)
app.post('/api/generate-image', async (req, res) => {
  try {
    const { caption, input } = req.body;

    if (!caption && !input) {
      return res.status(400).json({ error: 'Caption or input is required' });
    }

    // Create a prompt for image generation based on the caption
    const imagePrompt = caption 
      ? `A funny meme image that visually represents: "${caption}". Make it suitable for text overlay, with a clear focal point, humorous scene, and meme-style aesthetic.`
      : `A funny meme image based on: "${input}". Make it suitable for text overlay, with a clear focal point, humorous scene, and meme-style aesthetic.`;

    // Pollinations.ai is a free image generation service that works via URL
    // No API key needed!
    const encodedPrompt = encodeURIComponent(imagePrompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${Date.now()}`;

    res.json({ imageUrl });
  } catch (error) {
    console.error('Error generating image:', error);
    res.status(500).json({ 
      error: 'Failed to generate image',
      message: error.message 
    });
  }
});

// Generate both caption and image in one request
app.post('/api/generate-meme', async (req, res) => {
  try {
    const { input, emotion } = req.body;

    if (!input) {
      return res.status(400).json({ error: 'Input is required' });
    }

    // Generate caption using Google Gemini
    if (!GEMINI_API_KEY) {
      return res.status(400).json({ 
        error: 'GEMINI_API_KEY is required. Get your free API key at: https://aistudio.google.com/app/apikey' 
      });
    }

    const captionPrompt = emotion 
      ? `Create a funny, meme-worthy caption based on the topic: "${input}" with the emotion/mood: "${emotion}". Make it short, witty, and hilarious (max 150 characters).`
      : `Create a funny, meme-worthy caption based on: "${input}". Make it short, witty, and hilarious (max 150 characters).`;

    const systemInstruction = 'You are a creative meme caption generator. Generate funny, relatable, and viral-worthy meme captions that are concise and punchy.';

    // Use Gemini 2.5 Flash model (fast and free)
    const captionResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${systemInstruction}\n\n${captionPrompt}`
            }]
          }],
          generationConfig: {
            maxOutputTokens: 2000,  // Increased significantly to account for thinking tokens (Gemini 2.5 Flash uses thinking mode)
            temperature: 0.9,
          }
        }),
      }
    );

    // Read response as text first to handle incomplete JSON and check status
    const captionResponseText = await captionResponse.text();
    
    if (!captionResponse.ok) {
      throw new Error(`Google Gemini API error (${captionResponse.status}): ${captionResponseText}`);
    }

    // Check if response is empty
    if (!captionResponseText || captionResponseText.trim().length === 0) {
      throw new Error('Empty response received from Gemini API');
    }
    
    let captionData;
    try {
      captionData = JSON.parse(captionResponseText);
    } catch (parseError) {
      console.error('Failed to parse JSON response. Status:', captionResponse.status, 'Content-Type:', captionResponse.headers.get('content-type'));
      console.error('Response text:', captionResponseText);
      throw new Error(`Failed to parse Gemini API response: ${parseError.message}. Response length: ${captionResponseText.length}, First 500 chars: ${captionResponseText.substring(0, 500)}`);
    }
    
    // Log response for debugging
    console.log('Gemini API Response:', JSON.stringify(captionData, null, 2));
    
    // Extract caption from Gemini response with better error handling
    let caption = '';
    if (captionData.candidates && captionData.candidates.length > 0 && captionData.candidates[0]) {
      const candidate = captionData.candidates[0];
      
      // Check if response hit token limit
      if (candidate.finishReason === 'MAX_TOKENS') {
        // Try to extract partial content if available
        if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
          caption = candidate.content.parts[0].text?.trim() || '';
        }
        if (!caption) {
          throw new Error('Response was cut off due to token limit. The model used all tokens for thinking. Please increase maxOutputTokens or use a simpler prompt.');
        }
      } else if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
        caption = candidate.content.parts[0].text?.trim() || '';
      } else if (candidate.text) {
        caption = candidate.text.trim();
      } else {
        throw new Error(`Unexpected response format. finishReason: ${candidate.finishReason}. Response: ${JSON.stringify(captionData, null, 2)}`);
      }
    } else {
      throw new Error(`No candidates in response. Response: ${JSON.stringify(captionData, null, 2)}`);
    }
    
    if (!caption) {
      throw new Error('Empty caption generated. finishReason may indicate an issue. API response: ' + JSON.stringify(captionData, null, 2));
    }

    // Limit to 150 characters
    if (caption.length > 150) {
      caption = caption.substring(0, 147) + '...';
    }

    // Generate image using Pollinations.ai (no API key needed)
    const imagePrompt = `A funny meme image that visually represents: "${caption}". Make it suitable for text overlay, with a clear focal point, humorous scene, and meme-style aesthetic.`;
    const encodedPrompt = encodeURIComponent(imagePrompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${Date.now()}`;

    res.json({ caption, imageUrl });
  } catch (error) {
    console.error('Error generating meme:', error);
    res.status(500).json({ 
      error: 'Failed to generate meme',
      message: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

