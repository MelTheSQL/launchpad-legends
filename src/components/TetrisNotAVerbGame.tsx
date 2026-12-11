import React, { useEffect, useRef, useState } from 'react';
import type { LangCode } from '../types/app';

export interface TetrisGameProps {
  lang?: LangCode | string;
  enableSound?: boolean;
  enableHaptics?: boolean;
  onSaveGameScore?: (payload: {
    gameName: string;
    score: number;
    level: number;
  }) => void;
}

interface TetrisLocale {
  title: string;
  subtitle: string;
  music: string;
  mute: string;
  soundOff: string;
  startShift: string;
  pause: string;
  resume: string;
  shiftEnded: string;
  takeVto: string;
  fullScreen: string;
  exitFullScreen: string;
  readyClockIn: string;
  paused: string;
  score: string;
  rows: string;
  level: string;
  damaged: string;
  scanner: string;
  scannerTooltip: string;
  clear3Rows: string;
  scannerCleared: string;
  drop: string;
  fragileWarn: string;
  fragileBroken: string;
  vtoModalTitle: string;
  vtoModalBody: string;
  vtoYes: string;
  vtoNo: string;
  vtoAccepted: string;
  stackedBad: string;
  finalMetrics: string;
  totalScore: string;
  rowsCleared: string;
  shiftTime: string;
  damagedItems: string;
  clockInAgain: string;
}

