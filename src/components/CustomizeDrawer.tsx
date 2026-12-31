import { useEffect, useState } from 'react';
import { Check, Copy, Link2, RotateCcw, X } from 'lucide-react';
import { KeepsakeConfig } from '../types/keepsake';
import { encodeGiftLink } from '../utils/shareCodec';

interface CustomizeDrawerProps {
  open: boolean;
  config: KeepsakeConfig;
  onClose: () => void;
  onSave: (next: KeepsakeConfig) => void;
  onResetAll: () => void;
}

export function CustomizeDrawer({
  open,
  config,
  onClose,
  onSave,
  onResetAll,
}: CustomizeDrawerProps) {
  const [draft, setDraft] = useState<KeepsakeConfig>(config);
  const [copiedType, setCopiedType] = useState<'link' | 'message' | null>(null);

  useEffect(() => {
    setDraft(config);
  }, [config, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const update = <K extends keyof KeepsakeConfig>(key: K, value: KeepsakeConfig[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const cleaned: KeepsakeConfig = {
      ...draft,
      language: 'english',
      bestieName: draft.bestieName.trim() || 'My Bestie',
      senderName: draft.senderName.trim() || 'Your Bestie',
      nickname: draft.nickname.trim() || 'Sweet Soul',
    };
    onSave(cleaned);
    return cleaned;
  };

  const copyShareLink = async () => {
    const saved = handleSave();
    const link = encodeGiftLink(saved);
    try {
      await navigator.clipboard.writeText(link);
      setCopiedType('link');
      window.setTimeout(() => setCopiedType(null), 2600);
    } catch {
      setCopiedType(null);
    }
  };

  const copyFullMessage = async () => {
    const saved = handleSave();
    const link = encodeGiftLink(saved);
    const msg =
      saved.language === 'hinglish'
        ? `Hey ${saved.bestieName}! Maine sirf tumhare liye aik chhota sa New Year 2027 surprise banaya hai. Pehle sound on karna, phir wax seal tod kar kholna: ${link}`
        : `Hey ${saved.bestieName}! I made a little New Year 2027 keepsake just for you. Turn sound on and tap the wax seal to open it: ${link}`;
    try {
      await navigator.clipboard.writeText(msg);
      setCopiedType('message');
      window.setTimeout(() => setCopiedType(null), 2600);
    } catch {
      setCopiedType(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[#2C1E2D]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#EADCE1] bg-[#FCF8F9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EADCE1] bg-white px-6 py-4">
          <div>
            <h2 id="customize-title" className="font-display text-xl font-semibold text-[#3A262E]">
              Personalize & Share
            </h2>
            <p className="text-xs text-[#765D67]">
              Changes pack directly into your private share link.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customize drawer"
            className="rounded-lg p-2 text-[#765D67] hover:bg-[#F6EDF0] hover:text-[#3A262E] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="bestie-name" className="block text-xs font-medium text-[#765D67] mb-1.5">
                Bestie&apos;s name
              </label>
              <input
                id="bestie-name"
                type="text"
                maxLength={40}
                value={draft.bestieName}
                onChange={(e) => update('bestieName', e.target.value)}
                className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
              />
            </div>

            <div>
              <label htmlFor="sender-name" className="block text-xs font-medium text-[#765D67] mb-1.5">
                Your name
              </label>
              <input
                id="sender-name"
                type="text"
                maxLength={40}
                value={draft.senderName}
                onChange={(e) => update('senderName', e.target.value)}
                className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
              />
            </div>
          </div>

          <div>
            <label htmlFor="bestie-nickname" className="block text-xs font-medium text-[#765D67] mb-1.5">
              Cute nickname
            </label>
            <input
              id="bestie-nickname"
              type="text"
              maxLength={36}
              value={draft.nickname}
              onChange={(e) => update('nickname', e.target.value)}
              placeholder="e.g. Sunshine, Bestie, Soul Sister"
              className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
            />
          </div>

          <div>
            <label htmlFor="inside-joke" className="block text-xs font-medium text-[#765D67] mb-1.5">
              Favorite inside joke (shown under hero)
            </label>
            <input
              id="inside-joke"
              type="text"
              maxLength={120}
              value={draft.insideJoke}
              onChange={(e) => update('insideJoke', e.target.value)}
              className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
            />
          </div>

          <div>
            <label htmlFor="golden-title" className="block text-xs font-medium text-[#765D67] mb-1.5">
              Scratch-off surprise title
            </label>
            <input
              id="golden-title"
              type="text"
              maxLength={80}
              value={draft.goldenSurpriseTitle}
              onChange={(e) => update('goldenSurpriseTitle', e.target.value)}
              className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
            />
          </div>

          <div>
            <label htmlFor="golden-detail" className="block text-xs font-medium text-[#765D67] mb-1.5">
              Scratch-off surprise details
            </label>
            <textarea
              id="golden-detail"
              rows={2}
              maxLength={220}
              value={draft.goldenSurpriseDetail}
              onChange={(e) => update('goldenSurpriseDetail', e.target.value)}
              className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
            />
          </div>

          <div>
            <label htmlFor="custom-jar-note" className="block text-xs font-medium text-[#765D67] mb-1.5">
              Extra secret compliment note for the jar (optional)
            </label>
            <input
              id="custom-jar-note"
              type="text"
              maxLength={180}
              value={draft.customJarNote}
              onChange={(e) => update('customJarNote', e.target.value)}
              placeholder="Add one note only you two understand..."
              className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2 text-sm text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
            />
          </div>

          <div>
            <label htmlFor="custom-letter" className="block text-xs font-medium text-[#765D67] mb-1.5">
              Custom secret letter (leave empty to use ours)
            </label>
            <textarea
              id="custom-letter"
              rows={5}
              maxLength={1400}
              value={draft.customLetter}
              onChange={(e) => update('customLetter', e.target.value)}
              placeholder="Write your own heartfelt message here..."
              className="w-full rounded-lg border border-[#EADCE1] bg-white px-3 py-2.5 text-sm leading-relaxed text-[#3A262E] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/15"
            />
          </div>

          <div className="pt-2 border-t border-[#EADCE1]">
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#765D67] hover:text-[#C83E62] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Re-seal envelopes & reset progress
            </button>
          </div>
        </div>

        <div className="border-t border-[#EADCE1] bg-white px-6 py-4 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={copyShareLink}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#C83E62] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] cursor-pointer"
            >
              {copiedType === 'link' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                  Copy Link
                </>
              )}
            </button>

            <button
              type="button"
              onClick={copyFullMessage}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#EADCE1] bg-[#FCF8F9] px-4 py-2.5 text-sm font-medium text-[#3A262E] transition-colors hover:bg-[#F6EDF0] cursor-pointer"
            >
              {copiedType === 'message' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Message Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Invite Text
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              handleSave();
              onClose();
            }}
            className="w-full rounded-lg py-2 text-xs font-medium text-[#765D67] hover:bg-[#F6EDF0] hover:text-[#3A262E] transition-colors cursor-pointer"
          >
            Save & preview gift
          </button>
        </div>
      </div>
    </div>
  );
}
