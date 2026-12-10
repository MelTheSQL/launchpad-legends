import React, { useState } from 'react';
import type { LangCode } from '../types/app';

export interface SwaGameProps {
  lang?: LangCode | string;
  t?: Record<string, string>;
  onSaveGameScore?: (payload: {
    gameName: string;
    score: number;
    level: number;
  }) => void;
}

interface ManifestData {
  boxes: number;
  ovs: number;
  jiffies: number;
  targetCarts: number;
}

interface SwaLocale {
  title: string;
  stageLoadTitle: string;
  boxesLabel: string;
  ovsLabel: string;
  jiffiesLabel: string;
  questionLabel: string;
  submitGuess: string;
  defaultPrompt: string;
  invalidGuess: string;
  spotOn: string;
  almost: string;
  miss: string;
  streakSaved: string;
  roundPrefix: string;
  scorePrefix: string;
}

const SWA_I18N: Record<string, SwaLocale> = {
  en: {
    title: 'SWA is Here!',
    stageLoadTitle: 'Current Stage Load:',
    boxesLabel: 'Boxes:',
    ovsLabel: 'Oversize (OVs):',
    jiffiesLabel: 'Jiffies:',
    questionLabel: 'HOW MANY CARTS DO WE NEED?',
    submitGuess: 'Submit Guess',
    defaultPrompt:
      'Review the manifest and enter your cart estimate to start!',
    invalidGuess:
      'Please enter a valid number of carts before submitting.',
    spotOn: '🎯 Spot on! Exactly {target} carts required. (+100 pts)',
    almost:
      '⚠️ Almost! So close! You guessed {guess}, but it needed {target} carts. (+50 pts)',
    miss: '❌ A swing and a miss! You guessed {guess}, but the actual requirement was {target} carts.',
    streakSaved: ' Streak saved: {score} pts!',
    roundPrefix: 'Round',
    scorePrefix: 'Score',
  },
  es: {
    title: '¡SWA está aquí!',
    stageLoadTitle: 'Carga actual en rampa:',
    boxesLabel: 'Cajas:',
    ovsLabel: 'Sobredimensionados (OVs):',
    jiffiesLabel: 'Jiffies:',
    questionLabel: '¿CUÁNTOS CARROS NECESITAMOS?',
    submitGuess: 'Enviar cálculo',
    defaultPrompt:
      'Revisa el manifiesto y escribe tu estimación de carros para empezar.',
    invalidGuess:
      'Ingresa un número válido de carros antes de enviar.',
    spotOn: '🎯 ¡Exacto! Se necesitaban {target} carros. (+100 pts)',
    almost:
      '⚠️ ¡Casi! ¡Muy cerca! Adivinaste {guess}, pero se necesitaban {target} carros. (+50 pts)',
    miss: '❌ ¡Fallaste! Adivinaste {guess}, pero el requisito real era de {target} carros.',
    streakSaved: ' ¡Racha guardada: {score} pts!',
    roundPrefix: 'Ronda',
    scorePrefix: 'Puntos',
  },
  fr: {
    title: 'SWA est là !',
    stageLoadTitle: 'Charge actuelle sur le quai :',
    boxesLabel: 'Cartons :',
    ovsLabel: 'Hors format (OVs) :',
    jiffiesLabel: 'Jiffies :',
    questionLabel: 'COMBIEN DE CHARIOTS FAUT-IL ?',
    submitGuess: 'Valider',
    defaultPrompt:
      'Consultez le manifeste et saisissez votre estimation de chariots pour commencer !',
    invalidGuess:
      'Veuillez saisir un nombre valide de chariots avant de valider.',
    spotOn: '🎯 Pile poil ! Il fallait exactement {target} chariots. (+100 pts)',
    almost:
      '⚠️ Presque ! Très proche ! Vous avez estimé {guess}, mais il fallait {target} chariots. (+50 pts)',
    miss: '❌ Raté ! Vous avez estimé {guess}, mais le besoin réel était de {target} chariots.',
    streakSaved: ' Série enregistrée : {score} pts !',
    roundPrefix: 'Manche',
    scorePrefix: 'Score',
  },
  ht: {
    title: 'SWA La!',
    stageLoadTitle: 'Chaj Aktyèl sou Platfòm nan:',
    boxesLabel: 'Bwat:',
    ovsLabel: 'Gwo Pakè (OVs):',
    jiffiesLabel: 'Jiffies:',
    questionLabel: 'KONBYEN CHARYO NOU BEZWEN?',
    submitGuess: 'Voye Estimasyon',
    defaultPrompt:
      'Gade manifest la epi antre estimasyon charyo ou pou kòmanse!',
    invalidGuess:
      'Tanpri antre yon nimewo charyo ki valid anvan ou soumèt.',
    spotOn: '🎯 Egzakteman! Li te bezwen {target} charyo. (+100 pts)',
    almost:
      '⚠️ Preske! Ou te devine {guess}, men li te bezwen {target} charyo. (+50 pts)',
    miss: '❌ Ou rate l! Ou te devine {guess}, men bezwen reyèl la te {target} charyo.',
    streakSaved: ' Seri sove: {score} pts!',
    roundPrefix: 'Won',
    scorePrefix: 'Nòt',
  },
  hi: {
    title: 'SWA आ गया!',
    stageLoadTitle: 'वर्तमान स्टेज लोड:',
    boxesLabel: 'बॉक्स:',
    ovsLabel: 'ओवरसाइज़ (OVs):',
    jiffiesLabel: 'जिफ़ीज़:',
    questionLabel: 'हमें कितने कार्ट्स चाहिए?',
    submitGuess: 'अनुमान भेजें',
    defaultPrompt:
      'मैनिफ़ेस्ट देखें और शुरू करने के लिए कार्ट का अनुमान दर्ज करें!',
    invalidGuess:
      'सबमिट करने से पहले कृपया कार्ट्स की सही संख्या दर्ज करें।',
    spotOn: '🎯 बिल्कुल सही! ठीक {target} कार्ट्स की ज़रूरत थी। (+100 pts)',
    almost:
      '⚠️ लगभग! बहुत करीब! आपने {guess} बताया, लेकिन {target} कार्ट्स चाहिए थे। (+50 pts)',
    miss: '❌ चूक गए! आपने {guess} बताया, लेकिन असली ज़रूरत {target} कार्ट्स की थी।',
    streakSaved: ' स्ट्रीक सुरक्षित: {score} pts!',
    roundPrefix: 'राउंड',
    scorePrefix: 'स्कोर',
  },
  ur: {
    title: 'SWA آ گیا!',
    stageLoadTitle: 'موجودہ اسٹیج لوڈ:',
    boxesLabel: 'باکسز:',
    ovsLabel: 'اوور سائز (OVs):',
    jiffiesLabel: 'جفیز:',
    questionLabel: 'ہمیں کتنے کارٹس درکار ہیں؟',
    submitGuess: 'اندازہ جمع کریں',
    defaultPrompt:
      'مینی فیسٹ دیکھیں اور شروع کرنے کے لیے کارٹس کا اندازہ درج کریں!',
    invalidGuess:
      'جمع کرانے سے پہلے براہِ کرم کارٹس کی درست تعداد درج کریں۔',
    spotOn: '🎯 بالکل درست! ٹھیک {target} کارٹس درکار تھے۔ (+100 pts)',
    almost:
      '⚠️ تقریباً! بہت قریب! آپ نے {guess} کہا، لیکن {target} کارٹس درکار تھے۔ (+50 pts)',
    miss: '❌ چوک گئے! آپ نے {guess} کہا، لیکن اصل ضرورت {target} کارٹس کی تھی۔',
    streakSaved: ' سلسلہ محفوظ: {score} pts!',
    roundPrefix: 'راؤنڈ',
    scorePrefix: 'اسکور',
  },
};