const TETRIS_I18N: Record<string, TetrisLocale> = {
  en: {
    title: 'Tetris is Not a Verb!',
    subtitle: 'Load cleanly – Avoid Damaged Packages.',
    music: 'Music',
    mute: 'Mute',
    soundOff: 'Sound Off',
    startShift: 'Start Shift',
    pause: 'Pause',
    resume: 'Resume',
    shiftEnded: 'Shift Ended',
    takeVto: 'TAKE VTO',
    fullScreen: 'Full Screen',
    exitFullScreen: 'Exit Full',
    readyClockIn: 'READY TO CLOCK IN',
    paused: 'PAUSED',
    score: 'Score',
    rows: 'Rows',
    level: 'Level',
    damaged: 'Damaged',
    scanner: 'Scanner',
    scannerTooltip: 'Clear 3 rows to charge',
    clear3Rows: 'CLEAR 3 ROWS!',
    scannerCleared: 'SCANNER: BOTTOM 3 ROWS CLEARED!',
    drop: 'DROP',
    fragileWarn: 'FRAGILE! DO NOT SLAM DROP!',
    fragileBroken: 'FRAGILE BOX BROKEN!',
    vtoModalTitle: 'TAKE VTO?',
    vtoModalBody:
      'Are you sure you want to give up and clock out of this shift now?',
    vtoYes: 'Yes, Take VTO',
    vtoNo: 'Keep Working',
    vtoAccepted: 'VTO ACCEPTED!',
    stackedBad: "THAT'S STACKED LIKE 💩!",
    finalMetrics: 'Final Metrics:',
    totalScore: 'Total Score',
    rowsCleared: 'Rows Cleared',
    shiftTime: 'Shift Time',
    damagedItems: 'Damaged Items',
    clockInAgain: 'Clock In Again',
  },
  es: {
    title: '¡Tetris No Es un Verbo!',
    subtitle: 'Carga limpio – Evita paquetes dañados.',
    music: 'Música',
    mute: 'Silenciar',
    soundOff: 'Sin sonido',
    startShift: 'Iniciar turno',
    pause: 'Pausar',
    resume: 'Reanudar',
    shiftEnded: 'Turno terminado',
    takeVto: 'TOMAR VTO',
    fullScreen: 'Pantalla completa',
    exitFullScreen: 'Salir',
    readyClockIn: 'LISTO PARA FICHAR',
    paused: 'EN PAUSA',
    score: 'Puntos',
    rows: 'Filas',
    level: 'Nivel',
    damaged: 'Dañados',
    scanner: 'Escáner',
    scannerTooltip: 'Completa 3 filas para cargar',
    clear3Rows: '¡LIMPIAR 3 FILAS!',
    scannerCleared: 'ESCÁNER: ¡3 FILAS INFERIORES LIMPIADAS!',
    drop: 'SOLTAR',
    fragileWarn: '¡FRÁGIL! ¡NO DEJES CAER DE GOLPE!',
    fragileBroken: '¡CAJA FRÁGIL ROTA!',
    vtoModalTitle: '¿TOMAR VTO?',
    vtoModalBody:
      '¿Seguro que quieres rendirte y salir de este turno ahora?',
    vtoYes: 'Sí, tomar VTO',
    vtoNo: 'Seguir trabajando',
    vtoAccepted: '¡VTO ACEPTADO!',
    stackedBad: '¡ESO ESTÁ APILADO COMO 💩!',
    finalMetrics: 'Métricas finales:',
    totalScore: 'Puntuación total',
    rowsCleared: 'Filas completadas',
    shiftTime: 'Tiempo de turno',
    damagedItems: 'Paquetes dañados',
    clockInAgain: 'Fichar de nuevo',
  },
  fr: {
    title: "Tetris n'est pas un verbe !",
    subtitle: 'Chargez proprement – Évitez les colis endommagés.',
    music: 'Musique',
    mute: 'Muet',
    soundOff: 'Son coupé',
    startShift: 'Débuter',
    pause: 'Pause',
    resume: 'Reprendre',
    shiftEnded: 'Quart terminé',
    takeVto: 'PRENDRE VTO',
    fullScreen: 'Plein écran',
    exitFullScreen: 'Quitter',
    readyClockIn: 'PRÊT À POINTER',
    paused: 'EN PAUSE',
    score: 'Score',
    rows: 'Lignes',
    level: 'Niveau',
    damaged: 'Endommagés',
    scanner: 'Scanner',
    scannerTooltip: 'Complétez 3 lignes pour charger',
    clear3Rows: 'EFFACER 3 LIGNES !',
    scannerCleared: 'SCANNER : 3 LIGNES DU BAS EFFACÉES !',
    drop: 'LÂCHER',
    fragileWarn: 'FRAGILE ! NE PAS LÂCHER BRUSQUEMENT !',
    fragileBroken: 'COLIS FRAGILE CASSÉ !',
    vtoModalTitle: 'PRENDRE LE VTO ?',
    vtoModalBody:
      'Voulez-vous vraiment abandonner et pointer la fin de votre quart maintenant ?',
    vtoYes: 'Oui, prendre VTO',
    vtoNo: 'Continuer',
    vtoAccepted: 'VTO ACCEPTÉ !',
    stackedBad: "C'EST EMPILÉ COMME DE LA 💩 !",
    finalMetrics: 'Statistiques finales :',
    totalScore: 'Score total',
    rowsCleared: 'Lignes complétées',
    shiftTime: 'Durée du quart',
    damagedItems: 'Colis endommagés',
    clockInAgain: 'Repointer',
  },
  ht: {
    title: 'Tetris Pa Yon Vèb!',
    subtitle: 'Chaje pwòp – Evite pakè ki domaje.',
    music: 'Mizik',
    mute: 'Bèbè',
    soundOff: 'Son Koupe',
    startShift: 'Kòmanse Shift',
    pause: 'Poz',
    resume: 'Kontinye',
    shiftEnded: 'Shift Fini',
    takeVto: 'PRAN VTO',
    fullScreen: 'Plen Ekran',
    exitFullScreen: 'Kite',
    readyClockIn: 'PRE POU KLOKE ANTRE',
    paused: 'NAN POZ',
    score: 'Nòt',
    rows: 'Ranje',
    level: 'Nivo',
    damaged: 'Domaje',
    scanner: 'Eskanè',
    scannerTooltip: 'Efase 3 ranje pou chaje',
    clear3Rows: 'EFASE 3 RANJE!',
    scannerCleared: 'ESKANÈ: 3 RANJE ANBA YO EFASE!',
    drop: 'LAGE',
    fragileWarn: 'FRAJIL! PA LAGE L BRUSK!',
    fragileBroken: 'BWAT FRAJIL KASE!',
    vtoModalTitle: 'PRAN VTO?',
    vtoModalBody:
      'Èske ou sèten ou vle abandone epi kloke soti nan shift sa a kounye a?',
    vtoYes: 'Wi, Pran VTO',
    vtoNo: 'Kontinye Travay',
    vtoAccepted: 'VTO AKSEPTE!',
    stackedBad: 'SA ANPILE TANKOU 💩!',
    finalMetrics: 'Rezilta Final yo:',
    totalScore: 'Nòt Total',
    rowsCleared: 'Ranje ki Efase',
    shiftTime: 'Tan Shift la',
    damagedItems: 'Atik ki Domaje',
    clockInAgain: 'Kloke Antre Ankò',
  },
  hi: {
    title: 'टेट्रिस कोई क्रिया नहीं है!',
    subtitle: 'साफ़-सुथरा लोड करें – क्षतिग्रस्त पैकेज से बचें।',
    music: 'संगीत',
    mute: 'म्यूट',
    soundOff: 'ध्वनि बंद',
    startShift: 'शिफ्ट शुरू करें',
    pause: 'रोकें',
    resume: 'फिर शुरू करें',
    shiftEnded: 'शिफ्ट समाप्त',
    takeVto: 'VTO लें',
    fullScreen: 'फुल स्क्रीन',
    exitFullScreen: 'बाहर निकलें',
    readyClockIn: 'क्लॉक इन के लिए तैयार',
    paused: 'रुका हुआ',
    score: 'स्कोर',
    rows: 'पंक्तियाँ',
    level: 'स्तर',
    damaged: 'क्षतिग्रस्त',
    scanner: 'स्कैनर',
    scannerTooltip: 'चार्ज करने के लिए 3 पंक्तियाँ साफ़ करें',
    clear3Rows: '3 पंक्तियाँ साफ़ करें!',
    scannerCleared: 'स्कैनर: नीचे की 3 पंक्तियाँ साफ़!',
    drop: 'गिराएँ',
    fragileWarn: 'नाज़ुक! ज़ोर से न गिराएँ!',
    fragileBroken: 'नाज़ुक बॉक्स टूट गया!',
    vtoModalTitle: 'VTO लें?',
    vtoModalBody:
      'क्या आप वाकई अभी हार मानकर इस शिफ्ट से क्लॉक आउट करना चाहते हैं?',
    vtoYes: 'हाँ, VTO लें',
    vtoNo: 'काम जारी रखें',
    vtoAccepted: 'VTO स्वीकृत!',
    stackedBad: 'यह 💩 की तरह ढेर लगा है!',
    finalMetrics: 'अंतिम आँकड़े:',
    totalScore: 'कुल स्कोर',
    rowsCleared: 'साफ़ की गई पंक्तियाँ',
    shiftTime: 'शिफ्ट समय',
    damagedItems: 'क्षतिग्रस्त पैकेज',
    clockInAgain: 'फिर से क्लॉक इन करें',
  },
  ur: {
    title: 'ٹیٹرس کوئی فعل نہیں ہے!',
    subtitle: 'صاف طریقے سے لوڈ کریں – خراب پیکجز سے بچیں۔',
    music: 'موسیقی',
    mute: 'خاموش',
    soundOff: 'آواز بند',
    startShift: 'شفٹ شروع کریں',
    pause: 'وقفہ',
    resume: 'جاری رکھیں',
    shiftEnded: 'شفٹ ختم',
    takeVto: 'VTO لیں',
    fullScreen: 'فل اسکرین',
    exitFullScreen: 'باہر نکلیں',
    readyClockIn: 'کلاک ان کے لیے تیار',
    paused: 'رکا ہوا',
    score: 'اسکور',
    rows: 'قطاریں',
    level: 'لیول',
    damaged: 'خراب شدہ',
    scanner: 'اسکینر',
    scannerTooltip: 'چارج کرنے کے لیے 3 قطاریں صاف کریں',
    clear3Rows: '3 قطاریں صاف کریں!',
    scannerCleared: 'اسکینر: نیچے کی 3 قطاریں صاف ہو گئیں!',
    drop: 'گرائیں',
    fragileWarn: 'نازک! زور سے مت گرائیں!',
    fragileBroken: 'نازک ڈبہ ٹوٹ گیا!',
    vtoModalTitle: 'VTO لیں؟',
    vtoModalBody:
      'کیا آپ واقعی ابھی ہار مان کر اس شفٹ سے کلاک آؤٹ کرنا چاہتے ہیں؟',
    vtoYes: 'ہاں، VTO لیں',
    vtoNo: 'کام جاری رکھیں',
    vtoAccepted: 'VTO منظور!',
    stackedBad: 'یہ 💩 کی طرح ڈھیر لگا ہے!',
    finalMetrics: 'حتمی اعداد و شمار:',
    totalScore: 'کل اسکور',
    rowsCleared: 'صاف کی گئی قطاریں',
    shiftTime: 'شفٹ کا وقت',
    damagedItems: 'خراب اشیاء',
    clockInAgain: 'دوبارہ کلاک ان کریں',
  },
};

