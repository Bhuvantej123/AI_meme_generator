import { Card } from "./ui/card";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Download, Heart } from "lucide-react";
import { Button } from "./ui/button";

interface MemePreviewProps {
  imageUrl: string;
  caption: string;
}

export function MemePreview({ imageUrl, caption }: MemePreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="overflow-hidden bg-gradient-to-br from-purple-900/40 via-pink-900/40 to-blue-900/40 backdrop-blur-xl border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:border-purple-400/50 transition-all duration-300">
        <div className="p-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
          <div className="bg-black/60 p-6">
            <div className="relative aspect-square w-full rounded-lg overflow-hidden mb-4">
              <ImageWithFallback
                src={imageUrl}
                alt="Generated meme"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white text-center text-2xl drop-shadow-lg [text-shadow:_2px_2px_4px_rgb(0_0_0_/_80%)]">
                  {caption}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Button
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20"
              >
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
