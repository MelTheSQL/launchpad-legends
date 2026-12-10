import React, { useMemo, useState } from 'react';
import type { LangCode } from '../types/app';

export interface DebriefDilemmaProps {
  lang?: LangCode | string;
  t?: Record<string, string>;
  enableSound?: boolean;
  enableHaptics?: boolean;
  onSaveGameScore?: (payload: {
    gameName: string;
    score: number;
    level: number;
  }) => void;
}

interface DebriefScenario {
  id: number;
  scenario: string;
  salLabel: string;
  cartKey: 'DAMAGED' | 'RTFC' | 'CRASHABLE' | 'ISOLATED' | 'OVERFLOW';
  cartName: string;
  hint: string;
  success: string;
  failure: string;
}

interface FeedbackState {
  isCorrect: boolean;
  message: string;
}

interface DebriefLocale {
  score: string;
  streak: string;
  tapHint: string;
  good: string;
  wrong: string;
  problemSolve: string;
  reAttempt: string;
  damaged: string;
  rtfc: string;
  crashable: string;
  notToday: string;
  overflow: string;
  nextBtn: string;
  belongs: string;
  saved: string;
  pts: string;
  streakWord: string;
}

const DEBRIEF_UI: Record<string, DebriefLocale> = {
  en: {
    score: 'SCORE',
    streak: 'STREAK',
    tapHint: '💡 Tap for Hint',
    good: '✅ GOOD CHOICE!',
    wrong: '❌ WRONG CART!',
    problemSolve: 'PROBLEM SOLVE',
    reAttempt: 'RE-ATTEMPT',
    damaged: 'DAMAGED',
    rtfc: 'RTFC',
    crashable: 'CRASHABLE',
    notToday: 'NOT TODAY',
    overflow: 'OV / OVERFLOW',
    nextBtn: 'NEXT -->',
    belongs: 'Belongs in',
    saved: 'Streak saved',
    pts: 'pts',
    streakWord: 'Streak',
  },
  es: {
    score: 'PUNTOS',
    streak: 'RACHA',
    tapHint: '💡 Toca para ver pista',
    good: '✅ ¡BUENA ELECCIÓN!',
    wrong: '❌ ¡CARRO EQUIVOCADO!',
    problemSolve: 'PROBLEM SOLVE',
    reAttempt: 'REINTENTO',
    damaged: 'DAÑADO',
    rtfc: 'RTFC',
    crashable: 'CRASHABLE',
    notToday: 'NO HOY',
    overflow: 'OV / OVERFLOW',
    nextBtn: 'SIGUIENTE -->',
    belongs: 'Pertenece a',
    saved: 'Racha guardada',
    pts: 'pts',
    streakWord: 'Racha',
  },
  fr: {
    score: 'SCORE',
    streak: 'SÉRIE',
    tapHint: '💡 Appuyez pour un indice',
    good: '✅ BON CHOIX !',
    wrong: '❌ MAUVAIS CHARIOT !',
    problemSolve: 'PROBLEM SOLVE',
    reAttempt: 'NOUVEL ESSAI',
    damaged: 'ENDOMMAGÉ',
    rtfc: 'RTFC',
    crashable: 'CRASHABLE',
    notToday: "PAS AUJOURD'HUI",
    overflow: 'OV / OVERFLOW',
    nextBtn: 'SUIVANT -->',
    belongs: 'Va dans',
    saved: 'Série enregistrée',
    pts: 'pts',
    streakWord: 'Série',
  },
  ht: {
    score: 'NÒT',
    streak: 'SERI',
    tapHint: '💡 Peze pou endis',
    good: '✅ BON CHWA!',
    wrong: '❌ MOVE CHARYO!',
    problemSolve: 'PROBLEM SOLVE',
    reAttempt: 'REESEYE',
    damaged: 'DOMAJE',
    rtfc: 'RTFC',
    crashable: 'CRASHABLE',
    notToday: 'PA JODIA',
    overflow: 'OV / OVERFLOW',
    nextBtn: 'PWOKSÈN -->',
    belongs: 'Li ale nan',
    saved: 'Seri sove',
    pts: 'pwen',
    streakWord: 'Seri',
  },
  hi: {
    score: 'स्कोर',
    streak: 'स्ट्रीक',
    tapHint: '💡 संकेत के लिए टैप करें',
    good: '✅ सही चुनाव!',
    wrong: '❌ गलत कार्ट!',
    problemSolve: 'प्रॉब्लम सॉल्व',
    reAttempt: 'पुनः प्रयास',
    damaged: 'क्षतिग्रस्त',
    rtfc: 'RTFC',
    crashable: 'क्रैशेबल',
    notToday: 'आज नहीं',
    overflow: 'OV / OVERFLOW',
    nextBtn: 'आगे -->',
    belongs: 'सही जगह:',
    saved: 'स्ट्रीक सेव:',
    pts: 'अंक',
    streakWord: 'स्ट्रीक',
  },
  ur: {
    score: 'اسکور',
    streak: 'اسٹریک',
    tapHint: '💡 اشارے کے لیے ٹیپ کریں',
    good: '✅ درست انتخاب!',
    wrong: '❌ غلط کارٹ!',
    problemSolve: 'پرابلم سالو',
    reAttempt: 'دوبارہ کوشش',
    damaged: 'خراب شدہ',
    rtfc: 'RTFC',
    crashable: 'کریش ایبل',
    notToday: 'آج نہیں',
    overflow: 'OV / OVERFLOW',
    nextBtn: 'اگلا -->',
    belongs: 'درست جگہ:',
    saved: 'اسٹریک محفوظ:',
    pts: 'پوائنٹس',
    streakWord: 'اسٹریک',
  },
};