type RootWithHooks = HTMLDivElement & {
  _syncLang?: () => void;
  _syncAudio?: () => void;
};

export const TetrisNotAVerbGame: React.FC<TetrisGameProps> = ({
  lang = 'en',
  enableSound = true,
  enableHaptics = true,
  onSaveGameScore,
}) => {
  const rootRef = useRef<RootWithHooks | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const tr = TETRIS_I18N[lang] || TETRIS_I18N.en;
  const trRef = useRef<TetrisLocale>(tr);
  trRef.current = tr;

  const optionsRef = useRef({
    enableSound,
    enableHaptics,
    onSaveGameScore,
  });
  optionsRef.current = {
    enableSound,
    enableHaptics,
    onSaveGameScore,
  };

  useEffect(() => {
    const handleFsChange = () => {
      const fsEl = document.fullscreenElement;
      setIsFullScreen(fsEl === rootRef.current);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullScreen = async () => {
    const el = rootRef.current;
    if (!el) return;

    try {
      if (!document.fullscreenElement && !isFullScreen) {
        if (typeof el.requestFullscreen === 'function') {
          await el.requestFullscreen();
          setIsFullScreen(true);
          return;
        }
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullScreen(false);
        return;
      }
    } catch {
      // Fallback to viewport-expanded mode if Fullscreen API is restricted
    }

    setIsFullScreen((prev) => !prev);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = <T extends HTMLElement = HTMLElement>(sel: string): T | null =>
      root.querySelector<T>(sel);

    const canvas = q<HTMLCanvasElement>('#tetris');
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const scoreElement = q('#score');
    const linesElement = q('#lines');
    const levelElement = q('#level');
    const damagedElement = q('#damaged');
    const alertBanner = q('#alert-banner');
    const audioBtn = q<HTMLButtonElement>('#btn-audio');
    const pauseBtn = q<HTMLButtonElement>('#btn-pause');
    const vtoBtn = q<HTMLButtonElement>('#btn-vto');
    const pauseOverlay = q('#pause-overlay');
    const timerElement = q('#timer-box');
    const scannerBtn = q<HTMLButtonElement>('#scanner-btn');
    const modal = q('#modal');
    const modalTitle = q('#modal-title');
    const modalSummary = q('#modal-summary');
    const restartBtn = q<HTMLButtonElement>('#btn-restart');
    const vtoModal = q('#vto-modal');
    const vtoYesBtn = q<HTMLButtonElement>('#btn-vto-yes');
    const vtoNoBtn = q<HTMLButtonElement>('#btn-vto-no');

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.scale(15, 15);

    const COLORS: Array<string | null> = [
      null,
      '#ba8c63',
      '#d35400',
      '#8a5a36',
      '#f1c40f',
      '#e67e22',
      '#3498db',
      '#9b59b6',
    ];
    const FRAGILE_COLOR = '#e74c3c';

    // Game states: 'idle' | 'playing' | 'paused' | 'over'
    let gameState: 'idle' | 'playing' | 'paused' | 'over' = 'idle';
    let elapsedSeconds = 0;
    let clockInterval: ReturnType<typeof setInterval> | null = null;
    let animFrameId: number | null = null;
    let scannerProgress = 0;
    const SCANNER_MAX = 3;

    const formatClock = (totalSecs: number) => {
      const mins = Math.floor(totalSecs / 60);
      const secs = totalSecs % 60;
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const triggerHaptic = (ms: number | number[]) => {
      if (optionsRef.current.enableHaptics === false) return;
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(ms || 20);
      }
    };

    let audioCtx: AudioContext | null = null;
    let synthInterval: ReturnType<typeof setInterval> | null = null;
    let isPlayingMusic = false;
    const tune = [261.63, 293.66, 329.63, 349.23, 392.0, 329.63, 261.63, 196.0];
    let noteIndex = 0;

    const stopMusic = () => {
      isPlayingMusic = false;
      if (audioBtn) {
        audioBtn.innerText = trRef.current.music;
        audioBtn.style.backgroundColor = '#16a085';
      }
      if (synthInterval) {
        clearInterval(synthInterval);
        synthInterval = null;
      }
    };

    const startMusic = () => {
      if (optionsRef.current.enableSound === false) return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') {
        void audioCtx.resume();
      }

      try {
        const unlockOsc = audioCtx.createOscillator();
        const unlockGain = audioCtx.createGain();
        unlockGain.gain.value = 0.0001;
        unlockOsc.connect(unlockGain);
        unlockGain.connect(audioCtx.destination);
        unlockOsc.start(0);
        unlockOsc.stop(audioCtx.currentTime + 0.01);
      } catch {
        // ignore audio unlock errors
      }

      isPlayingMusic = true;
      if (audioBtn) {
        audioBtn.innerText = trRef.current.mute;
        audioBtn.style.backgroundColor = '#c0392b';
      }

      const playStep = () => {
        if (!isPlayingMusic || gameState !== 'playing' || !audioCtx) return;
        if (audioCtx.state === 'suspended') {
          void audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(
          tune[noteIndex % tune.length],
          audioCtx.currentTime
        );
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audioCtx.currentTime + 0.35
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
        noteIndex++;
      };

      playStep();
      if (synthInterval) clearInterval(synthInterval);
      synthInterval = setInterval(playStep, 400);
    };

    const syncControlBarUI = () => {
      const L = trRef.current;
      if (audioBtn) {
        if (optionsRef.current.enableSound === false) {
          audioBtn.disabled = true;
          audioBtn.style.opacity = '0.45';
          audioBtn.innerText = L.soundOff;
        } else {
          audioBtn.disabled = false;
          audioBtn.style.opacity = '1';
          audioBtn.innerText = isPlayingMusic ? L.mute : L.music;
        }
      }

      if (!pauseBtn || !pauseOverlay || !vtoBtn) return;

      if (gameState === 'idle') {
        pauseBtn.innerText = L.startShift;
        pauseBtn.style.backgroundColor = '#27ae60';
        pauseBtn.disabled = false;
        pauseOverlay.innerText = L.readyClockIn;
        pauseOverlay.style.visibility = 'visible';
        vtoBtn.disabled = true;
        vtoBtn.style.opacity = '0.45';
      } else if (gameState === 'playing') {
        pauseBtn.innerText = L.pause;
        pauseBtn.style.backgroundColor = '#3f3f46';
        pauseBtn.disabled = false;
        pauseOverlay.style.visibility = 'hidden';
        vtoBtn.disabled = false;
        vtoBtn.style.opacity = '1';
      } else if (gameState === 'paused') {
        pauseBtn.innerText = L.resume;
        pauseBtn.style.backgroundColor = '#27ae60';
        pauseBtn.disabled = false;
        pauseOverlay.innerText = L.paused;
        pauseOverlay.style.visibility = 'visible';
        vtoBtn.disabled = false;
        vtoBtn.style.opacity = '1';
      } else {
        pauseBtn.innerText = L.shiftEnded;
        pauseBtn.style.backgroundColor = '#3f3f46';
        pauseBtn.disabled = true;
        pauseOverlay.style.visibility = 'hidden';
        vtoBtn.disabled = true;
        vtoBtn.style.opacity = '0.45';
      }
    };

    const startShiftClock = () => {
      if (clockInterval) clearInterval(clockInterval);
      if (timerElement) timerElement.innerText = formatClock(elapsedSeconds);
      clockInterval = setInterval(() => {
        if (gameState !== 'playing') return;
        elapsedSeconds++;
        if (timerElement) timerElement.innerText = formatClock(elapsedSeconds);
      }, 1000);
    };

    const createMatrix = (w: number, h: number): number[][] => {
      const matrix: number[][] = [];
      while (h--) matrix.push(new Array<number>(w).fill(0));
      return matrix;
    };

    const createPiece = (type: string): number[][] => {
      if (type === 'I')
        return [
          [0, 1, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 0, 0],
        ];
      if (type === 'L')
        return [
          [0, 2, 0],
          [0, 2, 0],
          [0, 2, 2],
        ];
      if (type === 'J')
        return [
          [0, 3, 0],
          [0, 3, 0],
          [3, 3, 0],
        ];
      if (type === 'O')
        return [
          [4, 4],
          [4, 4],
        ];
      if (type === 'Z')
        return [
          [5, 5, 0],
          [0, 5, 5],
          [0, 0, 0],
        ];
      if (type === 'S')
        return [
          [0, 6, 6],
          [6, 6, 0],
          [0, 0, 0],
        ];
      return [
        [0, 7, 0],
        [7, 7, 7],
        [0, 0, 0],
      ];
    };

    const arena = createMatrix(10, 20);
    const player = {
      pos: { x: 0, y: 0 },
      matrix: null as number[][] | null,
      score: 0,
      lines: 0,
      level: 1,
      damaged: 0,
      isFragile: false,
    };

    let dropCounter = 0;
    let dropInterval = 900;
    let lastTime = 0;

    const collide = (board: number[][], p: typeof player): boolean => {
      const m = p.matrix;
      const o = p.pos;
      if (!m) return false;
      for (let y = 0; y < m.length; ++y) {
        for (let x = 0; x < m[y].length; ++x) {
          if (m[y][x] !== 0) {
            const row = board[y + o.y];
            if (!row || row[x + o.x] !== 0) {
              return true;
            }
          }
        }
      }
      return false;
    };

    const merge = (board: number[][], p: typeof player) => {
      if (!p.matrix) return;
      p.matrix.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0 && board[y + p.pos.y]) {
            board[y + p.pos.y][x + p.pos.x] = value;
          }
        });
      });
    };

    const drawMatrix = (
      matrix: number[][],
      offset: { x: number; y: number },
      isFragileInstance: boolean
    ) => {
      matrix.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            context.fillStyle = isFragileInstance
              ? FRAGILE_COLOR
              : COLORS[value] || '#f39c12';
            context.fillRect(x + offset.x, y + offset.y, 1, 1);
            context.strokeStyle = '#2c3e50';
            context.lineWidth = 0.05;
            context.strokeRect(x + offset.x, y + offset.y, 1, 1);
            if (isFragileInstance) {
              context.fillStyle = '#ffffff';
              context.font = '0.6px sans-serif';
              context.fillText('!', x + offset.x + 0.4, y + offset.y + 0.75);
            }
          }
        });
      });
    };

    const draw = () => {
      context.fillStyle = '#09090b';
      context.fillRect(0, 0, canvas.width, canvas.height);
      drawMatrix(arena, { x: 0, y: 0 }, false);
      if (player.matrix && gameState !== 'idle') {
        drawMatrix(player.matrix, player.pos, player.isFragile);
      }
    };

    const updateScore = () => {
      if (scoreElement) scoreElement.innerText = String(player.score);
      if (linesElement) linesElement.innerText = String(player.lines);
      if (levelElement) levelElement.innerText = String(player.level);
      if (damagedElement) damagedElement.innerText = String(player.damaged);
    };

    const updateScannerUI = () => {
      if (!scannerBtn) return;
      const L = trRef.current;
      if (scannerProgress >= SCANNER_MAX) {
        scannerBtn.disabled = false;
        scannerBtn.classList.add('charged');
        scannerBtn.innerText = L.clear3Rows;
      } else {
        scannerBtn.disabled = true;
        scannerBtn.classList.remove('charged');
        scannerBtn.innerText = `${L.scanner} (${scannerProgress}/${SCANNER_MAX})`;
      }
    };

    const endGame = (tookVTO = false) => {
      if (gameState === 'over') return;
      const L = trRef.current;
      gameState = 'over';
      if (clockInterval) clearInterval(clockInterval);
      if (vtoModal) vtoModal.style.visibility = 'hidden';
      syncControlBarUI();
      triggerHaptic(200);

      if (player.score > 0 && optionsRef.current.onSaveGameScore) {
        optionsRef.current.onSaveGameScore({
          gameName: 'Tetris is Not a Verb!',
          score: player.score,
          level: player.level,
        });
      }

      if (modalTitle) {
        modalTitle.innerText = tookVTO ? L.vtoAccepted : L.stackedBad;
      }
      if (modalSummary) {
        modalSummary.innerHTML = `<strong>${L.finalMetrics}</strong><br><br>${L.totalScore}: ${player.score}<br>${L.rowsCleared}: ${player.lines}<br>${L.shiftTime}: ${formatClock(elapsedSeconds)}<br>${L.damagedItems}: ${player.damaged}`;
      }
      if (modal) modal.style.visibility = 'visible';
    };

    const playerReset = () => {
      if (gameState !== 'playing') return;
      const pieces = 'TJLOSZI';
      const nextMatrix = createPiece(
        pieces[(pieces.length * Math.random()) | 0]
      );
      player.matrix = nextMatrix;
      player.pos.y = 0;
      player.pos.x =
        ((arena[0].length / 2) | 0) - ((nextMatrix[0].length / 2) | 0);
      player.isFragile = Math.random() < 0.15;

      if (alertBanner) {
        if (player.isFragile) {
          alertBanner.innerText = trRef.current.fragileWarn;
          alertBanner.style.backgroundColor = '#d35400';
          alertBanner.style.visibility = 'visible';
        } else {
          alertBanner.style.visibility = 'hidden';
        }
      }

      if (collide(arena, player)) {
        endGame(false);
      }
    };

    const startOrTogglePause = () => {
      if (gameState === 'idle') {
        gameState = 'playing';
        lastTime = performance.now();
        dropCounter = 0;
        startShiftClock();
        playerReset();
        syncControlBarUI();
      } else if (gameState === 'playing') {
        gameState = 'paused';
        syncControlBarUI();
      } else if (gameState === 'paused') {
        gameState = 'playing';
        lastTime = performance.now();
        syncControlBarUI();
      }
    };

    const promptVTO = () => {
      if (gameState !== 'playing' && gameState !== 'paused') return;
      gameState = 'paused';
      syncControlBarUI();
      if (vtoModal) vtoModal.style.visibility = 'visible';
    };

    const cancelVTO = () => {
      if (vtoModal) vtoModal.style.visibility = 'hidden';
      if (gameState === 'paused') {
        gameState = 'playing';
        lastTime = performance.now();
        syncControlBarUI();
      }
    };

    const activateScanner = () => {
      if (scannerProgress < SCANNER_MAX || gameState !== 'playing') return;
      triggerHaptic([100, 50, 100]);
      for (let i = 0; i < 3; i++) {
        arena.pop();
        arena.unshift(new Array<number>(10).fill(0));
      }
      player.score += 50;
      scannerProgress = 0;
      updateScannerUI();
      updateScore();
      if (alertBanner) {
        alertBanner.innerText = trRef.current.scannerCleared;
        alertBanner.style.backgroundColor = '#2ecc71';
        alertBanner.style.visibility = 'visible';
        setTimeout(() => {
          if (alertBanner) alertBanner.style.visibility = 'hidden';
        }, 2000);
      }
    };

    const arenaSweep = () => {
      let rowCount = 1;
      let rowsCleared = 0;
      for (let y = arena.length - 1; y >= 0; --y) {
        if (arena[y].every((cell) => cell !== 0)) {
          const row = arena.splice(y, 1)[0].fill(0);
          arena.unshift(row);
          ++y;
          player.score += rowCount * 10;
          player.lines += 1;
          rowCount *= 2;
          rowsCleared++;
          if (scannerProgress < SCANNER_MAX) scannerProgress++;
          if (player.lines % 10 === 0) {
            player.level++;
            dropInterval = Math.max(120, 900 - player.level * 90);
          }
        }
      }
      if (rowsCleared > 0) {
        triggerHaptic(40);
        updateScannerUI();
      }
    };

    const handleFragileShatter = () => {
      player.damaged++;
      triggerHaptic(300);
      if (alertBanner) {
        alertBanner.innerText = trRef.current.fragileBroken;
        alertBanner.style.backgroundColor = '#e74c3c';
        alertBanner.style.visibility = 'visible';
        setTimeout(() => {
          if (alertBanner) alertBanner.style.visibility = 'hidden';
        }, 1500);
      }
      playerReset();
      updateScore();
    };

    const playerDrop = () => {
      if (gameState !== 'playing') return;
      player.pos.y++;
      if (collide(arena, player)) {
        player.pos.y--;
        merge(arena, player);
        triggerHaptic(20);
        arenaSweep();
        playerReset();
        updateScore();
      }
      dropCounter = 0;
    };

    const playerHardDrop = () => {
      if (gameState !== 'playing') return;
      if (player.isFragile) {
        handleFragileShatter();
        return;
      }
      while (!collide(arena, player)) player.pos.y++;
      player.pos.y--;
      merge(arena, player);
      triggerHaptic(40);
      arenaSweep();
      playerReset();
      updateScore();
      dropCounter = 0;
    };

    const playerMove = (offset: number) => {
      if (gameState !== 'playing') return;
      player.pos.x += offset;
      if (collide(arena, player)) player.pos.x -= offset;
      else triggerHaptic(10);
    };

    const rotate = (matrix: number[][], dir: number) => {
      for (let y = 0; y < matrix.length; ++y) {
        for (let i = 0; i < y; ++i) {
          [matrix[i][y], matrix[y][i]] = [matrix[y][i], matrix[i][y]];
        }
      }
      if (dir > 0) matrix.forEach((row) => row.reverse());
      else matrix.reverse();
    };

    const playerRotate = (dir: number) => {
      if (gameState !== 'playing' || !player.matrix) return;
      const pos = player.pos.x;
      let offset = 1;
      rotate(player.matrix, dir);
      while (collide(arena, player)) {
        player.pos.x += offset;
        offset = -(offset + (offset > 0 ? 1 : -1));
        if (offset > player.matrix.length) {
          rotate(player.matrix, -dir);
          player.pos.x = pos;
          return;
        }
      }
      triggerHaptic(15);
    };

    const update = (time = 0) => {
      if (gameState === 'playing') {
        const deltaTime = time - lastTime;
        lastTime = time;
        dropCounter += deltaTime;
        if (dropCounter > dropInterval) playerDrop();
      } else {
        lastTime = time;
      }
      draw();
      animFrameId = requestAnimationFrame(update);
    };

    const restartGame = () => {
      arena.forEach((row) => row.fill(0));
      player.score = 0;
      player.lines = 0;
      player.damaged = 0;
      player.level = 1;
      elapsedSeconds = 0;
      scannerProgress = 0;
      dropInterval = 900;
      dropCounter = 0;
      gameState = 'playing';
      if (modal) modal.style.visibility = 'hidden';
      if (vtoModal) vtoModal.style.visibility = 'hidden';
      updateScannerUI();
      updateScore();
      syncControlBarUI();
      startShiftClock();
      playerReset();
    };

    const bindTap = (el: HTMLElement | null, fn: () => void) => {
      if (!el) return;
      el.onpointerdown = (e: PointerEvent) => {
        e.preventDefault();
        fn();
      };
    };

    if (audioBtn) {
      audioBtn.onclick = () =>
        isPlayingMusic ? stopMusic() : startMusic();
    }
    bindTap(pauseBtn, startOrTogglePause);
    bindTap(vtoBtn, promptVTO);
    bindTap(vtoYesBtn, () => endGame(true));
    bindTap(vtoNoBtn, cancelVTO);
    bindTap(scannerBtn, activateScanner);
    bindTap(q('#btn-left'), () => playerMove(-1));
    bindTap(q('#btn-right'), () => playerMove(1));
    bindTap(q('#btn-down'), () => playerDrop());
    bindTap(q('#btn-rot-left'), () => playerRotate(-1));
    bindTap(q('#btn-rot-right'), () => playerRotate(1));
    bindTap(q('#btn-hard'), () => playerHardDrop());
    bindTap(restartBtn, restartGame);

    const handleBlur = () => {
      if (gameState === 'playing') {
        gameState = 'paused';
        syncControlBarUI();
      }
    };
    window.addEventListener('blur', handleBlur);

    root._syncLang = () => {
      syncControlBarUI();
      updateScannerUI();
      if (player.isFragile && gameState === 'playing' && alertBanner) {
        alertBanner.innerText = trRef.current.fragileWarn;
      }
    };

    root._syncAudio = () => {
      if (optionsRef.current.enableSound === false && isPlayingMusic) {
        stopMusic();
      }
      syncControlBarUI();
    };

    updateScore();
    syncControlBarUI();
    updateScannerUI();
    animFrameId = requestAnimationFrame(update);

    return () => {
      gameState = 'over';
      window.removeEventListener('blur', handleBlur);
      if (clockInterval) clearInterval(clockInterval);
      if (synthInterval) clearInterval(synthInterval);
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      if (audioCtx) {
        void audioCtx.close();
        audioCtx = null;
      }
    };
  }, []);

  useEffect(() => {
    rootRef.current?._syncLang?.();
  }, [lang]);

  useEffect(() => {
    rootRef.current?._syncAudio?.();
  }, [enableSound, enableHaptics]);

  const boardMaxWidth = isFullScreen ? '440px' : '310px';
  const canvasWidth = isFullScreen ? 210 : 150;
  const canvasHeight = isFullScreen ? 420 : 300;

  return (
    <div
      ref={rootRef}
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      style={
        isFullScreen
          ? {
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: '#18181b',
              color: '#ecf0f1',
              fontFamily: 'system-ui, sans-serif',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 10px',
              overflowY: 'auto',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              WebkitTouchCallout: 'none',
              touchAction: 'manipulation',
            }
          : {
              background: '#18181b',
              color: '#ecf0f1',
              fontFamily: 'system-ui, sans-serif',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '8px 6px 12px',
              borderRadius: '12px',
              border: '1.5px solid #3f3f46',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              WebkitTouchCallout: 'none',
              touchAction: 'manipulation',
            }
      }
    >
      <style>{`
        .pss-btn { background:#f39c12; color:#18181b; border:none; padding:11px 0; font-size:1.15em; font-weight:bold; border-radius:8px; text-align:center; box-shadow:0 3px #d35400; cursor:pointer; }
        .pss-btn:active { box-shadow:0 1px #d35400; transform:translateY(2px); }
        .pss-rot { background:#3498db; box-shadow:0 3px #2980b9; color:#fff; }
        .pss-drop { background:#e74c3c; box-shadow:0 3px #c0392b; color:#fff; font-size:0.85em; letter-spacing:0.5px; }
        #scanner-btn { background:#3f3f46; color:#a1a1aa; border:none; padding:7px 4px; font-size:0.65em; font-weight:bold; border-radius:5px; cursor:not-allowed; text-transform:uppercase; }
        #scanner-btn.charged { background:#2ecc71; color:#fff; cursor:pointer; }
      `}</style>

      <h2
        style={{
          margin: '2px 0',
          fontSize: isFullScreen ? '1.35em' : '1.15em',
          color: '#f39c12',
          textTransform: 'uppercase',
        }}
      >
        {tr.title}
      </h2>
      <div style={{ margin: '0 0 6px', fontSize: '0.72em', color: '#bdc3c7' }}>
        {tr.subtitle}
      </div>

      <div
        style={{
          display: 'flex',
          gap: '5px',
          marginBottom: '5px',
          width: '100%',
          maxWidth: boardMaxWidth,
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          id="btn-audio"
          style={{
            background: '#16a085',
            color: '#fff',
            border: 'none',
            padding: '5px 6px',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '0.72em',
            cursor: 'pointer',
            flex: 1,
          }}
        >
          {tr.music}
        </button>
        <button
          type="button"
          id="btn-pause"
          style={{
            background: '#27ae60',
            color: '#fff',
            border: 'none',
            padding: '5px 8px',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '0.72em',
            cursor: 'pointer',
            flex: 1.3,
          }}
        >
          {tr.startShift}
        </button>
        <button
          type="button"
          id="btn-vto"
          disabled
          style={{
            background: '#991b1b',
            color: '#fecaca',
            border: 'none',
            padding: '5px 6px',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '0.72em',
            cursor: 'pointer',
            flex: 1.1,
            opacity: 0.45,
          }}
        >
          {tr.takeVto}
        </button>
        <button
          type="button"
          onClick={() => void toggleFullScreen()}
          style={{
            background: '#334155',
            color: '#f8fafc',
            border: '1px solid #475569',
            padding: '5px 6px',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '0.72em',
            cursor: 'pointer',
            flex: 1.1,
          }}
        >
          {isFullScreen ? `⛶ ${tr.exitFullScreen}` : `⛶ ${tr.fullScreen}`}
        </button>
        <div
          id="timer-box"
          style={{
            background: '#2c3e50',
            color: '#fff',
            padding: '5px 6px',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '0.72em',
            textAlign: 'center',
            minWidth: '48px',
          }}
        >
          00:00
        </div>
      </div>

      <div
        id="alert-banner"
        style={{
          background: '#e74c3c',
          color: '#fff',
          padding: '3px 8px',
          borderRadius: '4px',
          fontSize: '0.72em',
          fontWeight: 'bold',
          marginBottom: '5px',
          minHeight: '18px',
          visibility: 'hidden',
          textTransform: 'uppercase',
          textAlign: 'center',
          width: '100%',
          maxWidth: boardMaxWidth,
        }}
      >
        {tr.fragileWarn}
      </div>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          gap: '8px',
          background: '#27272a',
          padding: '8px',
          borderRadius: '10px',
          width: '100%',
          maxWidth: boardMaxWidth,
          justifyContent: 'center',
        }}
      >
        <canvas
          id="tetris"
          width="150"
          height="300"
          style={{
            border: '2px solid #f39c12',
            backgroundColor: '#09090b',
            width: `${canvasWidth}px`,
            height: `${canvasHeight}px`,
            flexShrink: 0,
          }}
        />
        <div
          id="pause-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(9,9,11,0.88)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '1.15em',
            letterSpacing: '1.5px',
            color: '#f39c12',
            textAlign: 'center',
            padding: '12px',
            visibility: 'visible',
          }}
        >
          {tr.readyClockIn}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '5px',
            flexGrow: 1,
          }}
        >
          <div
            style={{
              background: '#18181b',
              padding: '4px 6px',
              borderRadius: '5px',
              textAlign: 'center',
              borderLeft: '3px solid #e67e22',
            }}
          >
            <div
              style={{
                fontSize: '0.58em',
                textTransform: 'uppercase',
                color: '#bdc3c7',
              }}
            >
              {tr.score}
            </div>
            <div id="score" style={{ fontSize: '0.95em', fontWeight: 'bold' }}>
              0
            </div>
          </div>
          <div
            style={{
              background: '#18181b',
              padding: '4px 6px',
              borderRadius: '5px',
              textAlign: 'center',
              borderLeft: '3px solid #3498db',
            }}
          >
            <div
              style={{
                fontSize: '0.58em',
                textTransform: 'uppercase',
                color: '#bdc3c7',
              }}
            >
              {tr.rows}
            </div>
            <div id="lines" style={{ fontSize: '0.95em', fontWeight: 'bold' }}>
              0
            </div>
          </div>
          <div
            style={{
              background: '#18181b',
              padding: '4px 6px',
              borderRadius: '5px',
              textAlign: 'center',
              borderLeft: '3px solid #f1c40f',
            }}
          >
            <div
              style={{
                fontSize: '0.58em',
                textTransform: 'uppercase',
                color: '#bdc3c7',
              }}
            >
              {tr.level}
            </div>
            <div id="level" style={{ fontSize: '0.95em', fontWeight: 'bold' }}>
              1
            </div>
          </div>
          <div
            style={{
              background: '#18181b',
              padding: '4px 6px',
              borderRadius: '5px',
              textAlign: 'center',
              borderLeft: '3px solid #e74c3c',
            }}
          >
            <div
              style={{
                fontSize: '0.58em',
                textTransform: 'uppercase',
                color: '#bdc3c7',
              }}
            >
              {tr.damaged}
            </div>
            <div
              id="damaged"
              style={{ fontSize: '0.95em', fontWeight: 'bold' }}
            >
              0
            </div>
          </div>
          <button
            type="button"
            id="scanner-btn"
            disabled
            title={tr.scannerTooltip}
          >
            {tr.scanner} (0/3)
          </button>
        </div>
      </div>

      <div
        dir="ltr"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          width: '100%',
          maxWidth: boardMaxWidth,
          marginTop: '10px',
        }}
      >
        <button type="button" className="pss-btn" id="btn-left">
          &#9664;
        </button>
        <button type="button" className="pss-btn" id="btn-down">
          &#9660;
        </button>
        <button type="button" className="pss-btn" id="btn-right">
          &#9654;
        </button>
        <button type="button" className="pss-btn pss-rot" id="btn-rot-left">
          &#8634;
        </button>
        <button type="button" className="pss-btn pss-rot" id="btn-rot-right">
          &#8635;
        </button>
        <button type="button" className="pss-btn pss-drop" id="btn-hard">
          &#11015; {tr.drop}
        </button>
      </div>

      {/* VTO Confirmation Overlay */}
      <div
        id="vto-modal"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.88)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 110,
          visibility: 'hidden',
          padding: '16px',
        }}
      >
        <div
          style={{
            background: '#27272a',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center',
            border: '3px solid #ef4444',
            maxWidth: '260px',
            width: '100%',
          }}
        >
          <h3
            style={{
              marginTop: 0,
              color: '#f87171',
              fontSize: '1.15em',
            }}
          >
            {tr.vtoModalTitle}
          </h3>
          <p
            style={{
              fontSize: '0.85em',
              color: '#e4e4e7',
              margin: '10px 0 16px',
            }}
          >
            {tr.vtoModalBody}
          </p>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              id="btn-vto-yes"
              style={{
                background: '#dc2626',
                color: '#fff',
                border: 'none',
                padding: '9px 12px',
                fontSize: '0.82em',
                fontWeight: 'bold',
                borderRadius: '5px',
                cursor: 'pointer',
                flex: 1,
              }}
            >
              {tr.vtoYes}
            </button>
            <button
              type="button"
              id="btn-vto-no"
              style={{
                background: '#3f3f46',
                color: '#fff',
                border: 'none',
                padding: '9px 12px',
                fontSize: '0.82em',
                fontWeight: 'bold',
                borderRadius: '5px',
                cursor: 'pointer',
                flex: 1,
              }}
            >
              {tr.vtoNo}
            </button>
          </div>
        </div>
      </div>

      {/* Game Over / Shift Summary Overlay */}
      <div
        id="modal"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.88)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          visibility: 'hidden',
          padding: '16px',
        }}
      >
        <div
          style={{
            background: '#27272a',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center',
            border: '3px solid #f39c12',
            maxWidth: '260px',
            width: '100%',
          }}
        >
          <h3
            id="modal-title"
            style={{
              marginTop: 0,
              color: '#f1c40f',
              fontSize: '1.2em',
            }}
          >
            {tr.stackedBad}
          </h3>
          <p id="modal-summary" style={{ fontSize: '0.85em' }} />
          <button
            type="button"
            id="btn-restart"
            style={{
              background: '#e67e22',
              color: '#fff',
              border: 'none',
              padding: '9px 18px',
              fontSize: '0.9em',
              fontWeight: 'bold',
              borderRadius: '5px',
              marginTop: '12px',
              cursor: 'pointer',
            }}
          >
            {tr.clockInAgain}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TetrisNotAVerbGame;