import { useState, useRef, useCallback, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticleTTSProps {
  text: string;
}

const ArticleTTS = ({ text }: ArticleTTSProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [speed, setSpeed] = useState(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const cleanText = text.replace(/[#>*_`\[\]()]/g, "").replace(/\n{2,}/g, ". ");

  // Stop TTS on unmount (navigation away)
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speak = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = speed;
    utterance.onend = () => setIsPlaying(false);
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsOpen(true);
  }, [cleanText, speed]);

  const togglePlay = () => {
    if (!("speechSynthesis" in window)) return;
    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
    } else {
      speak();
    }
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsOpen(false);
  };

  const skipForward = () => { stop(); speak(); };
  const skipBack = () => { stop(); speak(); };

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
    if (isPlaying) { stop(); setTimeout(() => speak(), 100); }
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={() => { setIsOpen(true); speak(); }}
        className="gap-2 rounded-full border-accent/30 hover:border-accent text-accent hover:text-accent"
      >
        <Volume2 className="w-4 h-4" />
        Listen to this article
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 shadow-sm">
      <button onClick={skipBack} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
        <SkipBack className="w-4 h-4" />
      </button>
      <button onClick={togglePlay} className="p-2 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
      <button onClick={skipForward} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
        <SkipForward className="w-4 h-4" />
      </button>
      <button onClick={cycleSpeed} className="text-xs font-semibold text-muted-foreground hover:text-foreground px-2 py-1 rounded-md transition-colors">
        {speed}x
      </button>
      <button onClick={stop} className="p-1 text-muted-foreground hover:text-destructive transition-colors ml-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ArticleTTS;
