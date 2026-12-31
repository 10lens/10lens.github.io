import { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { SITE } from "../../lib/asset";
import { shareExperience } from "../../lib/share";

interface ShareButtonProps {
  onNotify: (message: string) => void;
}

/** Share via Web Share API, falling back to copying the link. */
export function ShareButton({ onNotify }: ShareButtonProps) {
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleShare = async () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const result = await shareExperience({
      title: SITE.shareTitle,
      text: SITE.shareText,
      url: window.location.href.split("#")[0],
    });

    if (result === "copied") {
      onNotify("Link copied — share this moment.");
      setDone(true);
    } else if (result === "shared") {
      onNotify("Thank you for sharing this moment.");
      setDone(true);
    } else if (result === "failed") {
      onNotify("Could not copy automatically — please copy the address bar link.");
    }

    if (result === "copied" || result === "shared") {
      timerRef.current = window.setTimeout(() => setDone(false), 2200);
    }
  };

  return (
    <button type="button" className="pill pill--outline" onClick={handleShare}>
      {done ? <Check size={15} strokeWidth={1.8} /> : <Share2 size={14} strokeWidth={1.6} />}
      <span>{done ? "Shared" : "Share this moment"}</span>
    </button>
  );
}
