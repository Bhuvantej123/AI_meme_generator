import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { MemePreview } from "./components/MemePreview";
import { MemeGallery } from "./components/MemeGallery";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Sparkles, Zap } from "lucide-react";

export default function App() {
  const [topic, setTopic] = useState("");
  const [currentMeme, setCurrentMeme] = useState<{
    imageUrl: string;
    caption: string;
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock meme history
  const [memeHistory] = useState([
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1605706275526-ded7b77e5e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMGNhdCUyMG1lbWV8ZW58MXx8fHwxNzYyMDczODA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      caption: "When you realize it's only Tuesday",
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1738091039939-81072281833d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJwcmlzZWQlMjBkb2d8ZW58MXx8fHwxNzYyMDczODA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      caption: "When your code actually works first try",
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1690659958532-ec0d8dadb530?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNvZmZlZXxlbnwxfHx8fDE3NjIwNzM4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      caption: "Coffee: because adulting is hard",
    },
    {
      id: 4,
      imageUrl: "https://images.unsplash.com/photo-1501848055256-c05f5545c9c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjIwNzM4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      caption: "Debugging: 90% Googling, 10% crying",
    },
    {
      id: 5,
      imageUrl: "https://images.unsplash.com/photo-1616036740257-9449ea1f6605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBiZWFjaHxlbnwxfHx8fDE3NjIwNzM4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      caption: "Friday at 5pm feeling",
    },
    {
      id: 6,
      imageUrl: "https://images.unsplash.com/photo-1646319314076-7728c10cfbc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlc3NlZCUyMG9mZmljZXxlbnwxfHx8fDE3NjIwNzM4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      caption: "Monday morning energy",
    },
  ]);

  const generateMeme = () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const randomMeme = memeHistory[Math.floor(Math.random() * memeHistory.length)];
      const caption = topic || "When life gives you lemons...";
      
      setCurrentMeme({
        imageUrl: randomMeme.imageUrl,
        caption: caption,
      });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 dark">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              😂 MemeMind
            </h1>
            <div className="text-3xl sm:text-4xl mb-4">AI Meme Generator</div>
            <p className="text-xl text-gray-300 mb-12">
              Where AI meets your sense of humor ✨
            </p>
          </motion.div>

          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20">
              <div className="mb-6">
                <label className="block text-left mb-3 text-gray-300">
                  <Sparkles className="inline w-4 h-4 mr-2 text-pink-400" />
                  Enter your meme idea
                </label>
                <Input
                  type="text"
                  placeholder="e.g., When your code finally runs..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-14 bg-black/40 border-2 border-purple-500/40 focus:border-pink-500 text-white placeholder:text-gray-500 rounded-xl transition-all duration-300"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !isGenerating) {
                      generateMeme();
                    }
                  }}
                />
              </div>
              <Button
                onClick={generateMeme}
                disabled={isGenerating}
                className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 shadow-xl shadow-purple-500/50 hover:shadow-purple-500/80 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-purple-400/30"
              >
                {isGenerating ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Sparkles className="w-5 h-5" />
                    </motion.div>
                    Generating Magic...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    Generate Meme
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Preview Section */}
      {currentMeme && (
        <div className="relative py-12 px-4 sm:px-6 lg:px-8">
          <MemePreview imageUrl={currentMeme.imageUrl} caption={currentMeme.caption} />
        </div>
      )}

      {/* Gallery Section */}
      <div className="relative py-12">
        <MemeGallery memes={memeHistory} />
      </div>

      {/* Footer */}
      <div className="relative text-center py-8 text-gray-500 border-t border-purple-500/20">
        <p>Made with 💜 by MemeMind AI • Powered by pure imagination</p>
      </div>
    </div>
  );
}