function generateManifest(): ManifestData {
  const boxes = Math.floor(Math.random() * 80) + 20; // 20 to 100 boxes
  const ovs = Math.floor(Math.random() * 15) + 5; // 5 to 20 OVs
  const jiffies = Math.floor(Math.random() * 60) + 10; // 10 to 70 jiffies

  // Standard Staging Capacity Ratio: ~35 boxes/cart, ~10 OVs/cart, ~100 jiffies/cart
  const targetCarts = Math.max(
    1,
    Math.ceil(boxes / 35 + ovs / 10 + jiffies / 100)
  );

  return { boxes, ovs, jiffies, targetCarts };
}

export const SwaIsHereGame: React.FC<SwaGameProps> = ({
  lang = 'en',
  t = {},
  onSaveGameScore,
}) => {
  const baseLocale = SWA_I18N[lang] || SWA_I18N.en;

  const [roundData, setRoundData] = useState<ManifestData>(() =>
    generateManifest()
  );
  const [score, setScore] = useState<number>(0);
  const [round, setRound] = useState<number>(1);
  const [guessInput, setGuessInput] = useState<string>('0');
  const [feedback, setFeedback] = useState<string>(
    t.cartDefaultPrompt || baseLocale.defaultPrompt
  );
  const [feedbackStatus, setFeedbackStatus] = useState<
    'idle' | 'exact' | 'close' | 'miss' | 'error'
  >('idle');

  const handleSubmitGuess = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const userGuess = parseInt(guessInput, 10);
    const invalidMsg = t.cartInvalidGuess || baseLocale.invalidGuess;

    if (Number.isNaN(userGuess) || userGuess < 0) {
      setFeedback(invalidMsg);
      setFeedbackStatus('error');
      return;
    }

    const target = roundData.targetCarts;
    const difference = Math.abs(userGuess - target);

    if (difference === 0) {
      const nextScore = score + 100;
      const msg = (t.cartSpotOn || baseLocale.spotOn).replace(
        '{target}',
        String(target)
      );
      setScore(nextScore);
      setRound((r) => r + 1);
      setFeedback(msg);
      setFeedbackStatus('exact');
      setRoundData(generateManifest());
      return;
    }

    if (difference === 1) {
      const nextScore = score + 50;
      const msg = (t.cartAlmost || baseLocale.almost)
        .replace('{guess}', String(userGuess))
        .replace('{target}', String(target));
      setScore(nextScore);
      setRound((r) => r + 1);
      setFeedback(msg);
      setFeedbackStatus('close');
      setRoundData(generateManifest());
      return;
    }

    const baseMiss = (t.cartMiss || baseLocale.miss)
      .replace('{guess}', String(userGuess))
      .replace('{target}', String(target));
    const streakMsg =
      score > 0
        ? (t.cartStreakSaved || baseLocale.streakSaved).replace(
            '{score}',
            String(score)
          )
        : '';

    if (score > 0 && onSaveGameScore) {
      onSaveGameScore({
        gameName: 'SWA is Here!',
        score,
        level: round,
      });
    }

    setScore(0);
    setRound(1);
    setFeedback(`${baseMiss}${streakMsg}`);
    setFeedbackStatus('miss');
    setRoundData(generateManifest());
  };

  const feedbackColor =
    feedbackStatus === 'exact'
      ? '#4ade80'
      : feedbackStatus === 'close'
        ? '#facc15'
        : feedbackStatus === 'miss' || feedbackStatus === 'error'
          ? '#f87171'
          : '#facc15';

  return (
    <div
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      style={{
        backgroundColor: '#050608',
        color: '#f8fafc',
        border: '1.5px solid #27272a',
        borderRadius: 12,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Top Score / Round Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          backgroundColor: '#0b0d12',
          border: '1px solid #1e293b',
          borderRadius: 10,
          padding: '10px 14px',
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: '0.9rem',
            color: '#facc15',
          }}
        >
          📦 {baseLocale.title}
        </span>
        <span
          style={{
            fontWeight: 800,
            fontSize: '0.92rem',
            color: '#f8fafc',
          }}
        >
          {baseLocale.roundPrefix}: {round} | {baseLocale.scorePrefix}: {score}
        </span>
      </div>

      {/* Feedback Banner */}
      <div
        style={{
          backgroundColor: '#090a0e',
          border: '1px solid #1e293b',
          borderRadius: 10,
          padding: '16px 14px',
          textAlign: 'center',
          fontWeight: 800,
          fontStyle: 'italic',
          fontSize: '1rem',
          lineHeight: 1.4,
          color: feedbackColor,
          minHeight: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {feedback}
      </div>

      {/* Current Stage Load Manifest */}
      <div
        style={{
          backgroundColor: '#07080b',
          border: '1px solid #27272a',
          borderRadius: 12,
          padding: '14px 16px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            fontWeight: 800,
            fontSize: '0.95rem',
            color: '#22c55e',
          }}
        >
          {baseLocale.stageLoadTitle}
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: '0.92rem',
            color: '#4ade80',
          }}
        >
          📦 {baseLocale.boxesLabel}{' '}
          <span style={{ color: '#86efac' }}>{roundData.boxes}</span>
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: '0.92rem',
            color: '#f59e0b',
          }}
        >
          🏷️ {baseLocale.ovsLabel}{' '}
          <span style={{ color: '#fcd34d' }}>{roundData.ovs}</span>
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: '0.92rem',
            color: '#c084fc',
          }}
        >
          ✉️ {baseLocale.jiffiesLabel}{' '}
          <span style={{ color: '#e9d5ff' }}>{roundData.jiffies}</span>
        </div>
      </div>

      {/* Guess Form */}
      <form
        onSubmit={handleSubmitGuess}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <label
          htmlFor="swa-cart-guess-input"
          style={{
            fontWeight: 900,
            fontSize: '0.88rem',
            letterSpacing: '0.03em',
            color: '#f59e0b',
            textTransform: 'uppercase',
          }}
        >
          {baseLocale.questionLabel}
        </label>

        <input
          id="swa-cart-guess-input"
          type="number"
          min={0}
          step={1}
          value={guessInput}
          onChange={(e) => setGuessInput(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 8,
            border: '1px solid #3f3f46',
            backgroundColor: '#050608',
            color: '#f8fafc',
            fontSize: '1rem',
            fontWeight: 700,
            boxSizing: 'border-box',
          }}
        />

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: 10,
            border: 'none',
            backgroundColor: '#d946ef',
            color: '#09090b',
            fontWeight: 900,
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          {baseLocale.submitGuess}
        </button>
      </form>
    </div>
  );
};

export default SwaIsHereGame;