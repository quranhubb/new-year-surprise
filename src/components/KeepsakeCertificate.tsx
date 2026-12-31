import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { LanguageMode } from '../types/keepsake';

interface KeepsakeCertificateProps {
  bestieName: string;
  senderName: string;
  nickname: string;
  language: LanguageMode;
}

export function KeepsakeCertificate({
  bestieName,
  senderName,
  nickname,
  language,
}: KeepsakeCertificateProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyReply = async () => {
    const text =
      language === 'hinglish'
        ? `Aww maine tumhara 2027 Keepsake khola!! Literally itna cute hai 😭💖 Pakka promise hum 2027 mein bhi forever besties hain — ab chai aur cake date kab? — ${bestieName}`
        : `I just opened your 2027 Keepsake and it is the sweetest thing ever. Official forever-bestie contract signed for 2027! When is our chai & dessert date? — ${bestieName}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="animate-seal-open mt-8">
      <div
        id="bestie-certificate"
        className="mx-auto max-w-2xl rounded-2xl border border-[#DFC5CE] bg-[#FFFCFD] p-8 sm:p-10 text-center shadow-[0_18px_48px_-28px_rgba(58,38,46,0.28)]"
      >
        <p className="text-xs font-medium text-[#B88A44]">
          Official Keepsake Certificate · Edition 2027
        </p>

        <h4 className="font-display mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E]">
          Bestie Forever Agreement
        </h4>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#765D67]">
          {language === 'hinglish'
            ? 'Yeh certificate officially prove karta hai ke aane wale pooray 2027 mein:'
            : 'This certificate officially confirms that for all 365 days of 2027:'}
        </p>

        <p className="font-display mt-5 text-2xl sm:text-3xl italic text-[#C83E62]">
          {bestieName}
        </p>
        <p className="mt-1 text-xs text-[#765D67]">
          {nickname} · {language === 'hinglish' ? 'Certified Favorite Human' : 'Certified Favorite Human'}
        </p>

        <div className="mx-auto my-6 h-px max-w-xs bg-[#EADCE1]" />

        <p className="mx-auto max-w-md text-sm leading-relaxed text-[#3A262E]">
          {language === 'hinglish'
            ? 'Ko unlimited chai dates, 18-minute voice notes, bina judge kiye support, aur har mushkil waqt mein full cheerleading ki lifetime guarantee di jaati hai.'
            : 'Is entitled to unlimited cozy catch-ups, priority listening for late-night voice notes, zero-judgment comfort, and loud celebration for every single win.'}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#F1E6EA] pt-6 text-xs text-[#765D67]">
          <div>
            <p className="font-display text-lg italic text-[#3A262E]">{senderName}</p>
            <p className="mt-1">Signed with love</p>
          </div>
          <div>
            <p className="font-display text-lg italic text-[#3A262E]">{bestieName}</p>
            <p className="mt-1">
              <span className="font-mono tabular-nums">31 Dec 2026</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopyReply}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#C83E62] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              {language === 'hinglish' ? 'Reply Copy Ho Gaya!' : 'Reply Copied!'}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              {language === 'hinglish' ? 'Copy Cute Reply' : 'Copy Cute Reply'}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#EADCE1] bg-white px-5 py-2.5 text-sm font-medium text-[#3A262E] transition-colors hover:bg-[#F6EDF0] cursor-pointer"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print Certificate
        </button>
      </div>
    </div>
  );
}
