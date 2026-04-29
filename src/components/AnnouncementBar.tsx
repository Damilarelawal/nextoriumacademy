import { X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const AnnouncementBar = () => {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="relative bg-primary text-primary-foreground text-sm py-2.5 px-4">
      <div className="container-wide mx-auto flex items-center justify-center gap-2 flex-wrap text-center">
        <Sparkles className="w-4 h-4 text-gold shrink-0" />
        <span className="font-medium">
          Launch Offer: Enroll now and your <strong>first 2 weeks are free!</strong>
        </span>
        <Link
          to="/contact"
          className="ml-2 inline-flex items-center px-3 py-0.5 rounded-full bg-gold text-gold-foreground text-xs font-bold hover:opacity-90 transition-opacity animate-pulse-glow"
        >
          <Sparkles className="w-3 h-3 mr-1 animate-spin-slow" />
          Claim Offer
        </Link>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity"
        aria-label="Close announcement"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default AnnouncementBar;