const SCENARIOS_BY_LANG: Record<string, DebriefScenario[]> = {
  en: [
    {
      id: 1,
      scenario:
        "Driver says: 'Road closed.' You check Google Maps—it was a 10-minute fender bender cleared 2 hours ago. Package is fine.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Induct: Crashable (Green Bag)',
      hint: 'That driver may not have been able to access the location at that moment, but the situation has changed.',
      success: "Nice! It's coming a little late, but it's still coming today.",
      failure:
        "Really? They didn't say the Earth swallowed the road or something! When was the last time you saw an entire street shut down all day and night over a fender bender?",
    },
    {
      id: 2,
      scenario:
        "Package has a PURPLE label on it. Driver handed it back saying 'Customer pickup.'",
      salLabel: 'RTFC-Sortable',
      cartKey: 'RTFC',
      cartName: 'Problem Solve: RTFC / Crets (Yellow Bag)',
      hint: "Customers schedule pickups to return unwanted/damaged purchases. The purple label tells you immediately that's what it is.",
      success: "That's the one! More purple friends for CRETS.",
      failure:
        "NOPE! When CRETS go missing, it's a problem. Don't mix them up with the other carts.",
    },
    {
      id: 3,
      scenario:
        "Driver claimed package is a return because it wouldn't scan. First induct under URL1 spits out AMZL, but you Receive it on the Zebra device and try again and... boom: Fwd Cycle.",
      salLabel: 'AMZL',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Induct: Crashable (Green Bag)',
      hint: 'Driver got lazy or thought they knew better, but the Avery spoke the truth.',
      success:
        "Yep! Most of what they dismiss as 'cancelled' are definitely not. Well done making sure that customer gets their package ASAP!",
      failure:
        'Not quite! Always try to Receive and Induct again before assuming what an AMZL package is. Most of them are just stuck old statuses needing a reset.',
    },
    {
      id: 4,
      scenario:
        "Box sounds like a jar of marbles in a blender. It's rattling, crushed, and weeping unknown fluids.",
      salLabel: 'Fwd Cycle',
      cartKey: 'DAMAGED',
      cartName: 'Problem Solve: ICU (Orange & Black Bag)',
      hint: "Do you think it's ok to deliver, or does it need to go somewhere else first?",
      success:
        "Yeah, that one's for Problem Solve! They'll rescue it and repack it for tomorrow, or they'll process it as damaged so the refund/replacement goes out right away from the FC.",
      failure:
        'You put a leaking box in with non-damaged packages? On behalf of Problem Solve and all those other customers: REALLY??',
    },
    {
      id: 5,
      scenario:
        "Business Closed. It's a Bagel Shop and it's now 6:00 PM. Driver pulled up at noon and they were already gone for the day.",
      salLabel: 'Fwd Cycle',
      cartKey: 'ISOLATED',
      cartName: 'Re-Induct: Isolated (Blue Bag)',
      hint: 'Certain types of businesses have distinct hours.',
      success:
        'Common sense prevails. Hold for tomorrow and hope the driver gets there earlier this time.',
      failure:
        "You just became another post in the Flex drivers' Reddit complaint-fest. I hope that pointless business run wasn't also an hour from their home, at least!",
    },
    {
      id: 6,
      scenario:
        "An 80lb lawnmower box that barely fit on the table and looks like it could crush a Flex driver's hatchback.",
      salLabel: 'Fwd Cycle',
      cartKey: 'OVERFLOW',
      cartName: 'Noncon / Extra Cart (No Bag)',
      hint: "Extra Noncon Cart! Don't stuff an 80lb box in a tote bag.",
      success:
        "Yup! Park that chonker on the OV/Overflow cart so you don't fill up all the space on the others.",
      failure:
        'Good luck fitting anything else on the cart now. How many did you just crush putting it on there?',
    },
    {
      id: 7,
      scenario:
        'This laundry detergent box was crying soapy tears in the van. Its SAL label says OBFC-Sortable. Where does it go?',
      salLabel: 'Fwd Cycle',
      cartKey: 'DAMAGED',
      cartName: 'Problem Solve: ICU (Orange & Black Bag)',
      hint: 'What matters more here?',
      success:
        "That's the answer! It will need to be repacked or damaged out before anyone even thinks about what else it needs, so throw it in with the ones that are already damaged and destined for Problem Solve.",
      failure: 'Why?? Now all those other packages are getting damaged too!',
    },
    {
      id: 8,
      scenario:
        'Customer rejected this package because they ordered it while sleep-walking. Box is completely fine.',
      salLabel: 'OBFC-Sort',
      cartKey: 'RTFC',
      cartName: 'Problem Solve: Island of Misfit Toys (Yellow Bag)',
      hint: 'Not damaged, but going back to the FC.',
      success:
        "Yep, that's a cancelled package now! Off to be stowed to its pallet and back to the FC for restock. Note: If the driver hasn't marked it properly, force return it or have a manager put in a ticket.",
      failure:
        "Nope! It needs to be stowed to the RTFC pallets, and you just delayed that by mixing it up somewhere else. Note: Even if it's not inducting as a return yet, we already know they don't want it so why waste anyone's time?",
    },
    {
      id: 9,
      scenario:
        'An apathetic stower sent it on an adventure with the wrong driver, but it survived round one without a single scratch.',
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Induct: Crashable (Green Bag)',
      hint: 'Intact & eager to get to its customer at the next possible opportunity.',
      success:
        'It gets a second chance! On the green cart, going out with the next crash.',
      failure:
        "Wrong! Don't make the customer wait for nothing. What did they do to you??",
    },
    {
      id: 10,
      scenario:
        "It's addressed to an elementary school, but today is Sunday so of course it was locked tight when the driver pulled up. What's the plan?",
      salLabel: 'Fwd Cycle',
      cartKey: 'ISOLATED',
      cartName: 'Re-Induct: Isolated (Blue Bag)',
      hint: "There's nothing wrong with it, but there's no point trying again today.",
      success:
        "Good call! Keep it out of any crashes we do today and hold it for tomorrow's sort.",
      failure:
        'You want to send a school delivery back out on a Sunday evening? Bold strategy.',
    },
    {
      id: 11,
      scenario:
        "Package inducts as 'DS' or '3P ID'. Driver called it 'just extra' when dropping it off, and left without further explanation.",
      salLabel: 'DS',
      cartKey: 'RTFC',
      cartName: 'Problem Solve / Leadership Hand-off',
      hint: 'SWA or Missort!',
      success: 'Yes! This will get to where it belongs now.',
      failure:
        "Wrong! Drivers may not remember or care which site they just pulled into, but that doesn't mean our system is set up to route packages that aren't ours to the next driver!",
    },
    {
      id: 12,
      scenario:
        "You find a pile of packages with 'VT' labels. You haven't heard a word about Volume Transfer all day.",
      salLabel: 'VT',
      cartKey: 'OVERFLOW',
      cartName: 'Isolated VT Cart',
      hint: "Well, someone inducted them! Leadership has probably been chattering on Slack about it since 8 AM without telling us the plan.",
      success:
        "Safely separated! Sitting on their own cart ready for whatever we're supposed to read minds about today.",
      failure: "Noooooo! Don't mix it up, or it'll be a problem later.",
    },
    {
      id: 13,
      scenario:
        "Notoriously impatient driver marked it 'Unable to deliver: OTP Required' at lunchtime because the customer didn't answer the door after 10 seconds. It's 5:00 PM now.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Induct: Crashable (Green Bag)',
      hint: "We don't know the customer's work schedule any more than they know the driver's route schedule.",
      success:
        "Green Bag! Customers aren't psychic, and they have jobs and lives too. Bad timing happens. So we try again!",
      failure:
        "Not necessarily! Don't isolate OTPs automatically. Sometimes the details matter.",
    },
    {
      id: 14,
      scenario:
        "Driver claims: 'Unsafe due to dog.' You hear them tell another driver that the dog only barked at them from inside the house, but they knew they could get away with not delivering the package.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Induct: Crashable (Green Bag)',
      hint: 'Is it truly unsafe to deliver or... ??',
      success:
        'Crashable! Have it ready to send back out with someone who has a backbone and some work ethic.',
      failure:
        "I don't think so! Some customers have pets, and dogs bark when a stranger is outside. We aren't delaying a package unless there's a real safety issue.",
    },
    {
      id: 15,
      scenario:
        "Driver says: 'The road is closed for a block party.' They hand you a huge pile of packages, and you know we're doing a crash later.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Induct: Crashable (Green Bag)',
      hint: "That is a temporary situation, a lot of packages, and something a Flex driver might have luck with where a big van couldn't.",
      success: "Nice! It's coming a little late, but it's still coming today.",
      failure:
        "You didn't even try? You just made a lot of people wait over a party they didn't plan.",
    },
  ],
  es: [
    {
      id: 1,
      scenario:
        "El conductor dice: 'Calle cerrada.' Revisas Google Maps: fue un choque menor de 10 minutos despejado hace 2 horas. El paquete está bien.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Inducir: Crashable (Bolsa Verde)',
      hint: 'Ese conductor tal vez no pudo pasar en ese momento, pero la situación ya cambió.',
      success: '¡Bien! Llegará un poco tarde, pero sigue llegando hoy.',
      failure:
        '¿En serio? ¡No dijeron que la Tierra se tragó la calle! ¿Cuándo viste toda una calle cerrada día y noche por un choque leve?',
    },
    {
      id: 2,
      scenario:
        "El paquete tiene una etiqueta MORADA. El conductor lo devolvió diciendo 'Recolección del cliente.'",
      salLabel: 'RTFC-Sortable',
      cartKey: 'RTFC',
      cartName: 'Problem Solve: RTFC / Crets (Bolsa Amarilla)',
      hint: 'Los clientes programan recolecciones para devolver compras no deseadas o dañadas. La etiqueta morada te lo dice de inmediato.',
      success: '¡Exacto! Más amigos morados para CRETS.',
      failure:
        '¡NO! Cuando se pierden los CRETS es un problema. No los mezcles con los otros carros.',
    },
    {
      id: 3,
      scenario:
        'El conductor dijo que es devolución porque no escaneaba. Al inducir bajo URL1 sale AMZL, pero lo recibes en el Zebra, pruebas de nuevo y... ¡boom: Fwd Cycle!',
      salLabel: 'AMZL',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Inducir: Crashable (Bolsa Verde)',
      hint: 'El conductor tuvo flojera o creyó saber más, pero la etiqueta Avery dijo la verdad.',
      success:
        "¡Sí! La mayoría de los que descartan como 'cancelados' no lo están. ¡Buen trabajo asegurando que el cliente reciba su paquete pronto!",
      failure:
        '¡Casi no! Siempre intenta Recibir e Inducir de nuevo antes de asumir qué es un paquete AMZL.',
    },
    {
      id: 4,
      scenario:
        'La caja suena como un frasco de canicas en una licuadora. Traquetea, está aplastada y gotea líquidos desconocidos.',
      salLabel: 'Fwd Cycle',
      cartKey: 'DAMAGED',
      cartName: 'Problem Solve: ICU (Bolsa Naranja y Negra)',
      hint: '¿Crees que se puede entregar así, o necesita ir a otro lado primero?',
      success:
        '¡Sí, ese va a Problem Solve! Lo rescatarán y reempacarán para mañana, o lo procesarán como dañado para enviar reemplazo de inmediato.',
      failure:
        '¿Pusiste una caja goteando junto con paquetes sanos? En nombre de Problem Solve y los demás clientes: ¿¿EN SERIO??',
    },
    {
      id: 5,
      scenario:
        'Negocio cerrado. Es una tienda de bagels y ya son las 6:00 PM. El conductor llegó al mediodía y ya habían cerrado por el día.',
      salLabel: 'Fwd Cycle',
      cartKey: 'ISOLATED',
      cartName: 'Re-Inducir: Aislado (Bolsa Azul)',
      hint: 'Ciertos tipos de negocios tienen horarios específicos.',
      success:
        'Prevalece el sentido común. Guárdalo para mañana y esperemos que el conductor llegue más temprano.',
      failure:
        'Acabas de convertirte en otra queja en el Reddit de conductores Flex. ¡Al menos espero que ese viaje inútil no quedara a una hora de su casa!',
    },
    {
      id: 6,
      scenario:
        'Una caja de cortadora de césped de 80 lb que apenas cabe en la mesa y parece que aplastaría el auto de un conductor Flex.',
      salLabel: 'Fwd Cycle',
      cartKey: 'OVERFLOW',
      cartName: 'Noncon / Carro Extra (Sin Bolsa)',
      hint: '¡Carro extra Noncon! No metas una caja de 80 lb en una bolsa.',
      success:
        '¡Sí! Estaciona ese gigante en el carro OV/Overflow para no ocupar todo el espacio de los demás.',
      failure:
        'Buena suerte metiendo algo más en ese carro ahora. ¿Cuántos paquetes acabas de aplastar?',
    },
    {
      id: 7,
      scenario:
        'Esta caja de detergente lloraba lágrimas jabonosas en la camioneta. Su etiqueta SAL dice OBFC-Sortable. ¿A dónde va?',
      salLabel: 'Fwd Cycle',
      cartKey: 'DAMAGED',
      cartName: 'Problem Solve: ICU (Bolsa Naranja y Negra)',
      hint: '¿Qué importa más aquí?',
      success:
        '¡Esa es la respuesta! Habrá que reempacarlo o marcarlo como dañado antes que nada, así que ponlo con los dañados para Problem Solve.',
      failure:
        '¿¿Por qué?? ¡Ahora todos los demás paquetes también se están dañando!',
    },
    {
      id: 8,
      scenario:
        'El cliente rechazó este paquete porque lo pidió sonámbulo. La caja está completamente intacta.',
      salLabel: 'OBFC-Sort',
      cartKey: 'RTFC',
      cartName: 'Problem Solve: RTFC (Bolsa Amarilla)',
      hint: 'No está dañado, pero regresa al FC.',
      success:
        '¡Sí, ya es un paquete cancelado! Va al palé RTFC de vuelta al FC.',
      failure:
        '¡No! Debe ir a los palés RTFC; mezclarlo en otro carro solo retrasa el proceso.',
    },
    {
      id: 9,
      scenario:
        'Un estibador apático lo mandó de aventura con el conductor equivocado, pero sobrevivió la primera ronda sin un solo rasguño.',
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Inducir: Crashable (Bolsa Verde)',
      hint: 'Intacto y listo para llegar a su cliente en la próxima oportunidad.',
      success:
        '¡Tiene segunda oportunidad! Al carro verde para salir en el próximo crash.',
      failure: '¡Incorrecto! No hagas esperar al cliente por nada.',
    },
    {
      id: 10,
      scenario:
        'Va dirigido a una escuela primaria, pero hoy es domingo así que estaba cerrada con llave cuando llegó el conductor. ¿Cuál es el plan?',
      salLabel: 'Fwd Cycle',
      cartKey: 'ISOLATED',
      cartName: 'Re-Inducir: Aislado (Bolsa Azul)',
      hint: 'No tiene nada malo, pero no tiene sentido volver a intentarlo hoy.',
      success:
        '¡Buena decisión! Déjalo fuera de los crashes de hoy y guárdalo para mañana.',
      failure:
        '¿Quieres volver a enviar una entrega escolar un domingo por la noche? Estrategia audaz.',
    },
    {
      id: 11,
      scenario:
        "El paquete induce como 'DS' o '3P ID'. El conductor dijo 'es solo extra' al dejarlo y se fue sin explicar más.",
      salLabel: 'DS',
      cartKey: 'RTFC',
      cartName: 'Problem Solve / Entrega a Liderazgo',
      hint: '¡SWA o Missort!',
      success: '¡Sí! Así llegará a donde realmente pertenece.',
      failure:
        '¡Incorrecto! Puede que el conductor no recuerde a qué estación entró, pero nuestro sistema no enruta paquetes ajenos al siguiente conductor.',
    },
    {
      id: 12,
      scenario:
        "Encuentras una pila de paquetes con etiquetas 'VT'. No has oído ni una palabra sobre Volume Transfer en todo el día.",
      salLabel: 'VT',
      cartKey: 'OVERFLOW',
      cartName: 'Carro VT Aislado',
      hint: '¡Bueno, alguien los indujo! Seguro liderazgo lleva hablando en Slack desde las 8 AM sin avisarnos.',
      success:
        '¡Separados a salvo! En su propio carro listos para lo que sea que debamos adivinar hoy.',
      failure: '¡Nooooo! No los mezcles o será un problema más tarde.',
    },
    {
      id: 13,
      scenario:
        "Un conductor impaciente lo marcó 'No se pudo entregar: OTP requerido' al mediodía porque el cliente no abrió en 10 segundos. Ya son las 5:00 PM.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Inducir: Crashable (Bolsa Verde)',
      hint: 'No conocemos el horario laboral del cliente igual que ellos no conocen la ruta del conductor.',
      success:
        '¡Bolsa Verde! Los clientes no son psíquicos y también trabajan. ¡Intentémoslo de nuevo!',
      failure:
        '¡No necesariamente! No aísles los OTP automáticamente; los detalles importan.',
    },
    {
      id: 14,
      scenario:
        "El conductor dice: 'Inseguro por perro.' Lo escuchas contarle a otro que el perro solo ladró desde adentro de la casa, pero sabía que podía evitar entregarlo.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Inducir: Crashable (Bolsa Verde)',
      hint: '¿Es realmente inseguro entregar o...?',
      success:
        '¡Crashable! Déjalo listo para salir con alguien que sí tenga ética de trabajo.',
      failure:
        '¡No lo creo! Los perros ladran cuando hay un extraño afuera. No retrasamos paquetes sin un riesgo real.',
    },
    {
      id: 15,
      scenario:
        "El conductor dice: 'La calle está cerrada por una fiesta vecinal.' Te entrega una pila enorme de paquetes y sabes que habrá un crash más tarde.",
      salLabel: 'Fwd Cycle',
      cartKey: 'CRASHABLE',
      cartName: 'Re-Inducir: Crashable (Bolsa Verde)',
      hint: 'Es algo temporal, son muchos paquetes y un conductor Flex podría pasar donde una van grande no pudo.',
      success: '¡Bien! Llegará un poco tarde, pero sigue llegando hoy.',
      failure:
        '¿Ni siquiera lo intentaste? Hiciste esperar a mucha gente por una fiesta que ni planearon.',
    },
  ],
};

