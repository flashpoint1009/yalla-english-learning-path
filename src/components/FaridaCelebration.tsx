import { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import farida from "@/assets/farida-welcome.png.asset.json";
import { assetUrl } from "@/lib/assetUrl";

type Props = { visible: boolean; arabic: boolean; onClose: () => void };

export default function FaridaCelebration({ visible, arabic, onClose }: Props) {
  useEffect(() => {
    if (!visible) return;
    const timeout = window.setTimeout(onClose, 4500);
    return () => window.clearTimeout(timeout);
  }, [visible, onClose]);

  if (!visible) return null;
  return (
    <div className="celebration" data-testid="farida-celebration">
      <div className="celebration-confetti" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ left: `${(i * 17) % 100}%`, animationDelay: `${(i % 6) * .18}s` }} />)}
      </div>
      <div className="celebration-portrait"><img src={assetUrl(farida.url)} alt="" /></div>
      <div className="celebration-bubble" role="status" aria-live="polite">
        <Button variant="ghost" size="icon" onClick={onClose} aria-label={arabic ? "اقفل الاحتفال" : "Dismiss celebration"} className="pointer-events-auto absolute end-0 top-0 h-7 w-7 text-muted-foreground"><X size={14} /></Button>
        <p className="text-xl font-semibold">{arabic ? "برافو عليك! 🎉" : "You nailed it! 🎉"}</p>
        <p className="mt-1 text-xs leading-5">{arabic ? "إجابة صح! أنا فخورة بيك" : "Correct! I’m so proud of you"}</p>
      </div>
    </div>
  );
}