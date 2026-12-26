import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Volume2, RotateCcw, Star, Play } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { getStoryDeckForPack, StoryCard } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX, speakText } from '../utils/sound';

interface StoryBuilderGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onComplete: (stars: number) => void;
}

export const StoryBuilderGame: React.FC<StoryBuilderGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  voiceEnabled,
  onComplete,
}) => {
  const neededCards = level === 'basic' ? 3 : 4;
  const deck = getStoryDeckForPack(variantSeed);
  const [chosenCards, setChosenCards] = useState<StoryCard[]>([]);
  const [isTelling, setIsTelling] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [tellDone, setTellDone] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  useEffect(() => {
    setChosenCards([]);
    setIsTelling(false);
    setIsRecording(false);
    setTellDone(false);
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }
  }, [puzzleId, variantSeed, level]);

  const handleToggleCard = (card: StoryCard) => {
    soundFX.tap(soundEnabled);
    const exists = chosenCards.some((c) => c.id === card.id);
    if (exists) {
      setChosenCards((prev) => prev.filter((c) => c.id !== card.id));
    } else if (chosenCards.length < neededCards) {
      setChosenCards((prev) => [...prev, card]);
    }
  };

  const fullStoryText =
    chosenCards.length === neededCards
      ? `${deck.opener} ${chosenCards.map((c) => c.sentence).join(' ')} ${deck.ending}`
      : '';

  const handleReadStory = () => {
    if (!fullStoryText) return;
    speakText(fullStoryText, true);
  };

  const handleStartTellStory = async () => {
    soundFX.tap(soundEnabled);
    setIsTelling(true);
    setTellDone(false);

    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        chunksRef.current = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          setRecordedUrl(url);
          stream.getTracks().forEach((t) => t.stop());
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
        setIsRecording(true);
      } catch {
        setIsRecording(false);
      }
    }
  };

  const handleFinishTellStory = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
    setIsTelling(false);
    setTellDone(true);
    soundFX.success(soundEnabled);
  };

  const handlePlayRecording = () => {
    if (!recordedUrl) return;
    const audio = new Audio(recordedUrl);
    audio.play().catch(() => {});
  };

  const handleCompleteStory = () => {
    soundFX.win(soundEnabled);
    if (voiceEnabled) {
      speakText('Wonderful storytelling!', voiceEnabled);
    }
    onComplete(3);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-yellow-50 border-2 border-yellow-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-bold text-slate-800">
            {deck.title} · Pick {neededCards} pictures ({chosenCards.length}/{neededCards})
          </p>
          {chosenCards.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundFX.tap(soundEnabled);
                setChosenCards([]);
                setIsTelling(false);
                setTellDone(false);
              }}
              className="min-h-[36px] px-2.5 rounded-xl bg-white text-slate-700 text-xs font-bold flex items-center gap-1 border border-yellow-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {Array.from({ length: neededCards }, (_, idx) => {
            const card = chosenCards[idx];
            return (
              <div
                key={idx}
                className={`w-full min-w-0 aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-1.5 ${
                  card
                    ? 'bg-white border-emerald-400 shadow-sm'
                    : 'bg-white/60 border-dashed border-amber-300'
                }`}
              >
                {card ? (
                  <button
                    type="button"
                    onClick={() => handleToggleCard(card)}
                    className="w-full h-full flex flex-col items-center justify-center"
                  >
                    <KidIllustration
                      name={card.illustration}
                      className="w-12 h-12 rounded-xl bg-white p-0.5 shadow-xs"
                    />
                    <span className="mt-1 text-[11px] font-bold text-slate-800 leading-tight">
                      {idx + 1}. {card.title}
                    </span>
                  </button>
                ) : (
                  <span className="text-xs font-bold text-amber-600">Step {idx + 1}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {chosenCards.length < neededCards && (
        <div className="grid grid-cols-3 gap-2.5">
          {deck.cards.map((card) => {
            const orderIdx = chosenCards.findIndex((c) => c.id === card.id);
            const selected = orderIdx !== -1;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleToggleCard(card)}
                className={`tap-bounce w-full h-full min-w-0 rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center gap-1.5 transition-all ${
                  selected
                    ? 'bg-emerald-50 border-emerald-400 shadow-sm'
                    : 'bg-sky-50 border-sky-200 hover:border-sky-400'
                }`}
              >
                <KidIllustration
                  name={card.illustration}
                  className="w-16 h-16 rounded-2xl bg-white p-1 shadow-xs"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-900">{card.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {chosenCards.length === neededCards && (
        <div className="rounded-3xl bg-sky-50 border-2 border-sky-300 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-slate-900">Your Picture Story!</h3>
            <button
              type="button"
              onClick={handleReadStory}
              className="tap-bounce min-h-[44px] px-3.5 rounded-xl bg-white border-2 border-sky-300 text-sky-900 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-100"
            >
              <Volume2 className="w-4 h-4" />
              <span>Read Aloud</span>
            </button>
          </div>

          <div className="rounded-2xl bg-white p-4 border border-sky-200 space-y-2 text-base text-slate-800 leading-relaxed">
            <p className="font-bold text-sky-800">{deck.opener}</p>
            {chosenCards.map((c, idx) => (
              <p key={c.id}>
                <span className="font-bold text-emerald-700">{idx + 1}.</span> {c.sentence}
              </p>
            ))}
            <p className="font-bold text-amber-700">{deck.ending}</p>
          </div>

          {!isTelling ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleStartTellStory}
                className="tap-bounce flex-1 min-h-[48px] px-5 rounded-2xl bg-yellow-400 text-slate-950 font-bold text-base flex items-center justify-center gap-2 hover:bg-yellow-300 shadow-sm"
              >
                <Mic className="w-5 h-5" />
                <span>Tell your story</span>
              </button>

              {recordedUrl && (
                <button
                  type="button"
                  onClick={handlePlayRecording}
                  className="tap-bounce min-h-[48px] px-5 rounded-2xl bg-white border-2 border-sky-300 text-sky-900 font-bold text-base flex items-center justify-center gap-2 hover:bg-sky-100"
                >
                  <Play className="w-5 h-5" />
                  <span>Hear My Voice</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCompleteStory}
                className="tap-bounce min-h-[48px] px-5 rounded-2xl bg-emerald-400 text-slate-950 font-bold text-base flex items-center justify-center gap-2 hover:bg-emerald-300 shadow-sm"
              >
                <Star className="w-5 h-5 fill-slate-950" />
                <span>{tellDone ? 'Collect Stars!' : 'Finish Story'}</span>
              </button>
            </div>
          ) : (
            <div className="rounded-2xl bg-yellow-100 border-2 border-yellow-400 p-4 text-center space-y-3">
              <p className="text-base font-bold text-slate-900">
                Tell your story in your own words! Look at your pictures and use your big storyteller voice.
              </p>
              <button
                type="button"
                onClick={handleFinishTellStory}
                className="tap-bounce min-h-[48px] px-6 rounded-2xl bg-rose-500 text-white font-bold inline-flex items-center gap-2 hover:bg-rose-400"
              >
                <Square className="w-4 h-4 fill-white" />
                <span>Done Telling My Story</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