function getScenariosForLang(lang: string): DebriefScenario[] {
  return SCENARIOS_BY_LANG[lang] || SCENARIOS_BY_LANG.en;
}

const SquareSwatch: React.FC<{ color: string; border?: string }> = ({
  color,
  border,
}) => (
  <span
    aria-hidden="true"
    style={{
      display: 'inline-block',
      width: 12,
      height: 12,
      borderRadius: 2,
      backgroundColor: color,
      border: border ? `1px solid ${border}` : 'none',
      flexShrink: 0,
    }}
  />
);

export const DebriefDilemmaGame: React.FC<DebriefDilemmaProps> = ({
  lang = 'en',
  t = {},
  enableSound = true,
  enableHaptics = true,
  onSaveGameScore,
}) => {
  const baseUi = DEBRIEF_UI[lang] || DEBRIEF_UI.en;
  const scenarios = useMemo(() => getScenariosForLang(lang), [lang]);

  const [currentScenarioIndex, setCurrentScenarioIndex] = useState<number>(0);
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameStreak, setGameStreak] = useState<number>(0);
  const [lastFeedback, setLastFeedback] = useState<FeedbackState | null>(null);
  const [hintOpen, setHintOpen] = useState<boolean>(false);

  const currentScenario =
    scenarios[currentScenarioIndex % scenarios.length] || scenarios[0];

  const playAudioCue = (type: 'success' | 'error') => {
    if (enableSound === false || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'success') {
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          1760,
          audioCtx.currentTime + 0.15
        );
      } else {
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          110,
          audioCtx.currentTime + 0.25
        );
      }

      osc.start();
      gain.gain.exponentialRampToValueAtTime(
        0.00001,
        audioCtx.currentTime + (type === 'success' ? 0.15 : 0.25)
      );
      osc.stop(
        audioCtx.currentTime + (type === 'success' ? 0.15 : 0.25)
      );
      osc.onended = () => {
        void audioCtx.close();
      };
    } catch {
      // ignore audio errors
    }
  };

  const triggerHaptic = (type: 'success' | 'error') => {
    if (enableHaptics === false) return;
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(type === 'success' ? 50 : [80, 40, 80]);
    }
  };

  const handleSelectCart = (choice: DebriefScenario['cartKey']) => {
    if (!currentScenario) return;

    const selectedChoice = choice.trim().toUpperCase();
    const expectedChoice = currentScenario.cartKey.trim().toUpperCase();
    const isCorrect = selectedChoice === expectedChoice;

    if (isCorrect) {
      const earned = 100 + gameStreak * 10;
      const nextScore = gameScore + earned;
      const nextStreak = gameStreak + 1;

      playAudioCue('success');
      triggerHaptic('success');

      setGameScore(nextScore);
      setGameStreak(nextStreak);
      setLastFeedback({
        isCorrect: true,
        message: `${currentScenario.success || baseUi.good} (+${earned} ${baseUi.pts} • ${nextStreak}x ${baseUi.streakWord})`,
      });
    } else {
      playAudioCue('error');
      triggerHaptic('error');

      const finalScore = gameScore;
      if (finalScore > 0) {
        onSaveGameScore?.({
          gameName: 'Debrief Dilemma',
          score: finalScore,
          level: Math.max(1, gameStreak),
        });
      }

      const targetLabel = currentScenario.cartName || expectedChoice;
      const snark = currentScenario.failure || '';
      setLastFeedback({
        isCorrect: false,
        message: `${baseUi.belongs} ${targetLabel}. ${snark}${finalScore > 0 ? ` (${baseUi.saved}: ${finalScore} ${baseUi.pts}!)` : ''}`,
      });
      setGameScore(0);
      setGameStreak(0);
    }
  };

  const handleNextScenario = () => {
    setLastFeedback(null);
    setHintOpen(false);
    setCurrentScenarioIndex((prev) => prev + 1);
  };

  const cartButtonStyle = (
    glowColor: string,
    borderColor: string,
    isCorrectTarget: boolean
  ): React.CSSProperties => ({
    background:
      'linear-gradient(180deg, rgba(161, 161, 170, 0.22) 0%, rgba(39, 39, 42, 0.94) 22%, rgba(24, 24, 27, 0.98) 100%)',
    border: `1.5px solid ${isCorrectTarget ? '#22c55e' : borderColor}`,
    borderRadius: 10,
    padding: '11px 10px',
    color: '#f8fafc',
    fontWeight: 800,
    fontSize: '0.82rem',
    letterSpacing: '0.03em',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.22), 0 4px 12px rgba(0,0,0,0.65), 0 0 14px ${glowColor}`,
    transition: 'transform 120ms ease, border-color 120ms ease',
  });

  const isAnswered = lastFeedback !== null;
const expectedKey = String(currentScenario.cartKey || '')
  .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
  .trim() || baseUi.damaged;

  return (
    <div
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      style={{
        backgroundColor: '#06070a',
        color: '#f8fafc',
        border: '1.5px solid #27272a',
        borderRadius: 12,
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Top Brief Card: Score, SAL Badge, Streak, Scenario, Hint, Feedback */}
      <div
        style={{
          backgroundColor: '#121318',
          border: '1px solid #2e2e36',
          borderRadius: 10,
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              color: '#eab308',
              fontWeight: 800,
              fontSize: '0.75rem',
            }}
          >
            {baseUi.score}:{' '}
            <span style={{ color: '#ffffff', fontSize: '0.88rem' }}>
              {gameScore}
            </span>
          </div>

          <div
            dir="ltr"
            style={{
              backgroundColor: '#ffffff',
              color: '#000000',
              border: '1.5px solid #000000',
              borderRadius: 5,
              padding: '2px 10px',
              fontFamily: 'monospace',
              fontWeight: 900,
              fontSize: '0.8rem',
              letterSpacing: '0.4px',
            }}
          >
            SAL: {currentScenario.salLabel || 'Fwd Cycle'}
          </div>

          <div
            style={{
              color: '#22c55e',
              fontWeight: 800,
              fontSize: '0.75rem',
            }}
          >
            {baseUi.streak}:{' '}
            <span style={{ color: '#ffffff', fontSize: '0.88rem' }}>
              {gameStreak}
            </span>{' '}
            🔥
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#1e1f26',
            border: '1px solid #eab308',
            borderRadius: 8,
            padding: '10px 12px',
            textAlign: 'center',
            color: '#ffffff',
            fontSize: '0.84rem',
            fontWeight: 600,
            lineHeight: 1.38,
          }}
        >
          &ldquo;{currentScenario.scenario}&rdquo;
        </div>

        {currentScenario.hint && (
          <div
            style={{
              backgroundColor: '#09090b',
              border: '1px solid #27272a',
              borderRadius: 6,
              padding: '5px 10px',
              fontSize: '0.74rem',
            }}
          >
            <button
              type="button"
              onClick={() => setHintOpen((o) => !o)}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: '#facc15',
                fontWeight: 700,
                fontSize: '0.74rem',
                cursor: 'pointer',
                width: '100%',
                textAlign: lang === 'ur' ? 'right' : 'left',
              }}
            >
              {baseUi.tapHint}
            </button>
            {hintOpen && (
              <div
                style={{
                  marginTop: 5,
                  paddingTop: 5,
                  borderTop: '1px solid #27272a',
                  color: '#e4e4e7',
                  lineHeight: 1.35,
                }}
              >
                {currentScenario.hint}
              </div>
            )}
          </div>
        )}

        {lastFeedback && (
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 8,
              backgroundColor: lastFeedback.isCorrect ? '#14532d' : '#7f1d1d',
              border: `1.5px solid ${lastFeedback.isCorrect ? '#22c55e' : '#ef4444'}`,
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: '0.82rem',
                color: lastFeedback.isCorrect ? '#4ade80' : '#fca5a5',
                marginBottom: 2,
              }}
            >
              {lastFeedback.isCorrect ? baseUi.good : baseUi.wrong}
            </div>
            <div style={{ fontSize: '0.76rem', lineHeight: 1.32 }}>
              {lastFeedback.message}
            </div>
          </div>
        )}
      </div>

      {/* Night Launchpad Steel Pick-Cart Deck */}
      <div
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(250, 204, 21, 0.08), transparent 65%), #0b0d12',
          border: '1px solid #27272a',
          borderRadius: 10,
          padding: '10px 10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 10,
          }}
        >
          {/* Left Column: PROBLEM SOLVE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                textAlign: 'center',
                fontSize: '0.7rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#cbd5e1',
              }}
            >
              {baseUi.problemSolve}
            </div>

            <button
  type="button"
  onClick={() => handleSelectCart('DAMAGED')}
  style={cartButtonStyle(
    'rgba(249, 115, 22, 0.18)',
    '#f97316',
    isAnswered && expectedKey === 'DAMAGED'
  )}
>
  <SquareSwatch color="#09090b" border="#f97316" />
  <span>{baseUi.damaged}</span>
  <SquareSwatch color="#f97316" />
</button>

            <button
              type="button"
              onClick={() => handleSelectCart('RTFC')}
              style={cartButtonStyle(
                'rgba(234, 179, 8, 0.18)',
                '#eab308',
                isAnswered && expectedKey === 'RTFC'
              )}
            >
              <SquareSwatch color="#eab308" />
              <span>{baseUi.rtfc}</span>
              <SquareSwatch color="#eab308" />
            </button>
          </div>

          {/* Right Column: RE-ATTEMPT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                textAlign: 'center',
                fontSize: '0.7rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#cbd5e1',
              }}
            >
              {baseUi.reAttempt}
            </div>

            <button
              type="button"
              onClick={() => handleSelectCart('CRASHABLE')}
              style={cartButtonStyle(
                'rgba(34, 197, 94, 0.18)',
                '#22c55e',
                isAnswered && expectedKey === 'CRASHABLE'
              )}
            >
              <SquareSwatch color="#22c55e" />
              <span>{baseUi.crashable}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectCart('ISOLATED')}
              style={cartButtonStyle(
                'rgba(59, 130, 246, 0.18)',
                '#3b82f6',
                isAnswered && expectedKey === 'ISOLATED'
              )}
            >
              <SquareSwatch color="#3b82f6" />
              <span>{baseUi.notToday}</span>
            </button>
          </div>
        </div>

        {/* Dedicated 5th Cart: OV / OVERFLOW (No Bag) */}
        <button
          type="button"
          onClick={() => handleSelectCart('OVERFLOW')}
          style={{
            ...cartButtonStyle(
              'rgba(148, 163, 184, 0.16)',
              '#71717a',
              isAnswered && expectedKey === 'OVERFLOW'
            ),
            width: '100%',
          }}
        >
          <span aria-hidden="true">📦</span>
          <span>{baseUi.overflow}</span>
        </button>
      </div>

      {/* Distinct Next Scenario Action Bar */}
      <button
        type="button"
        onClick={handleNextScenario}
        style={{
          width: '100%',
          padding: '10px 14px',
          borderRadius: 9,
          border: '1px solid #4ade80',
          backgroundColor: '#22c55e',
          color: '#050608',
          fontWeight: 900,
          fontSize: '0.88rem',
          letterSpacing: '0.04em',
          cursor: 'pointer',
          boxShadow: '0 0 14px rgba(34, 197, 94, 0.25)',
        }}
      >
        {t.btnDebriefNext || baseUi.nextBtn}
      </button>
    </div>
  );
};

export default DebriefDilemmaGame;