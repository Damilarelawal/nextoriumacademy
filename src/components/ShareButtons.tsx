import { MessageCircle, Linkedin, Twitter, Link2, Check } from "lucide-react";
import { useState } from "react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

const ShareButtons = ({ title, url }: ShareButtonsProps) => {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buttons = [
    { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encoded}`, color: "hover:text-green-500" },
    { icon: Linkedin, label: "LinkedIn", href: `https://linkedin.com/sharing/share-offsite/?url=${encoded}`, color: "hover:text-blue-600" },
    { icon: Twitter, label: "X", href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encoded}`, color: "hover:text-foreground" },
  ];

  return (
    <div className="flex items-center gap-1">
      {buttons.map(b => (
        <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer"
          className={`p-2 rounded-full text-muted-foreground ${b.color} transition-colors`} title={`Share on ${b.label}`}>
          <b.icon className="w-4 h-4" />
        </a>
      ))}
      <button onClick={copy} className="p-2 rounded-full text-muted-foreground hover:text-accent transition-colors" title="Copy link">
        {copied ? <Check className="w-4 h-4 text-accent" /> : <Link2 className="w-4 h-4" />}
      </button>
    </div>
  );
};

export default ShareButtons;
