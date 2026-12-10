import { EXTRA_CHAMPIONS } from './extraChampions';
import { RIVAL_GUIDES_CORE, type RivalTacticalGuide } from './rivalSkillGuidesCore';
import { RIVAL_GUIDES_EXTRA } from './rivalSkillGuidesExtra';

export type DifficultyLevel = 'Extrema' | 'Alta' | 'Media' | 'Favorable';

export type MidArchetype =
  | 'Magos de Poke'
  | 'Asesinos'
  | 'Control y Escala'
  | 'Luchadores / Tiradores'
  | 'Tanques y Flex';

export interface RivalSkillsSummary {
  passive: string;
  skill1: string;
  skill2: string;
  skill3: string;
  skill4: string;
}

export interface MidMatchup {
  id: string;
  champion: string;
  archetype: MidArchetype;
  isCoreMid?: boolean;
  waveStyle: 'ranged' | 'melee';
  difficulty: DifficultyLevel;
  levelAdvantage: string;
  rivalSkills: RivalSkillsSummary;
  skillOrderEarly: string;
  skillMaxOrder: string;
  skillOrderReason: string;
  dodgeWithMoveOr3: string[];
  blockWithMist2: string[];
  mist2Rule: string;
  runes: {
    keystone: string;
    resolve: string[];
    secondary: string;
    summoners: string;
  };
  items: {
    firstBack: string;
    bootsAndEnchant: string;
    core: string[];
    situational: string[];
  };
  howToPlayEarly: string;
  howToPlayMid: string;
  emeraldMistake: string;
  allInCombo: string;
  cdWindowSec: number;
}

export interface MistScenario {
  id: string;
  label: string;
  title: string;
  rivalName: string;
  gwenX: number;
  mageX: number;
  wActive: boolean;
  wCenterX: number;
  usedE: boolean;
  isErrorCase?: boolean;
  summary: string;
  tacticalNote: string;
  hpSaved: number;
}

export interface WaveStep {
  wave: number;
  timestamp: string;
  minions: string;
  hpGoal: string;
  waveState: string;
  action: string;
  avoid: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  why: string;
  ifPoke: string;
  ifMelee: string;
}

export const CORE_MID_MATCHUPS: MidMatchup[] = [
  // ================= MAGOS DE POKE =================
  {
    id: 'orianna',
    champion: 'Orianna',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Extrema',
    levelAdvantage: 'Nv. 1-4 Orianna · Nv. 5+ Gwen (con Habilidad 2)',
    rivalSkills: {
      passive: 'Sus básicos acumulan daño mágico adicional si golpea seguido al mismo objetivo.',
      skill1: 'Orden: Atacar — Mueve la bola a una zona dañando todo a su paso (cooldown muy corto).',
      skill2: 'Orden: Disonancia — Pulso alrededor de la bola que daña, ralentiza enemigos y acelera a Orianna.',
      skill3: 'Orden: Proteger — Atrae la bola hacia un aliado otorgando escudo y armadura/RM.',
      skill4: 'Orden: Onda de Choque (Ulti) — Explosión que jala y aturde en área alrededor de la bola.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Subes la 1 primero para asegurar súbditos cuerpo a cuerpo desde distancia segura y la 2 al nivel 3 para cubrir el cañón.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Bola) + 2 (Disonancia): camina en diagonal hacia un lado antes de que mueva la bola.',
      'Habilidad 4 (Ulti - Onda de Choque): guarda tu 3 para salir del círculo de su bola apenas veas la animación.',
    ],
    blockWithMist2: [
      'Bloquea su combo 1 + 2 completo mientras Orianna siga fuera del círculo de tu Niebla (2).',
      'Bloquea su 4 (Ulti) si lanzas tu 2 en el instante previo y ella está fuera del borde.',
    ],
    mist2Rule:
      'Nunca te pares en el centro de tu 2: quédate en el borde delantero para dar tu 1 al cañón sin recibir daño.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Cede el empuje en las primeras dos oleadas y no regales vida por súbditos lejanos. Usa Sobre la Marcha + Fuerzas Renovadas para llegar sano al primer back de 1200g y comprar Botas de Mercurio.',
    howToPlayMid:
      'A partir de nivel 5, espera a que Orianna envíe su bola lejos para limpiar. Inicia con 4 (1.ª aguja) para ralentizarla, usa 3 + 2 hacia adelante para arrastrar la niebla y remata con 1 cargada + 4 (2.ª y 3.ª).',
    emeraldMistake:
      'Gastar tu 2 al nivel 2 por un súbdito común y quedar 18 segundos vulnerable sin defensa.',
    allInCombo: '4 (1.ª) → 3 + 2 en el borde → 2 básicos → 1 (4 cargas) → 4 (2.ª y 3.ª) + Ignición',
    cdWindowSec: 6,
  },
  {
    id: 'syndra',
    champion: 'Syndra',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Syndra · Nv. 5+ Gwen si bloqueas su 3',
    rivalSkills: {
      passive: 'Mejora sus habilidades conforme junta esquirlas de ira (ejecuta a poca vida con la 4).',
      skill1: 'Esfera Oscura — Invoca una esfera mágica en área (puede moverse mientras la lanza).',
      skill2: 'Fuerza de Voluntad — Agarra y arroja una esfera o súbdito ralentizando en el impacto.',
      skill3: 'Dispersar a los Débiles — Empuja hacia atrás y lanza las esferas en el suelo para aturdir.',
      skill4: 'Poder Desatado (Ulti) — Dispara todas sus esferas activas sobre un solo objetivo.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Necesitas la 3 al nivel 2 para esquivar sus esferas y la 2 al nivel 3 para anular su empujón con aturdimiento.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Esferas) y 2 (Lanzamiento): muévete en zigzag lateral para no alinearte con esferas en el suelo.',
      'Habilidad 3 (Empujón + Stun): usa tu 3 en diagonal cuando veas una esfera entre ella y tú.',
    ],
    blockWithMist2: [
      'Bloquea por completo su 3 (Empujón/Stun) si Syndra está fuera del círculo.',
      'Bloquea toda su Habilidad 4 (Ulti) si activas tu 2 antes de que salgan las esferas y ella quede fuera.',
    ],
    mist2Rule:
      'Reacciona a la animación de sus manos al empujar la esfera; sin su 3 tienes 15 segundos para cazarla.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Mantente lejos de tus propios súbditos a poca vida para que no te golpee con su 1 mientras farmea. Sal con más de 75% de vida de la oleada 3.',
    howToPlayMid:
      'Apenas gaste su 3 para intentar alejarte y choque con tu Niebla (2), salta con 3 encima de ella. Compra Reloj de Arena de Zhonya para sobrevivir su 4 si te sorprende.',
    emeraldMistake:
      'Lanzar tu 3 en línea recta contra ella cuando todavía tiene su 3 lista: te corta el salto y te aturde.',
    allInCombo: 'Bloquea su 3 con 2 → 3 + básicos → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª) + Zhonya (Estasis) si lanza 4',
    cdWindowSec: 15,
  },
  {
    id: 'viktor',
    champion: 'Viktor',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Viktor · Nv. 5+ Gwen desde flanco',
    rivalSkills: {
      passive: 'Al conseguir súbditos y bajas mejora permanentemente sus habilidades básicas y la 4.',
      skill1: 'Sifón de Poder — Dispara un rayo que da escudo y potencia su siguiente básico con daño y velocidad.',
      skill2: 'Campo Gravitatorio — Crea una zona que ralentiza y aturde tras 1.5s dentro.',
      skill3: 'Rayo Hextech — Traza un láser recto casi instantáneo que limpia oleadas y pokea lejos.',
      skill4: 'Tormenta del Caos (Ulti) — Nube eléctrica móvil que interrumpe canalizaciones y pega continuo.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 1 limpia súbditos rápidos cuando empuja con láser y la 3 te permite cerrar distancia tras gastar su 3.',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Láser Hextech): colócate al costado opuesto de tus súbditos para que no pueda pegarte a ti y a la oleada.',
      'Habilidad 2 (Campo Gravitatorio): sal rápido del círculo con tu 3 antes de quedar inmovilizada.',
    ],
    blockWithMist2: [
      'Bloquea su 3 (Láser) y su 1 si está fuera del borde.',
      'Anula el aturdimiento de su 2 (Campo) y el daño inicial de su 4 (Ulti) si Viktor queda fuera de tu Niebla.',
    ],
    mist2Rule:
      'No gastes la 2 por un láser suelto; guárdala para la oleada de cañón o el momento de lanzarte encima.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Cintomisil Hextech'],
    },
    howToPlayEarly:
      'No te pares nunca detrás de tus súbditos. Oblígalo a elegir entre usar su láser en la oleada o en ti, y aguanta hasta comprar Botas de Mercurio.',
    howToPlayMid:
      'En nivel 5 busca un ángulo lateral, lanza 4 (1.ª) y entra con 3 + 2. Cintomisil Hextech te da el alcance extra cuando Viktor usa el aumento de velocidad de su 1.',
    emeraldMistake:
      'Alinearte detrás de tus súbditos a poca vida recibiendo doble valor de su láser 3.',
    allInCombo: '4 (1.ª) lateral → 3 + 2 → básicos → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 10,
  },
  {
    id: 'lux',
    champion: 'Lux',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Muy favorable a Gwen',
    rivalSkills: {
      passive: 'Sus habilidades dejan una marca luminosa que detona con su siguiente básico o con la 4.',
      skill1: 'Hechizo Luminoso — Proyectil recto que inmoviliza hasta a dos objetivos.',
      skill2: 'Barrera Prismática — Lanza su varita otorgando escudo en ida y vuelta.',
      skill3: 'Singularidad Brillante — Crea un círculo amplio que ralentiza y explota tras unos segundos.',
      skill4: 'Chispa Final (Ulti) — Láser de rango global/extenso con enfriamiento corto.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Subir la 3 al nivel 2 te deja esquivar su 1 o su 3 en área, y la 2 al nivel 3 neutraliza todo su combo.',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Círculo lento): sal del centro caminando hacia un costado antes de que la detone.',
      'Habilidad 1 (Inmovilizar) y 4 (Ulti - Láser): esquívalos lateralmente con tu 3 si tu 2 está en enfriamiento.',
    ],
    blockWithMist2: [
      'Bloquea su 1 (Inmovilizar) al lanzarte encima.',
      'Bloquea su 4 (Ulti - Chispa Final) desde cualquier distancia si Lux está fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Guarda tu 2 casi exclusivamente para anular su 1 cuando entres o su 4 cuando estés a poca vida.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Mantente fuera de la oleada cuando Lux cargue su 3. Si falla su 1 intentando atraparte, camina hacia ella con tu 3 y pégale un trade corto.',
    howToPlayMid:
      'En nivel 5 es uno de los mejores matchups para Gwen. Apenas veas que tira su 1 o 3 en los súbditos, inicia con 4 (1.ª) + 3 + 2 y la borras antes de que vuelva a su torre.',
    emeraldMistake:
      'Correr en línea recta hacia ella regalándole su 1 y comiéndote 1 + 3 + 4 completos.',
    allInCombo: '2 bloquea su 1 → 3 hacia adelante → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª) + Ignición',
    cdWindowSec: 10,
  },
  {
    id: 'ahri',
    champion: 'Ahri',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Gwen gana si bloquea su 3',
    rivalSkills: {
      passive: 'Al acumular esencias tras habilidades se cura vida; cada derribo otorga carga extra de su 4.',
      skill1: 'Orbe del Engaño — Lanza un orbe mágico que vuelve infligiendo daño verdadero al regreso.',
      skill2: 'Fuego Zorruno — Invoca 3 llamas que persiguen objetivos y le dan velocidad de movimiento.',
      skill3: 'Encanto — Proyectil recto que enamora y atrae hacia ella anulando acciones.',
      skill4: 'Impulso Espiritual (Ulti) — Tres desplazamientos rápidos lanzando descargas mágicas.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 3 esquiva la vuelta de su orbe (1) y la 2 bloquea su Encanto (3).',
    dodgeWithMoveOr3: [
      'Habilidad 1 (regreso verdadero): da un paso lateral con tu 3 para que no te golpee la vuelta del orbe.',
      'Habilidad 3 (Encanto): escóndete detrás de súbditos cuerpo a cuerpo.',
    ],
    blockWithMist2: [
      'Bloquea su 3 (Encanto) por completo cuando te lances encima.',
      'Bloquea el regreso de su 1 y las llamas de su 2 mientras Ahri esté fuera del círculo.',
    ],
    mist2Rule:
      'Reserva tu 2 para anular el Encanto (3) cuando entres al nivel 5.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Leyenda: Celeridad',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Detrás de los súbditos no puede enamorarte. Castiga los 7 segundos de enfriamiento cada vez que use su 1 para empujar.',
    howToPlayMid:
      'Al nivel 5 entra primero con 4 (1.ª) + básicos para forzar el primer salto de su 4 (Ulti), y recién ahí suelta tu 1 con 4 cargas para no fallar el daño verdadero.',
    emeraldMistake:
      'Soltar tu 1 de 4 cargas antes de que Ahri use su primer desplazamiento de 4.',
    allInCombo: '2 bloquea su 3 → 4 (1.ª) + básicos → espera su salto 4 → 1 (4 cargas) + 4 (2.ª y 3.ª)',
    cdWindowSec: 12,
  },
  {
    id: 'vex',
    champion: 'Vex',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Vex · Nv. 5+ Gwen si bloqueas su Miedo y su 4',
    rivalSkills: {
      passive: 'Carga Fatalidad (barra roja) para aplicar Miedo en su siguiente habilidad; marca a quien use dashes.',
      skill1: 'Proyectil Mistral — Lanza una onda sombría que acelera a mitad de camino.',
      skill2: 'Espacio Personal — Se otorga escudo y explota alrededor (aplica Miedo si la barra roja está llena).',
      skill3: 'Oscuridad Creciente — Círculo a distancia que ralentiza y marca con Penumbra.',
      skill4: 'Sombra Surgente (Ulti) — Marca a un enemigo lejano para volar directo hacia él; se reinicia con bajas.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 anula sus habilidades a distancia y te protege si Vex tiene la barra roja de Miedo cargada.',
    dodgeWithMoveOr3: [
      'Habilidad 1 y 3: camina de lado y no uses tu 3 sin necesidad cuando Vex tenga marca lista.',
      'Habilidad 4 (Ulti): esquiva la sombra inicial con tu 3 lateralmente.',
    ],
    blockWithMist2: [
      'Bloquea su 1, su 3 y el proyectil inicial de su 4 (Ulti) si Vex está fuera del círculo.',
    ],
    mist2Rule:
      'No uses tu 3 cerca de Vex mientras tenga su barra roja de Miedo lista; espera a que la gaste en la oleada.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Vex castiga a campeones con dash (tu 3). Juega paciente y camina en diagonal hasta que gaste su Miedo rojo en los súbditos.',
    howToPlayMid:
      'Sin su barra roja ni su 2 (escudo), Vex no puede frenarte. Entra con 4 (1.ª) caminando y guarda tu 3 para seguirla.',
    emeraldMistake:
      'Saltar con tu 3 encima de ella justo cuando tiene la barra de Miedo lista, comiéndote Miedo + 2 + 1 + marca.',
    allInCombo: 'Espera que gaste Miedo → 2 + 4 (1.ª) → 3 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 12,
  },
  {
    id: 'ziggs',
    champion: 'Ziggs',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Ziggs · Nv. 5+ Gwen con Cintomisil Hextech/4',
    rivalSkills: {
      passive: 'Mecha Corta — Cada pocos segundos su básico pega daño mágico extra (doble contra torres).',
      skill1: 'Bomba Rebotante — Lanza una bomba que rebota hasta 2 veces y explota en área.',
      skill2: 'Carga Concentrada — Explosivo que lo impulsa lejos, empuja enemigos y destruye torres bajas de vida.',
      skill3: 'Campo de Minas — Deja un campo de bombas que ralentizan y dañan al pisarlas.',
      skill4: 'Megabomba Infernal (Ulti) — Bomba masiva de muy largo alcance con daño crítico en el centro.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Maxear la 1 iguala la limpieza de oleadas para proteger tu torre de Mid.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Bombas rebotantes): no te pares encima de tus súbditos porque el rebote explota en área.',
      'Habilidad 4 (Ulti - Megabomba): usa tu 3 para salir del círculo rojo central antes de que caiga.',
    ],
    blockWithMist2: [
      'Bloquea su 2 (Carga Concentrada) para que no pueda empujarte hacia atrás al entrar.',
      'Anula sus minas (3), bombas (1) y su 4 (Ulti) si Ziggs está fuera de tu círculo.',
    ],
    mist2Rule:
      'Usa tu 2 al cruzar la mitad de la línea para limpiar el cañón o al entrar para ignorar sus minas (3) y salto (2).',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Trascendencia',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Cintomisil Hextech', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Aléjate de la oleada para no comer daño gratis de su 1 y limpia bajo torre con tu 1 cargada.',
    howToPlayMid:
      'No lo persigas por toda la línea. Empuja rápido cuando haga back y rota a peleas de objetivo. En 1v1 al 5, entra con 4 (1.ª) + Cintomisil Hextech + 3 + 2.',
    emeraldMistake:
      'Perseguir a Ziggs comiendo sus minas (3) mientras pierdes dos oleadas y placas de torre.',
    allInCombo: '4 (1.ª) → 3 + 2 (evita su 2 desde fuera) → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 16,
  },
  {
    id: 'zoe',
    champion: 'Zoe',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Zoe · Nv. 5+ Gwen si bloqueas su 3',
    rivalSkills: {
      passive: 'Tras lanzar una habilidad, su próximo básico pega daño mágico instantáneo.',
      skill1: 'Pádel Estelar — Dispara una estrella hacia atrás y luego la redirige hacia adelante con daño según distancia.',
      skill2: 'Ladrona de Hechizos — Recoge destellos y hechizos enemigos del suelo para usarlos gratis.',
      skill3: 'Burbuja Dormilona — Bola que atraviesa muros y deja dormido al objetivo tras breve retraso.',
      skill4: 'Salto de Portal (Ulti) — Teletransporta a Zoe 1 segundo hacia adelante y la devuelve siempre al punto inicial.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 3 te permite saltar al punto de retorno de su portal (4) y la 2 bloquea su burbuja dormilona (3).',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Estrella): escóndete siempre detrás de tus súbditos cuerpo a cuerpo para tapar su disparo.',
      'Habilidad 3 (Burbuja por muro): no camines pegada a las paredes laterales sin visión.',
    ],
    blockWithMist2: [
      'Bloquea su 3 (Burbuja Dormilona) por completo si Zoe está fuera de tu Niebla (2).',
      'Bloquea el disparo largo de su 1 cuando intente rematarte desde la niebla de guerra.',
    ],
    mist2Rule:
      'Apenas veas que Zoe abre el portal de su 4 (Ulti) hacia adelante, activa tu 2 en el acto.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Impacto Súbito',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Velo de la Banshee', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Juega pegada a tus súbditos para bloquear su 1 y coloca centinelas en los arbustos de río para ver sus ángulos de burbuja.',
    howToPlayMid:
      'Cuando Zoe use su 4 hacia adelante, prepara tu 1 con cargas y apunta al portal donde SIEMPRE regresa: es un blanco inmóvil garantizado.',
    emeraldMistake:
      'Quedarte dormida frente a los muros de río sin activar tu 2 antes de que la burbuja te alcance.',
    allInCombo: '2 al ver su portal 4 → 3 al punto de retorno → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 14,
  },
  {
    id: 'seraphine',
    champion: 'Seraphine',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Seraphine push · Nv. 5+ Gwen gana 1v1',
    rivalSkills: {
      passive: 'Cada 3 habilidades lanza la siguiente dos veces; acumula notas musicales en aliados para básicos largos.',
      skill1: 'Nota Alta — Área mágica que pega más daño cuanta menos vida tenga el objetivo.',
      skill2: 'Sonido Envolvente — Escudo grupal y velocidad; si ya tiene escudo, también cura.',
      skill3: 'Clímax Musical — Onda recta que ralentiza (inmoviliza si ya estabas ralentizada o con doble cast).',
      skill4: 'Bis (Ulti) — Onda larga que encanta a los enemigos y extiende su rango al tocar campeones.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Maxear la 1 iguala su limpieza de oleadas para evitar quedar encerrada bajo torre.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Nota Alta) y 3 (Onda): párate a un lado de tus súbditos para no regalar poke mientras limpia.',
      'Habilidad 4 (Ulti - Bis): usa tu 3 lateralmente si tu 2 está en enfriamiento.',
    ],
    blockWithMist2: [
      'Bloquea su 4 (Ulti - Bis) y su 3 doble si Seraphine está fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Guarda tu 2 para anular su 4 (Ulti) o su 3 cargada cuando vayas a matarla.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Limpia rápido con tu 1 sin alinearte con la oleada. Su daño en 1v1 temprano es bajo si evitas su doble 3.',
    howToPlayMid:
      'En nivel 5 la derrotas sin problema. Si su 4 (Ulti) choca contra el borde de tu Niebla (2), queda completamente vendida.',
    emeraldMistake:
      'Alinearte detrás de los súbditos permitiendo que su 3 doble te inmovilice gratis.',
    allInCombo: '2 bloquea su 3/4 → 4 (1.ª) → 3 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 12,
  },
  {
    id: 'morgana',
    champion: 'Morgana',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Neutro · Nv. 5+ Gwen escala mejor',
    rivalSkills: {
      passive: 'Se cura un porcentaje del daño mágico infligido con sus habilidades a campeones y súbditos grandes.',
      skill1: 'Hechizo Oscuro — Proyectil recto que inmoviliza durante mucho tiempo.',
      skill2: 'Sombra Atormentadora — Charco en el suelo que quema continuo y reduce su enfriamiento al dañar.',
      skill3: 'Escudo Negro — Escudo antimágico que vuelve inmune al control de masas mientras dure.',
      skill4: 'Grilletes del Alma (Ulti) — Cadenas a enemigos cercanos que ralentizan y aturden tras 3 segundos.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 inflige daño verdadero en el centro que ignora el Escudo Negro (3) de Morgana.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Jaula): escóndete detrás de súbditos o usa tu 3 lateralmente.',
      'Habilidad 2 (Charco): no te quedes parada encima dando básicos innecesarios.',
    ],
    blockWithMist2: [
      'Bloquea su 1 (Jaula) y el daño del charco (2) si Morgana está fuera de tu círculo.',
      'Rompe las cadenas de su 4 (Ulti) si ella queda fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Si Morgana entra dentro de tu 2 para tirar su 4 (Ulti), sal del borde arrastrando la niebla o aléjate con tu 3.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Leyenda: Celeridad',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Farmear tranquilo sin pisar su charco (2). Tu objetivo es llegar a Botas de Mercurio y Diente de Nashor.',
    howToPlayMid:
      'Tu daño verdadero de la 1 y tus básicos rompen rápido su Escudo Negro (3). Guarda las 3 cargas de tu 4 hasta que el escudo desaparezca para aplicar la ralentización.',
    emeraldMistake:
      'Tirar tu 4 (1.ª carga) contra su Escudo Negro (3) activo desperdiciando la ralentización.',
    allInCombo: '2 bloquea su 1 → 3 + básicos rompen escudo → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 10,
  },
  {
    id: 'heimerdinger',
    champion: 'Heimerdinger',
    archetype: 'Magos de Poke',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Extrema',
    levelAdvantage: 'Nv. 1-4 Heimerdinger · Nv. 5+ Gwen si destruye torretas y bloquea su 3',
    rivalSkills: {
      passive: 'Gana velocidad de movimiento cerca de sus torretas y torres aliadas.',
      skill1: 'Torreta Evolucionada — Coloca hasta 3 torretas automáticas que disparan básicos y láseres cargados.',
      skill2: 'Microcohetes Hextech — Abanico de 5 cohetes teledirigidos hacia donde apunta.',
      skill3: 'Granada de Tormenta — Lanza una granada en arco que aturde en el centro y ralentiza en el borde.',
      skill4: '¡MEJORA! (Ulti) — Potencia su próxima habilidad (torreta gigante, lluvia de cohetes o granada triple).',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Necesitas la 1 + 3 con rango extra para limpiar sus torretas rápido antes de que acumule 3 en línea.',
    dodgeWithMoveOr3: [
      'Habilidad 2 (Cohetes) y 3 (Granada Stun): muévete en ángulo constante y usa tu 3 para esquivar su granada.',
      'Láser de torreta: cambia de lado cuando las torretas carguen su rayo azul.',
    ],
    blockWithMist2: [
      'Bloquea su granada (3), cohetes (2) y los disparos de torretas que estén fuera de tu Niebla (2).',
      'Si coloca su 4 + 1 (Torreta Gigante) fuera de tu círculo, eres intocable ante ella durante 4 segundos.',
    ],
    mist2Rule:
      'Activa tu 2 al lanzarte sobre él o para limpiar sus torretas delanteras sin recibir láser ni granada.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Hacedor de Grietas', 'Diente de Nashor', 'Ocaso y Alba'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Rompe su primera torreta en cuanto la ponga antes de que junte 3. Usa tu 1 para limpiar súbditos y torretas a la vez sin meterte en el triángulo de fuego.',
    howToPlayMid:
      'Nunca pelees dentro de 3 torretas activas sin tu 2. Espera a que gaste su granada (3) y entra con 4 + 2 + 3 para borrarlo antes de que su torreta gigante te mate.',
    emeraldMistake:
      'Lanzarte a pelear cuerpo a cuerpo en medio de sus 3 torretas con la 2 apagada: te derriten en 2 segundos.',
    allInCombo: 'Esquiva o bloquea su 3 con 2 → 4 (1.ª) → 3 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 11,
  },

  // ================= ASESINOS =================
  {
    id: 'zed',
    champion: 'Zed',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-2 Gwen · Nv. 3-4 Zed poke · Nv. 5+ Igualado (Zhonya (Estasis))',
    rivalSkills: {
      passive: 'Sus básicos contra enemigos por debajo del 50% de vida infligen daño mágico porcentual extra.',
      skill1: 'Shuriken Navaja — Lanza un shuriken recto; sus sombras lanzan copias al mismo punto.',
      skill2: 'Sombra Viviente — Deja una sombra que imita sus habilidades y con la que puede intercambiar posición.',
      skill3: 'Cuchillada Sombría — Giro rápido alrededor suyo y de sus sombras que ralentiza.',
      skill4: 'Marca de la Muerte (Ulti) — Se vuelve intocable, aparece detrás de ti y marca para explotar tras 3s.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 (o 3) · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Al nivel 1 eres más fuerte que Zed en melee; la 1 castiga sus últimos golpes y la 3 al 2 te deja perseguirlo.',
    dodgeWithMoveOr3: [
      'Combo 2 + 3 + 1 (Sombra + Shurikens): camina hacia un lado en cuanto veas aparecer su sombra.',
      'Shurikens tras su 4 (Ulti): usa tu 3 hacia un lado apenas reaparezca detrás de ti.',
    ],
    blockWithMist2: [
      'Bloquea su combo de shurikens 2 + 1 a distancia mientras Zed y su sombra estén fuera del círculo.',
      'Cuando Zed tire su 4 (Ulti) sobre ti, activa tu 2 para ganar Armadura extra y anular los shurikens de la sombra que dejó atrás.',
    ],
    mist2Rule:
      'Activa tu 2 para bloquear su poke de sombra a distancia o justo cuando salga de su 4 (Ulti) sobre ti.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Revestimiento de Huesos', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición (o Extenuación)',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Presiona nivel 1 y 2 antes de que tenga su sombra (2). Al nivel 3-4 juega detrás de tus súbditos para que sus shurikens hagan daño reducido.',
    howToPlayMid:
      'Cuando Zed use su 4 (Ulti) sobre ti, SIEMPRE aparece exactamente detrás de tu espalda: apunta tu 1 cargada + 4 hacia atrás en ese instante y usa Zhonya (Estasis) antes de que explote su marca.',
    emeraldMistake:
      'Gastar tu 1 cargada antes de que Zed tire su 4 (la esquiva fácil) y olvidar comprar Punteras de Acero Revestidas + Zhonya (Estasis).',
    allInCombo: 'Zed usa 4 → 2 (armadura) + 1 (4 cargas) a tu espalda → 3 + 4 (1.ª, 2.ª, 3.ª) + Zhonya (Estasis)',
    cdWindowSec: 18,
  },
  {
    id: 'yasuo',
    champion: 'Yasuo',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-2 Yasuo con 3 · Nv. 5+ Gwen gana duelos largos',
    rivalSkills: {
      passive: 'Duplica su probabilidad de crítico y genera un escudo al moverse.',
      skill1: 'Tempestad de Acero — Estocada corta; al acertar 2 veces lanza un tornado que levanta por el aire.',
      skill2: 'Muro de Viento — Barrera que destruye todos los proyectiles enemigos (incluida tu Ulti 4).',
      skill3: 'Hoja Aliente — Deslizamiento rápido a través de súbditos o campeones.',
      skill4: 'Último Aliento (Ulti) — Salta sobre objetivos levantados por el aire, los mantiene y gana penetración.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 atraviesa su Muro de Viento (2) porque no es un proyectil; maximizarla primero te garantiza daño constante.',
    dodgeWithMoveOr3: [
      'Habilidad 1 cargada (Tornado): esquiva lateralmente con tu 3 en cuanto cargue el viento.',
      'Desplazamiento 3 en súbditos: no pelees rodeada de 6 súbditos aliados donde puede esquivar tu 1.',
    ],
    blockWithMist2: [
      'Bloquea su Tornado (1 cargada) si lo lanza desde fuera de tu círculo de Niebla.',
      'En pelea cuerpo a cuerpo, tu 2 te da Armadura extra clave para reducir el daño de sus críticos.',
    ],
    mist2Rule:
      'Usa tu 2 al iniciar el duelo por la Armadura extra o para frenar un tornado a distancia que habilitaría su 4.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Revestimiento de Huesos', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Quítale su escudo pasivo con un básico o 1 corta antes de comprometer un trade. No lo persigas entre tus súbditos en nivel 2.',
    howToPlayMid:
      'Recuerda: su Muro de Viento (2) bloquea las agujas de tu 4 (Ulti), pero NO bloquea tu 1. Guarda tu 3 para rodear su muro a un costado antes de soltar tu 4.',
    emeraldMistake:
      'Disparar las 3 cargas de tu 4 directo contra su Muro de Viento perdiendo todo el daño y la ralentización.',
    allInCombo: 'Quita escudo → 2 (armadura) + 1 (4 cargas) → 3 al costado de su muro → 4 (1.ª, 2.ª, 3.ª)',
    cdWindowSec: 18,
  },
  {
    id: 'yone',
    champion: 'Yone',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-2 Gwen · Nv. 3-4 Yone 3 · Nv. 5+ Gwen gana duelos',
    rivalSkills: {
      passive: 'Duplica crítico y cada segundo básico inflige mitad daño físico y mitad daño mágico.',
      skill1: 'Acero Mortal — Estocada; con 2 cargas lanza hacia adelante en dash con tornado que levanta.',
      skill2: 'Hender Espiritual — Corte en cono que hace daño porcentual y le otorga escudo.',
      skill3: 'Alma Desatada — Sale de su cuerpo en espíritu con velocidad y regresa repitiendo parte del daño hecho.',
      skill4: 'Destino Sellado (Ulti) — Embiste una línea larga golpeando y juntando enemigos hacia él.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 castiga sus entradas y la 3 esquiva su 1 cargada o su 4 (Ulti).',
    dodgeWithMoveOr3: [
      'Habilidad 1 cargada (Dash tornado): esquívala de costado con tu 3.',
      'Habilidad 4 (Ulti - Destino Sellado): apenas veas la línea roja en el suelo, sal hacia un lado con tu 3.',
    ],
    blockWithMist2: [
      'Activa tu 2 en el choque cercano para ganar Armadura y Resistencia Mágica (Yone inflige daño mixto).',
      'Si Yone lanza la onda de viento de su 1 cargada desde fuera del círculo, eres intocable.',
    ],
    mist2Rule:
      'Enciéndela apenas choque contigo con su 3 para mitigar todo su combo mixto.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Revestimiento de Huesos', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Orbe del Olvido / Morellonomicón', 'Reloj de Arena de Zhonya'],
    },
    howToPlayEarly:
      'Ganas nivel 1 y 2. Cuando suba nivel 3, ten cuidado cuando cargue la tercera acumulación de su 1 y salte con su sombra (3).',
    howToPlayMid:
      'Nunca persigas a Yone hacia atrás cuando su 3 vaya a regresar; en lugar de eso, camina hacia la marca de su espíritu en el suelo con 1 cargada y suéltala justo cuando vuelva.',
    emeraldMistake:
      'Correr detrás de su cuerpo espiritual mientras termina su 3, regalándole el daño verdadero de vuelta.',
    allInCombo: 'Esquiva su 1 cargada o 4 con tu 3 → 2 + básicos → 1 (4 cargas) sobre su regreso + 4',
    cdWindowSec: 14,
  },
  {
    id: 'katarina',
    champion: 'Katarina',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen domina Nv. 1 a 15 en 1v1',
    rivalSkills: {
      passive: 'Al recoger dagas gira en área; las bajas reducen en 15s todos sus enfriamientos.',
      skill1: 'Hoja Rebotante — Lanza una daga que rebota en 3 objetivos y cae detrás del primero.',
      skill2: 'Preparación — Lanza una daga hacia arriba en su posición y gana velocidad de movimiento.',
      skill3: 'Shunpo — Teletransporte instantáneo hacia cualquier unidad o daga en el suelo.',
      skill4: 'Loto Mortal (Ulti) — Gira (puede moverse lento en Wild Rift) disparando dagas y aplicando corta-curas.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 (o 3) · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Con la 1 al nivel 1 la sacas de los súbditos desde el segundo 20.',
    dodgeWithMoveOr3: [
      'Dagas en el suelo (1 y 2): aléjate del círculo de la daga antes de que salte con su 3.',
      'Habilidad 4 (Ulti - Loto Mortal): usa tu 3 para salir de su radio si estás a poca vida.',
    ],
    blockWithMist2: [
      'Bloquea su daga 1 lanzada a distancia.',
      'Activa tu 2 apenas salte sobre ti con su 3 para ganar Resistencia Mágica y cortar el daño de su 4 (Ulti).',
    ],
    mist2Rule:
      'Úsala en el segundo exacto en que Katarina salta sobre una daga cerca de ti.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
      secondary: 'Revestimiento de Huesos',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Maná o Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Domina desde nivel 1: párate frente a los súbditos cuerpo a cuerpo y pégale básicos + 1 cada vez que se acerque. Nunca puede ganarte un intercambio largo.',
    howToPlayMid:
      'Como no puede matarte en 1v1, buscará rotar a Bot. Pingea cada vez que desaparezca y empuja rápido con 1 + 3 para llevarte todas las placas de su torre.',
    emeraldMistake:
      'Pisar sus dagas gratis en el suelo o dejarla rotar al río sin avisar ni castigar su torre.',
    allInCombo: 'Espera su 3 a una daga → 2 (RM extra) + 1 (4 cargas) en su cara → 4 (1.ª, 2.ª, 3.ª)',
    cdWindowSec: 11,
  },
  {
    id: 'akali',
    champion: 'Akali',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Akali poke con 1 · Nv. 5+ Gwen gana si acierta 1 y 4',
    rivalSkills: {
      passive: 'Al golpear con habilidad crea un anillo; al salir de él potencia su siguiente básico con rango y daño.',
      skill1: 'Pleno de Cinco Puntas — Abanico corto de kunais que ralentizan en la punta.',
      skill2: 'Velo del Crepúsculo — Nube de humo que la vuelve invisible y recarga energía.',
      skill3: 'Voltereta Shuriken — Salta atrás lanzando un shuriken; si acierta, puede reactivar para volar al objetivo.',
      skill4: 'Ejecución Perfecta (Ulti) — Dos dashes: el primero salta al enemigo y el segundo ejecuta por vida faltante.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 y tu 4 golpean en área dentro del humo de Akali (2) aunque sea invisible.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Kunais) y básico potenciado: mantente en la punta de su rango y retrocede tras su 1.',
      'Habilidad 3 (Voltereta Shuriken): esquiva el shuriken detrás de súbditos o con tu 3 lateral.',
    ],
    blockWithMist2: [
      'Bloquea su 3 (Shuriken) y los kunais de su 1 si Akali los lanza desde fuera de tu círculo.',
      'Gana Resistencia Mágica clave en melee para aguantar el remate de su 4 (2.ª carga).',
    ],
    mist2Rule:
      'Usa tu 2 si te busca marcar con el shuriken de su 3 o al inicio de su 4 (1.ª carga).',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Demoler', 'Revestimiento de Huesos', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'No te dejes golpear gratis por su 1 + básico de pasiva nivel 1-3. Si gasta su humo (2), tienes 18 segundos para castigarla.',
    howToPlayMid:
      'Cuando tire su humo (2), no intentes dar básicos a ciegas: dispara tu 4 (1.ª) y tu 1 cargada hacia donde veas brillar su silueta.',
    emeraldMistake:
      'Quedarte peleando dentro de su humo sin habilidades cargadas mientras te baja vida con su 1.',
    allInCombo: '2 bloquea su 3 → 4 (1.ª) revela dirección → 1 (4 cargas) sobre el humo → 4 (2.ª y 3.ª)',
    cdWindowSec: 16,
  },
  {
    id: 'fizz',
    champion: 'Fizz',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-2 Gwen · Nv. 3-5 Cuidado burst · Nv. 5+ Gwen gana con 2/Zhonya (Estasis)',
    rivalSkills: {
      passive: 'Ignora colisión con súbditos y reduce ligeramente el daño recibido de todas las fuentes.',
      skill1: 'Golpe de Erizo — Embestida fija a través del objetivo aplicando efectos de impacto.',
      skill2: 'Tridente Piedramar — Sangrado mágico pasivo; al activar potencia su básico y reinicia CD al matar.',
      skill3: 'Juguetón / Bromista — Salta sobre el tridente volviéndose intocable y cae dañando en área.',
      skill4: 'Carnaza para Tiburones (Ulti) — Lanza un pez que se pega al enemigo y emerge un tiburón que derriba.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 (o 3) · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Domina nivel 1 y 2 antes de que Fizz tenga su salto (3).',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Salto en tridente): sal hacia atrás o costado con tu 3 para que no te caiga encima.',
      'Habilidad 4 (Ulti - Tiburón): esquiva el pez con tu 3 si no tienes tu Niebla (2) disponible.',
    ],
    blockWithMist2: [
      'Bloquea por completo su 4 (Ulti - Tiburón): si Fizz está fuera de tu Niebla (2), el pez pasa de largo sin pegarse a ti.',
      'Te da Resistencia Mágica en melee contra su combo 1 + 2.',
    ],
    mist2Rule:
      'Apenas veas la animación de Fizz lanzando el tiburón desde lejos, presiona tu 2 al instante.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Demoler', 'Orbe de Anulación', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Aplástalo en niveles 1 y 2. En nivel 3-4 no sueltes tu 1 de 4 cargas hasta que él gaste su salto (3), o se volverá intocable y la esquivará.',
    howToPlayMid:
      'Con Botas de Mercurio + tu 2 + Zhonya (Estasis) es imposible que Fizz te mate en 1v1. Si gasta su salto (3) para acercarse, lo matas en 3 segundos.',
    emeraldMistake:
      'Soltar tu 1 cargada cuando Fizz todavía tiene su salto (3) disponible para esquivarla.',
    allInCombo: '2 anula su 4 desde fuera → básicos + 4 (1.ª) → espera su salto 3 → 1 (4 cargas) + 4 (2.ª, 3.ª)',
    cdWindowSec: 14,
  },
  {
    id: 'talon',
    champion: 'Talon',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1 Gwen · Nv. 2-4 Talon burst · Nv. 5+ Gwen gana duelos',
    rivalSkills: {
      passive: 'Al acumular 3 marcas de habilidad y dar un básico aplica un sangrado físico brutal.',
      skill1: 'Diplomacia Noxiana — Salta sobre el objetivo (si está en melee hace golpe crítico).',
      skill2: 'Rastrillar — Lanza cuchillas en cono que regresan tras una pausa aplicando 2 marcas.',
      skill3: 'Senda del Asesino — Salta cualquier muro del mapa para rotar rápido.',
      skill4: 'Asalto Sombrío (Ulti) — Anillo de cuchillas que lo vuelve invisible y converge en su próximo ataque.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 3 al nivel 2 esquiva el regreso de sus cuchillas (2) evitando que active su pasiva de sangrado.',
    dodgeWithMoveOr3: [
      'Habilidad 2 (Rastrillar - regreso): da un paso lateral o usa tu 3 para que la vuelta de las cuchillas no te dé.',
    ],
    blockWithMist2: [
      'Bloquea sus cuchillas (2) a distancia mientras Talon esté fuera de tu círculo.',
      'Te da Armadura extra en el choque cuerpo a cuerpo contra su 1 + 4 (Ulti).',
    ],
    mist2Rule:
      'Activa tu 2 cuando Talon salte con su 1 o cuando use su 4 (Ulti) para ganar Armadura y resistir el burst.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Revestimiento de Huesos', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Respetar su pico de nivel 2 si te acertó las dos vueltas de su 2. Sin 3 marcas de pasiva no puede matarte.',
    howToPlayMid:
      'Cuando Talon active su 4 (Ulti) y se haga invisible, recuerda que tu 1 cargada y tu 4 golpean en área alrededor tuyo.',
    emeraldMistake:
      'Comerte la ida y la vuelta de su 2 en nivel 2 regalando primera sangre con Ignición.',
    allInCombo: 'Esquiva regreso de 2 con tu 3 → 2 (armadura) → 4 (1.ª) + 1 (4 cargas) → 4 (2.ª, 3.ª)',
    cdWindowSec: 9,
  },
  {
    id: 'ekko',
    champion: 'Ekko',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen domina casi toda la fase de líneas',
    rivalSkills: {
      passive: 'Cada 3 golpes (habilidad o básico) explota con daño mágico extra y le da gran velocidad.',
      skill1: 'Engranaje Temporal — Boomerang que ralentiza y regresa tras abrirse.',
      skill2: 'Convergencia Paralela — Cúpula con 3s de retraso; si Ekko entra dentro gana escudo y aturde.',
      skill3: 'Salto de Fase — Dash corto seguido de un parpadeo al dar su próximo básico.',
      skill4: 'Cronorruptura (Ulti) — Vuelve 4 segundos atrás en el tiempo, se cura y explota en área.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 1 te da ventaja total de trade en melee cada vez que Ekko intente limpiar con básicos.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Engranaje - regreso): muévete a un lado para evitar la segunda parte del boomerang.',
      'Habilidad 2 (Cúpula de Stun): sal del círculo brillante con tu 3 antes de que caiga.',
    ],
    blockWithMist2: [
      'Bloquea el proyectil de su 1 desde fuera.',
      'Si Ekko lanzó su cúpula (2) y está fuera de tu Niebla (2), no te aturde si permanece fuera.',
    ],
    mist2Rule:
      'Úsala para anular el regreso de su 1 o ganar RM mientras forcejean.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
      secondary: 'Revestimiento de Huesos',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Maná (1200g) (o Mercurio si hay mucho CC)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Busca trades largos después de que gaste su 1 en los súbditos; tu Conquistador + 1 ganan siempre.',
    howToPlayMid:
      'No gastes todas las cargas de tu 4 antes de que Ekko use su 4 (Ulti - Cronorruptura). Fuerza su regreso con tu 1 y remátalo después.',
    emeraldMistake:
      'Pararte dentro de su cúpula (2) mientras intentas rematarlo con poca vida.',
    allInCombo: '3 + 1 (4 cargas) → 4 (1.ª) fuerza su Ulti → espera su regreso → 4 (2.ª y 3.ª)',
    cdWindowSec: 14,
  },
  {
    id: 'kassadin',
    champion: 'Kassadin',
    archetype: 'Asesinos',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen aplasta niveles 1 a 10',
    rivalSkills: {
      passive: 'Recibe menos daño mágico y gana escudo mágico al lanzar habilidades cerca.',
      skill1: 'Esfera Nula — Proyectil teledirigido que silencia brevemente y corta canalizaciones.',
      skill2: 'Cuchilla Infernal — Potencia su básico siguiente con daño mágico y recupera maná.',
      skill3: 'Pulso de Fuerza — Cono frontal que ralentiza (en Wild Rift se puede lanzar con CD corto).',
      skill4: 'Camino del Vacío (Ulti) — Parpadeo constante en área de enfriamiento muy corto.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'El centro de tu 1 hace daño verdadero que ignora por completo el escudo mágico y la pasiva de Kassadin.',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Pulso de Fuerza): esquívala lateralmente cuando entre con su 4 (Ulti).',
    ],
    blockWithMist2: [
      'Bloquea su esfera 1 a distancia mientras avanzas hacia él.',
      'Gana RM extra cuando salte encima con su 4.',
    ],
    mist2Rule:
      'Activa tu 2 para acercarte sin recibir su 1 ni su 3 al momento de iniciar.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
      secondary: 'Orbe de Anulación',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Diente de Nashor (componentes) / Botas de Maná (1200g)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Congela la oleada cerca de tu torre niveles 2-4 para negarle oro y experiencia, o empújale y acompáñate con tu jungla a invadir y sacar placas.',
    howToPlayMid:
      'Cierra la partida rápido sacando torres laterales antes de que Kassadin alcance el nivel 13-15.',
    emeraldMistake:
      'Dejarlo farmear tranquilo bajo su torre hasta el minuto 14 sin castigar su juego temprano.',
    allInCombo: '3 + básicos → 1 (4 cargas daño verdadero) → 4 (1.ª, 2.ª y 3.ª) siguiendo su salto',
    cdWindowSec: 9,
  },

  // ================= CONTROL Y ESCALA =================
  {
    id: 'veigar',
    champion: 'Veigar',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Muy favorable a Gwen',
    rivalSkills: {
      passive: 'Gana Poder de Habilidad infinito cada vez que golpea campeones o remata súbditos con habilidades.',
      skill1: 'Ataque Maligno — Rayo recto que atraviesa hasta 2 objetivos.',
      skill2: 'Materia Oscura — Meteorito en área pequeña con 1.2s de retraso.',
      skill3: 'Horizonte de Sucesos — Jaula circular cuyas paredes aturden si las tocas.',
      skill4: 'Estallido Primordial (Ulti) — Proyectil teledirigido que ejecuta según vida faltante.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 al nivel 3 te permite atravesar su jaula (3) sin quedar aturdida si Veigar está fuera del círculo.',
    dodgeWithMoveOr3: [
      'Habilidad 2 (Meteorito) y 1: camina lateralmente apenas marque el círculo en el suelo.',
      'Habilidad 3 (Jaula): si estás en el borde, salta fuera antes de que aparezcan los muros o quédate en el centro.',
    ],
    blockWithMist2: [
      'Truco Challenger: si Veigar está FUERA de tu Niebla (2), puedes atravesar las paredes de su jaula (3) sin quedar aturdida.',
      'Bloquea por completo su 4 (Ulti) si Veigar está fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Guarda tu 2 exclusivamente para atravesar su jaula (3) al lanzarte encima o para anular su 4.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Demoler', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'No lo dejes acumular cargas gratis. Presiónalo cada vez que gaste su 1 en un súbdito y mantén buena vida.',
    howToPlayMid:
      'Apenas gaste su jaula (3) o la atravieses con tu Niebla (2), es una baja garantizada en menos de 3 segundos.',
    emeraldMistake:
      'Quedarte encerrada dentro de su jaula teniendo tu 2 disponible para salir caminando a través del muro.',
    allInCombo: '2 activa (atraviesas su jaula si él está fuera) → 3 → 1 (4 cargas) → 4 (1.ª, 2.ª, 3.ª)',
    cdWindowSec: 16,
  },
  {
    id: 'twisted_fate',
    champion: 'Twisted Fate',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 TF poke · Nv. 5+ Gwen gana 1v1 y tira torres rápido',
    rivalSkills: {
      passive: 'Al matar unidades otorga oro adicional aleatorio.',
      skill1: 'Comodines — Lanza tres cartas divergentes a larga distancia.',
      skill2: 'Escoge una Carta — Rota entre Azul (maná), Roja (área lenta) y Dorada (aturde).',
      skill3: 'Baraja Marcada — Cada 4.º básico pega daño extra; al activar aumenta su velocidad de ataque.',
      skill4: 'Destino (Ulti) — Revela a todos los enemigos y se teletransporta a medio mapa.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 al nivel 3 anula su Carta Dorada (2) en el aire, quitándole su única herramienta defensiva.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Tres cartas): es muy fácil de esquivar caminando entre los huecos de las cartas.',
    ],
    blockWithMist2: [
      'Bloquea su Carta Dorada (2) por completo: activa tu 2 cuando veas que lanza la carta amarilla desde fuera y desaparecerá en el aire.',
    ],
    mist2Rule:
      'Espera a que LANCE la carta amarilla antes de pulsar tu 2; si la pulsas mientras aún gira sobre su cabeza, esperará 4 segundos.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Demoler', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Leyenda: Celeridad',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Respeta cuando tenga carta dorada girando; acércate a farmear apenas la gaste en azul o roja.',
    howToPlayMid:
      'Si TF desaparece con su 4 (Ulti) para gankear otra línea, empuja al instante con 1 + 3 y llévate 2 placas o toda la torre de Mid.',
    emeraldMistake:
      'Activar tu 2 antes de que lance la carta amarilla o no castigar su torre cuando ultea a Bot.',
    allInCombo: '2 bloquea Carta Dorada en el aire → 3 + 4 (1.ª) → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 8,
  },
  {
    id: 'annie',
    champion: 'Annie',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Annie rango · Nv. 5+ Depende de 2 y Zhonya (Estasis)',
    rivalSkills: {
      passive: 'Piromanía — Cada 4 habilidades lanzadas, la siguiente aturde en área.',
      skill1: 'Desintegración — Bola de fuego corta que devuelve maná y reduce CD si mata al objetivo.',
      skill2: 'Incineración — Cono de fuego instantáneo en frente de ella.',
      skill3: 'Escudo Fundido — Otorga escudo, velocidad de movimiento y devuelve daño a quien la golpee.',
      skill4: 'Invocar: Tibbers (Ulti) — Invoca un oso en área que quema y golpea a enemigos.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 al nivel 3 te salva si Annie camina agresiva con sus 4 cargas de stun cargadas.',
    dodgeWithMoveOr3: [
      'Habilidad 2 (Cono de fuego): mantén distancia cuando tenga 4 marcas blancas debajo de su barra de vida.',
    ],
    blockWithMist2: [
      'Bloquea su 1 (Bola de fuego con stun) y su 4 (Ulti - Tibbers) si pre-activas tu 2 antes de que entre en tu círculo.',
    ],
    mist2Rule:
      'Pre-activa tu 2 apenas dé un paso hacia ti con 4 cargas de stun listas; una vez gaste el stun, entra sin miedo.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Orbe de Anulación', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Mira siempre su barra de 4 cargas. Aprovecha cada vez que gaste su stun en un súbdito para avanzar y farmear tranquila.',
    howToPlayMid:
      'Compra Botas de Mercurio y Zhonya (Estasis) para anular su combo Destello + 4 (Tibbers). En pelea larga, Annie no tiene daño sostenido contra ti.',
    emeraldMistake:
      'Caminar hacia adelante cuando Annie brilla con las 4 cargas de stun sin tener tu 2 activada.',
    allInCombo: '2 bloquea su stun/4 desde fuera → 4 (1.ª) + 3 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 12,
  },
  {
    id: 'aurelion_sol',
    champion: 'Aurelion Sol',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen domina niveles 1 a 12',
    rivalSkills: {
      passive: 'Creador Cósmico — Acumula Polvo Estelar al golpear o matar dentro de sus áreas, escalando todas sus habilidades.',
      skill1: 'Aliento de Luz — Canaliza un rayo de fuego estelar continuo (lo deja quieto salvo que use la 2).',
      skill2: 'Vuelo Astral — Vuela en línea recta atravesando muros mientras canaliza su 1.',
      skill3: 'Singularidad — Agujero negro que atrae súbditos y campeones al centro y ejecuta bajos de vida.',
      skill4: 'Estrella Fugaz (Ulti) — Cae un meteorito gigante que aturde y hace onda expansiva.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Con 3 + 1 al nivel 2 castigas al instante cada vez que Aurelion se quede quieto escupiendo su aliento (1).',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Agujero Negro) y 4 (Estrella Fugaz): sal del área circular usando tu 3 lateralmente.',
    ],
    blockWithMist2: [
      'Bloquea su aliento (1) y el impacto de su 4 (Ulti) si Aurelion está fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Activa tu 2 al perseguirlo si intenta frenarte con su 4 (Ulti) mientras vuela con su 2.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Corte', 'Leyenda: Celeridad'],
      secondary: 'Demoler',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Maná (1200g) (o Mercurio si hay mucho CC)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Es un blanco inmóvil cuando canaliza su 1. Entra por el lateral con tu 3 + 1 cada vez que intente limpiar la oleada.',
    howToPlayMid:
      'No lo dejes escalar gratis. Congela o empuja y fuerza peleas antes de que junte cientos de cargas de polvo estelar.',
    emeraldMistake:
      'Quedarte farmeando pasiva mientras Aurelion acumula cargas gratis en tu cara.',
    allInCombo: '3 lateral a su aliento 1 → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª) cuando use su vuelo 2',
    cdWindowSec: 14,
  },
  {
    id: 'brand',
    champion: 'Brand',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Brand poke · Nv. 5+ Gwen si esquiva o bloquea su 1',
    rivalSkills: {
      passive: 'Sus habilidades queman; con 3 marcas sobre un objetivo crea un anillo que explota en área.',
      skill1: 'Abrasar — Bola de fuego recta que aturde 1.5s si el objetivo ya está en llamas.',
      skill2: 'Pilar de Llamas — Explosión circular de fuego en el suelo con breve retraso.',
      skill3: 'Conflagración — Daño instantáneo al objetivo que se propaga a enemigos cercanos si está quemado.',
      skill4: 'Detonación Ígnea (Ulti) — Bola de fuego que rebota entre enemigos y el propio Brand ralentizando.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 3 esquiva sus pilares (2) y bolas de fuego (1), y la 2 frena todo su combo.',
    dodgeWithMoveOr3: [
      'Habilidad 2 (Pilar de Llamas): camina en dirección opuesta apenas aparezca el círculo bajo tus pies.',
      'Habilidad 1 (Bola de fuego stun): escóndete detrás de súbditos si ya estás quemada.',
    ],
    blockWithMist2: [
      'Bloquea su bola de fuego (1) para que no te aturda, además de su 2 y su 4 (Ulti) desde fuera.',
    ],
    mist2Rule:
      'Guarda tu 2 para cuando ya tengas su marca de llamas encima y Brand intente acertarte la 1 para stunearte.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'No te pares pegada a súbditos en llamas para que su 3 no se propague sobre ti. Fuerzas Renovadas mitiga muy bien su quemadura pasiva.',
    howToPlayMid:
      'Al nivel 5, bloquea su 1 con tu Niebla (2) y elimínalo al instante; Brand no tiene movilidad para escapar de tu 4.',
    emeraldMistake:
      'Pelear junto a tus súbditos permitiendo que su 4 (Ulti) rebote entre tú y los súbditos.',
    allInCombo: '2 bloquea su 1 stun → 3 hacia adelante → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 10,
  },
  {
    id: 'lissandra',
    champion: 'Lissandra',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Gwen gana 1v1 largo',
    rivalSkills: {
      passive: 'Al morir un enemigo cerca se convierte en un esclavo de hielo que persigue y explota.',
      skill1: 'Fragmento de Hielo — Lanza un proyectil que se astilla al golpear al primer enemigo llegando más lejos.',
      skill2: 'Anillo de Escarcha — Inmoviliza al instante en área alrededor de ella.',
      skill3: 'Camino Glacial — Garra de hielo lenta; puede reactivarla para teletransportarse a su posición.',
      skill4: 'Tumba Helada (Ulti) — Congela y aturde a un enemigo, o se congela a sí misma volviéndose invulnerable y curándose.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 con daño verdadero gana fácilmente los intercambios cuando Lissandra gasta sus enfriamientos largos.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Fragmento): no te pares justo detrás de súbditos a poca vida porque el hielo se parte y llega más lejos.',
    ],
    blockWithMist2: [
      'Bloquea su 1 desde lejos y te da RM extra en melee; recuerda que si salta dentro de tu círculo con su 3 sí te alcanza su 2/4.',
    ],
    mist2Rule:
      'Úsala para evitar su 1 a rango o para ganar RM al iniciar tu engage.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Párate a un lado de la oleada para no recibir fragmentos de su 1. Cuida los ganks enemigos porque Lissandra tiene mucho CC para preparar al jungla.',
    howToPlayMid:
      'En el 1v1 nivel 5+, fuerza primero su 4 defensiva con tu 4 (1.ª) + básicos + 1 cargada. Apenas se congele en su 4, guarda tus cargas 2 y 3 de la Ulti para soltarlas justo cuando salga.',
    emeraldMistake:
      'Tirar las 3 cargas de tu 4 mientras Lissandra es invulnerable dentro de su propia 4.',
    allInCombo: '4 (1.ª) + 3 + 1 (4 cargas) → espera que salga de su 4 → 4 (2.ª y 3.ª)',
    cdWindowSec: 16,
  },
  {
    id: 'vladimir',
    champion: 'Vladimir',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen gana Nv. 1 a 12 si esquiva su 1 Roja',
    rivalSkills: {
      passive: 'Convierte Vida adicional en Poder de Habilidad y Poder de Habilidad en Vida.',
      skill1: 'Transfusión — Drena vida; cuando su barra secundaria llega al rojo pega daño y curación enormes.',
      skill2: 'Estanque Sangriento — Se vuelve un charco intocable 2s gastando vida propia y ralentizando.',
      skill3: 'Mareas de Sangre — Canaliza y suelta una ola de sangre alrededor que cuesta vida.',
      skill4: 'Hemoplaga (Ulti) — Marca un área; tras 4s explota haciendo daño y curando masivamente a Vladimir.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'El daño porcentual de tu pasiva y el daño verdadero de tu 1 destruyen su enorme barra de vida.',
    dodgeWithMoveOr3: [
      'Habilidad 1 Roja (barra secundaria llena): retrocede 2 segundos hasta que la descargue en un súbdito.',
    ],
    blockWithMist2: [
      'Bloquea su 3 (Mareas de Sangre) y su 4 (Ulti) si Vladimir está fuera del círculo de tu Niebla (2).',
    ],
    mist2Rule:
      'Activa tu 2 en los trades cercanos por la RM extra o cuando lance su 3 cargada desde borde.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Corte', 'Leyenda: Celeridad'],
      secondary: 'Orbe de Anulación',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Orbe del Olvido (800g Corta-curas) + Botas de Maná (1200g)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Hacedor de Grietas', 'Diente de Nashor', 'Ocaso y Alba'],
      situational: ['Morellonomicón (Corta-curas)', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Cuando veas su barra debajo de la vida brillar en rojo, respeta 2 segundos. Apenas la gaste en un súbdito, salta encima con tu 3 + 1.',
    howToPlayMid:
      'Compra Orbe del Olvido temprano para cortar su curación. Guarda tu 1 cargada hasta que gaste su charco (2) o la esquivará.',
    emeraldMistake:
      'Soltar tu 1 de 4 cargas cuando Vladimir todavía tiene su charco (2) listo.',
    allInCombo: 'Espera que gaste 1 roja → 4 (1.ª) + 3 (fuerza su charco 2) → 1 (4 cargas) + 4 (2.ª, 3.ª)',
    cdWindowSec: 18,
  },
  {
    id: 'galio',
    champion: 'Galio',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen gana todos los 1v1 en línea',
    rivalSkills: {
      passive: 'Cada pocos segundos su básico golpea en área con daño mágico.',
      skill1: 'Vientos de Guerra — Dos ráfagas curvas que convergen en un tornado con daño porcentual.',
      skill2: 'Escudo de Durand — Pasiva escudo antimágico; al cargar reduce mucho daño y provoca al soltar.',
      skill3: 'Puño de Justicia — Da un paso atrás y embiste adelante levantando al primer campeón.',
      skill4: 'Entrada Heroica (Ulti) — Salta sobre un aliado lejano dándole escudo mágico y derribando en área.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Gwen es el mayor counter de Galio: tu 1 hace daño verdadero que ignora su escudo mágico y su reducción de daño.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Tornados): sal del cruce de vientos caminando hacia adelante o costado.',
      'Habilidad 3 (Puño hacia atrás): esquívala lateralmente con tu 3 apenas dé el paso atrás.',
    ],
    blockWithMist2: [
      'Bloquea sus tornados (1) desde lejos mientras empujas.',
    ],
    mist2Rule:
      'Úsala para empujar cómodo bajo presión de poke o en escaramuzas 2v2.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Corte', 'Leyenda: Celeridad'],
      secondary: 'Demoler',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Maná (1200g) o Diente de Nashor rápido',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Báculo del Vacío (si junta mucha RM)'],
    },
    howToPlayEarly:
      'Castiga cada vez que se acerque con su pasiva a pegar la oleada. Sostén las oleadas y busca trades largos.',
    howToPlayMid:
      'Si Galio canaliza su 4 (Ulti) para ir a otra línea y estás cerca, puedes matarlo antes de que despegue o tirar su torre entera en segundos.',
    emeraldMistake:
      'Gastar tu 1 cargada justo en medio de su provocación (2) cargada cuando tiene máxima reducción.',
    allInCombo: 'Esquiva su 3 con tu 3 → básicos cargando 1 → 1 (4 cargas) + 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 12,
  },
  {
    id: 'swain',
    champion: 'Swain',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Cuidado su 3 · Nv. 5+ Gwen derrite a Swain con 1 y Corta-curas',
    rivalSkills: {
      passive: 'Arranca almas de campeones inmovilizados o muertos curándose y sumando vida máxima permanente.',
      skill1: 'Mano de la Muerte — Abanico de rayos de corto alcance (pega más si te da de cerca).',
      skill2: 'Visión del Imperio — Ojo de largo alcance que explota tras un retraso, ralentiza y revela.',
      skill3: 'Nunca Más — Garra que avanza y al volver inmoviliza; permite jalar al objetivo.',
      skill4: 'Ascensión Demoníaca (Ulti) — Drena vida en área continuamente y suelta una explosión final.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 3 al nivel 2 te deja esquivar fácilmente el regreso de su garra (3).',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Garra ida y vuelta): camina hacia adelante o costado, nunca hacia atrás detrás de tus súbditos.',
      'Habilidad 2 (Ojo): sal del círculo rojo en 1 segundo.',
    ],
    blockWithMist2: [
      'Bloquea su garra (3) y su ojo (2) por completo si Swain está fuera de tu círculo.',
      'Si Swain activa su 4 (Ulti) fuera del borde de tu Niebla (2), no te drena vida ni explota sobre ti.',
    ],
    mist2Rule:
      'Usa tu 2 si su garra (3) viene de frente o mantén a Swain en el borde exterior durante su 4.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Corte',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Orbe del Olvido (800g) + Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Hacedor de Grietas', 'Diente de Nashor', 'Ocaso y Alba'],
      situational: ['Morellonomicón (Corta-curas)', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Esquiva su garra (3). En cuanto la falle, tienes 10 segundos libres para castigarlo.',
    howToPlayMid:
      'Con Ignición o Morellonomicón + el daño porcentual de Gwen, destrozas la curación de su 4 (Ulti).',
    emeraldMistake:
      'Correr en línea recta hacia atrás cuando tira su garra (3), recibiendo el regreso justo en tu espalda.',
    allInCombo: '2 bloquea su 3 → 3 + básicos → 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª) + Ignición',
    cdWindowSec: 10,
  },
  {
    id: 'karma',
    champion: 'Karma',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Karma poke · Nv. 5+ Gwen escala mucho más fuerte',
    rivalSkills: {
      passive: 'Cada 3 habilidades (Mantra) potencia la siguiente haciéndola mucho más fuerte.',
      skill1: 'Llama Interior — Proyectil que explota al impactar y ralentiza (deja zona explosiva con Mantra).',
      skill2: 'Resolución Concentrada — Enlace que inmoviliza tras 2 segundos si no sales del rango.',
      skill3: 'Inspiración — Escudo y velocidad de movimiento (en área con Mantra).',
      skill4: 'Abrazo Trascendente (Ulti) — Anillo energético que jala al centro, daña y ralentiza.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 al nivel 3 te protege de su 1 potenciada y de su 4 (Ulti) en área.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Llama Interior): mantente fuera de los súbditos cuerpo a cuerpo para que no te golpee la explosión.',
      'Habilidad 4 (Ulti - Abrazo): sal rápido con tu 3 del anillo antes de que te jale al centro.',
    ],
    blockWithMist2: [
      'Bloquea su 1 potenciada y el control de su 4 (Ulti) si Karma está fuera del círculo.',
      'Rompe las cadenas de su 2 si sale fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Activa tu 2 apenas veas que prepara su 1 potenciada (anillo brillante) o tira su 4 (Ulti).',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Sobrevive los primeros 3 minutos con Sobre la Marcha + Fuerzas Renovadas sin buscar pelea hasta nivel 5.',
    howToPlayMid:
      'Al nivel 5 tu daño sostenido supera por mucho su escudo (3). Fuerza su escudo primero y luego suelta 1 + 4.',
    emeraldMistake:
      'Pegarte a los súbditos cuerpo a cuerpo recibiendo todas las explosiones de su 1.',
    allInCombo: '2 bloquea su 1/4 → 4 (1.ª) + 3 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 8,
  },
  {
    id: 'ryze',
    champion: 'Ryze',
    archetype: 'Control y Escala',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Ryze poke y push · Nv. 5+ Gwen gana si bloquea su 2 y esquiva su 1',
    rivalSkills: {
      passive: 'Obtiene maná máximo extra según su Poder de Habilidad y sus hechizos escalan con maná.',
      skill1: 'Descarga Eléctrica — Orbe lineal de daño alto cuyo cooldown se reinicia al usar 2 o 3.',
      skill2: 'Prisión Rúnica — Ralentiza al objetivo (o inmoviliza 1.5s si ya tenía marca de su 3).',
      skill3: 'Flujo de Hechizos — Aplica una marca que se propaga y multiplica el daño de su próxima 1.',
      skill4: 'Distorsión de Reinos (Ulti) — Crea un portal que teletransporta aliados cercanos y otorga bonus.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 anula su cadena 3 + 2 + 1 desde fuera y te deja acercarte al borde.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Descarga): camina lateralmente detrás de súbditos sin marca de Flujo.',
      'Rebote de su 3: aléjate de súbditos morados con la marca encima.',
    ],
    blockWithMist2: [
      'Bloquea su 2 (Prisión Rúnica), su 3 y todas sus descargas (1) si Ryze permanece fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Activa tu 2 justo cuando lances tu 3 hacia adelante al nivel 5 para impedir que te inmovilice con su 2.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Corte',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'No te pares pegada a tus súbditos marcados de morado. Aguanta hasta Botas de Mercurio sin regalar vida.',
    howToPlayMid:
      'Ryze tiene rango medio-corto; cuando use su 3 + 2 en la oleada o falle contra tu Niebla (2), salta con 4 + 3 encima y lo borras.',
    emeraldMistake:
      'Pelearte cerca de la oleada morada recibiendo el combo completo 3 + 2 + 1 multiplicado.',
    allInCombo: '4 (1.ª) → 3 + 2 en el borde (anula su 2) → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 9,
  },

  // ================= LUCHADORES / TIRADORES =================
  {
    id: 'irelia',
    champion: 'Irelia',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Extrema',
    levelAdvantage: 'Nv. 1-4 Irelia con 4 cargas · Nv. 5+ Duelo de habilidad con Armadura',
    rivalSkills: {
      passive: 'Cada habilidad acertada da velocidad de ataque; con 4 cargas sus básicos hacen mucho daño mágico extra.',
      skill1: 'Embate de Cuchillas — Salto que se cura y reinicia su enfriamiento si mata al objetivo o tiene marca.',
      skill2: 'Danza Desafiante — Carga reduciendo daño físico recibido y suelta un tajo recto.',
      skill3: 'Dúo Impecable — Coloca dos cuchillas; al juntarse aturden y dejan marca en línea.',
      skill4: 'Filo de la Vanguardia (Ulti) — Barrera de espadas que ralentiza y marca a los enemigos.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 apunta exactamente a los súbditos a poca vida donde Irelia está obligada a saltar con su 1.',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Dúo Impecable - Stun): en cuanto coloque la primera cuchilla, prepárate para usar tu 3 en perpendicular.',
    ],
    blockWithMist2: [
      'Si Irelia está fuera de tu Niebla (2) al lanzar sus cuchillas (3) o su 4 (Ulti), eres intocable.',
      'En pelea cuerpo a cuerpo, tu 2 otorga Armadura esencial contra sus básicos potenciados.',
    ],
    mist2Rule:
      'Activa tu 2 apenas comience el duelo cercano por la Armadura extra o para evitar el proyectil de su 4 desde lejos.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Revestimiento de Huesos', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición (o Extenuación)',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Morellonomicón'],
    },
    howToPlayEarly:
      'NUNCA pelees cuando su barra de pasiva tenga 4 acumulaciones brillantes. Castígala con tu 1 cada vez que salte a un súbdito con su 1.',
    howToPlayMid:
      'Con Punteras de Acero Revestidas + Reloj de Arena de Zhonya + tu 2, ganas el duelo si esquivas su stun (3) con tu salto (3).',
    emeraldMistake:
      'Pelear en medio de tus súbditos moribundos dejando que cargue sus 4 marcas y se cure infinito.',
    allInCombo: 'Esquiva su stun 3 con tu 3 → 2 (armadura) → 1 (4 cargas) sobre su salto → 4 (1.ª, 2.ª, 3.ª)',
    cdWindowSec: 16,
  },
  {
    id: 'tristana',
    champion: 'Tristana',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Extrema',
    levelAdvantage: 'Nv. 1-4 Tristana · Nv. 5+ Gwen si bloqueas su 4 con tu 2',
    rivalSkills: {
      passive: 'Gana alcance de ataque adicional por cada nivel que sube.',
      skill1: 'Tiro Rápido — Aumenta enormemente su velocidad de ataque sin coste.',
      skill2: 'Salto Cohete — Salto largo que ralentiza al caer (se reinicia al matar o explotar su 3 cargada).',
      skill3: 'Carga Explosiva — Bomba en un objetivo o torre que explota más fuerte tras 4 básicos.',
      skill4: 'Tiro Destructor (Ulti) — Disparo gigante que patea muy lejos al enemigo.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Subir la 2 y la 3 te da supervivencia y rango para alcanzarla tras sus saltos.',
    dodgeWithMoveOr3: [
      'Habilidad 2 (Salto Cohete): si salta encima de ti para explotar su 3, retrocede rápido con tu 3 hacia tu torre.',
    ],
    blockWithMist2: [
      'Bloquea todos sus básicos, su 3 (Carga Explosiva) y su 4 (Ulti) si mantienes a Tristana fuera del borde de tu Niebla (2).',
      'En el choque, tu 2 te da Armadura extra contra el estallido físico de su 3.',
    ],
    mist2Rule:
      'El secreto para ganarle: activa tu 2 en el borde cuando te lances con 4 + 3 para evitar que su 4 (Ulti) te patee lejos.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Extenuación (o Ignición)',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Cintomisil Hextech'],
    },
    howToPlayEarly:
      'Cede todas las oleadas iniciales que hagan falta. No te pongas a rango de su salto (2) + bomba (3) en nivel 2.',
    howToPlayMid:
      'Con Punteras de Acero Revestidas completas + nivel 5 cambian los papeles: entra con 4 (1.ª) + Cintomisil Hextech + 3 y bórrala.',
    emeraldMistake:
      'Intentar pelearle al nivel 2 o 3 cuando te salta encima con bomba (3) + Ignición.',
    allInCombo: '4 (1.ª) → 3 + 2 en el borde → 1 (4 cargas) → 4 (2.ª y 3.ª) antes de que explote su 3',
    cdWindowSec: 16,
  },
  {
    id: 'lucian',
    champion: 'Lucian',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Lucian · Nv. 5+ Gwen con Armadura y Habilidad 2',
    rivalSkills: {
      passive: 'Tras cada habilidad su próximo básico dispara dos tiros rápidos.',
      skill1: 'Luz Lacerante — Rayo láser recto que atraviesa objetivos alineados.',
      skill2: 'Resplandor Ardiente — Estrella en cruz que marca y otorga velocidad al golpear.',
      skill3: 'Persecución Implacable — Dash corto cuyo enfriamiento baja con sus disparos dobles.',
      skill4: 'El Sacrificio (Ulti) — Ráfaga continua de balas en una dirección mientras se mueve.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 al nivel 3 anula por completo su 4 (Ulti - lluvia de balas) mientras Lucian dispare desde fuera.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Luz Lacerante): no te pares detrás de súbditos a poca vida porque atraviesa en línea recta.',
      'Habilidad 4 (Ulti): sal de la línea de disparos con tu 3 si tu 2 no está lista.',
    ],
    blockWithMist2: [
      'Bloquea el 100% de las balas de su 4 (Ulti) mientras Lucian quede fuera de tu Niebla (2).',
      'Bloquea su 1, 2 y básicos dobles desde fuera del borde.',
    ],
    mist2Rule:
      'Guarda tu 2 para anular toda su 4 (Ulti) o para acercarte al borde con Armadura extra.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Cede las primeras 2 oleadas sin perder vida gratis y junta 1200g para Punteras de Acero Revestidas.',
    howToPlayMid:
      'Inicia con 4 (1.ª) para forzar su salto (3) primero; apenas gaste su dash, suelta tu 1 cargada + 4 (2.ª y 3.ª) y enciende tu 2 si tira su Ulti.',
    emeraldMistake:
      'Soltar tu 1 de 4 cargas antes de que Lucian gaste su dash (3), fallando el daño verdadero.',
    allInCombo: '4 (1.ª) fuerza su 3 → 3 hacia él + 2 (anula su 4) → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 14,
  },
  {
    id: 'jayce',
    champion: 'Jayce',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Jayce · Nv. 5+ Gwen con Punteras de Acero Revestidas',
    rivalSkills: {
      passive: 'Cambia de arma ganando velocidad de movimiento temporal.',
      skill1: 'Cañón: Esfera eléctrica explosiva · Martillo: Salto que daña y ralentiza en área.',
      skill2: 'Cañón: 3 disparos muy rápidos · Martillo: Campo eléctrico alrededor que recupera maná.',
      skill3: 'Cañón: Portal que acelera aliados y dispara su 1 mucho más lejos y fuerte · Martillo: Golpe que empuja lejos.',
      skill4: 'Transformar (Ulti) — Alterna entre Cañón de Mercurio (rango) y Martillo (melee).',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Necesitas la 2 para frenar su esfera acelerada (3+1 en cañón) y la 3 para entrar cuando cambie de forma.',
    dodgeWithMoveOr3: [
      'Combo 3 + 1 de Cañón (Esfera acelerada): quédate detrás de súbditos cuerpo a cuerpo o usa tu 3 lateralmente.',
    ],
    blockWithMist2: [
      'Bloquea la esfera acelerada 3 + 1 de Cañón si Jayce está fuera de tu Niebla (2).',
      'Te da Armadura extra contra su salto de Martillo (1 + 3).',
    ],
    mist2Rule:
      'Activa tu 2 para anular su esfera acelerada a rango o cuando salte en forma de Martillo encima de ti.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Tapa sus disparos detrás de tus súbditos y aguanta con Sobre la Marcha hasta comprar Punteras de Acero Revestidas.',
    howToPlayMid:
      'Vigila su cambio de arma: si acaba de pasar de Martillo a Cañón, tiene 6 segundos sin poder empujarte con su 3 de Martillo — ese es el momento exacto de matarlo.',
    emeraldMistake:
      'Saltarle encima cuando tiene el Martillo equipado y dejarte empujar lejos con su 3.',
    allInCombo: '2 bloquea su 3+1 → 4 (1.ª) + 3 cuando esté en Cañón → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 14,
  },
  {
    id: 'diana',
    champion: 'Diana',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Gwen gana duelos largos',
    rivalSkills: {
      passive: 'Cada 3.º básico hace daño mágico en área y gana velocidad de ataque tras cada habilidad.',
      skill1: 'Golpe Creciente — Arco curvo que marca con Luz Lunar.',
      skill2: 'Cascada Pálida — Escudo y 3 orbes que explotan al tocar enemigos (renueva el escudo).',
      skill3: 'Torrente Lunar — Dash instantáneo al objetivo; si tenía Luz Lunar reinicia el enfriamiento.',
      skill4: 'Lluvia Lunar (Ulti) — Atrae a enemigos cercanos y tras 1 segundo cae un rayo lunar masivo.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 de daño verdadero y la 2 al nivel 3 cortan su marca de Luz Lunar y su burst.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Arco lunar): camina hacia tu lado izquierdo (el lado opuesto a la curva) o usa tu 3.',
      'Habilidad 4 (Ulti - Lluvia Lunar): salta fuera del círculo con tu 3 antes de que caiga la explosión.',
    ],
    blockWithMist2: [
      'Bloquea su 1 desde fuera del círculo para que NO te aplique Luz Lunar y pierda el reset de su salto (3).',
      'Te da RM extra en duelo cercano.',
    ],
    mist2Rule:
      'Si Diana está fuera de tu 2 cuando tira su 1, no te marca y no puede hacer doble salto (3).',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
      secondary: 'Orbe de Anulación',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Esquiva la curva de su 1 hacia tu izquierda. Sin marca de Luz Lunar, Diana pierde todo intercambio largo frente a tu 1.',
    howToPlayMid:
      'Usa tu 3 o Zhonya (Estasis) para evitar la explosión retrasada de su 4 (Ulti) y remátala con tu 1 cargada.',
    emeraldMistake:
      'Recibir todas sus 1 curvas dejando que salte gratis dos veces con su 3.',
    allInCombo: '2 bloquea su 1 → 3 + 1 (4 cargas) → 4 (1.ª) → 3 lateral a su 4 → 4 (2.ª y 3.ª)',
    cdWindowSec: 10,
  },
  {
    id: 'corki',
    champion: 'Corki',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Corki poke · Nv. 5+ Gwen si bloquea misiles y entra tras su 2',
    rivalSkills: {
      passive: 'Parte de sus básicos hacen daño verdadero/mágico extra; recoge El Paquete en base para megavelocidad.',
      skill1: 'Bomba de Fósforo — Proyectil en área que revela la zona.',
      skill2: 'Valquiria — Vuelo corto en línea dejando un rastro de fuego.',
      skill3: 'Cañón de Repetición — Metralleta frontal que reduce tu Armadura y Resistencia Mágica.',
      skill4: 'Descarga de Misiles (Ulti) — Acumula hasta 7 misiles de largo alcance (cada 3.º pega muy fuerte).',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 anula sus misiles (4) y bombas (1) a distancia mientras te acercas.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Bomba) y 4 (Misiles): camina en ángulo constante y escóndete detrás de súbditos ante los misiles.',
    ],
    blockWithMist2: [
      'Bloquea por completo sus misiles (4), su bomba (1) y sus básicos desde fuera del borde de tu Niebla (2).',
    ],
    mist2Rule:
      'Usa tu 2 en el borde delantero para farmear seguro y luego presionar cuando gaste su dash (2).',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas o Mercurio (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Cintomisil Hextech', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Esquiva su 1 y aguanta hasta primer back con Sobre la Marcha + Fuerzas Renovadas.',
    howToPlayMid:
      'Apenas gaste su salto (2 - Valquiria) hacia un lado, queda indefenso ante tu 4 (1.ª) + Cintomisil Hextech + 3.',
    emeraldMistake:
      'Recibir el fuego de su 3 (metralleta) que te reduce Armadura y Resistencia Mágica en trades innecesarios.',
    allInCombo: '2 bloquea misiles 4 → 4 (1.ª) + 3 tras su salto 2 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 16,
  },
  {
    id: 'akshan',
    champion: 'Akshan',
    archetype: 'Luchadores / Tiradores',
    isCoreMid: true,
    waveStyle: 'ranged',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Akshan · Nv. 5+ Gwen con Punteras de Acero Revestidas y Niebla 2',
    rivalSkills: {
      passive: 'Dispara 2 tiros por básico (si cancela el 2.º gana velocidad); cada 3 golpes hace daño extra y da escudo.',
      skill1: 'Bumerán Vengador — Bumerán que gana rango al golpear enemigos y aplica marcas.',
      skill2: 'Rebelde — Se camufla cerca de muros; si mata a quien mató a un aliado, lo revive al instante.',
      skill3: 'Balanceo Heroico — Gancho a muro que gira disparando sin parar al objetivo cercano.',
      skill4: 'Merecido (Ulti) — Canaliza balas que ejecutan por vida faltante (se bloquean con súbditos o torres).',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 2 anula su bumerán (1), su 4 (Ulti) y los disparos del gancho si queda fuera.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Bumerán): aléjate de la oleada para que no gane rango extra.',
      'Habilidad 3 (Gancho): párate justo en su trayectoria de giro para cortarle el balanceo.',
    ],
    blockWithMist2: [
      'Bloquea su 4 (Ulti) por completo y los disparos de su gancho (3) desde fuera del borde.',
    ],
    mist2Rule:
      'Activa tu 2 si canaliza su 4 (Ulti) sobre ti o al acercarte en el borde.',
    runes: {
      keystone: 'Sobre la Marcha',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'No pelees niveles 1-3 contra su doble disparo y escudo pasivo. Junta 1200g para Punteras de Acero Revestidas.',
    howToPlayMid:
      'Si Akshan usa su gancho (3) para escapar o girar, salta hacia su línea de giro para chocar y frenarlo.',
    emeraldMistake:
      'Perseguirlo por los muros sin visión mientras tiene su gancho (3) y escudo listos.',
    allInCombo: '2 bloquea su 1/4 → 4 (1.ª) + 3 corta su gancho 3 → 1 (4 cargas) → 4 (2.ª y 3.ª)',
    cdWindowSec: 16,
  },

  // ================= TANQUES Y FLEX EN MID (INCLUYE CHO'GATH) =================
  {
    id: 'chogath',
    champion: "Cho'Gath",
    archetype: 'Tanques y Flex',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Favorable',
    levelAdvantage: "Gwen es el counter #1 de Cho'Gath desde Nv. 1 a 15",
    rivalSkills: {
      passive: 'Carnívoro — Se cura vida y maná cada vez que mata un súbdito o enemigo.',
      skill1: 'Ruptura — Crea un círculo con retraso del que salen pinchos, levantando por el aire y ralentizando.',
      skill2: 'Grito Salvaje — Cono frontal instantáneo que hace daño mágico y silencia (no puedes usar habilidades).',
      skill3: 'Clavos Voraces — Potencia sus próximos 3 básicos con pinchos en área de daño porcentual y ralentización.',
      skill4: 'Festín (Ulti) — Mordida de daño verdadero que ejecuta a poca vida y le suma vida máxima permanente.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu pasiva hace daño según su vida máxima enorme y tu 1 cargada hace daño verdadero que derrite toda su barra.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Ruptura - pinchos del suelo): apenas veas el círculo bajo tus pies, da un paso lateral o usa tu 3 para esquivarlo.',
      'Habilidad 2 (Grito de Silencio): no te quedes pegada enfrente cuando vayas a soltar tu 1 cargada; ponte a un costado.',
    ],
    blockWithMist2: [
      "Bloquea su 1 (Ruptura) y su 2 (Silencio) si Cho'Gath los lanza desde fuera de tu círculo de Niebla.",
      'Si pelea cuerpo a cuerpo, tu 2 te da Armadura y RM extra contra sus pinchos (3) y su grito (2).',
      'Atención: la 4 (Ulti - Festín) es cuerpo a cuerpo; si entra dentro de tu 2 puede morderte con daño verdadero.',
    ],
    mist2Rule:
      'Activa tu 2 al iniciar el trade para ignorar su Ruptura (1) si viene de lejos o reducir el daño de su grito (2) y pinchos (3).',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Corte', 'Leyenda: Celeridad'],
      secondary: 'Revestimiento de Huesos (o Fuerzas Renovadas si arma AP)',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Maná (1200g) o Diente de Nashor (Mercurio si hay mucho CC)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Hacedor de Grietas', 'Diente de Nashor', 'Ocaso y Alba'],
      situational: ['Sombrero Mortal de Rabadon', 'Báculo del Vacío (si junta mucha RM)'],
    },
    howToPlayEarly:
      "Aunque Cho'Gath se cure con súbditos por su pasiva, tú ganas todos los trades largos desde nivel 1. Párate delante de la oleada y castígalo con 1 cargada cada vez que quiera last-hitear; guarda tu 3 para esquivar su círculo del suelo (1).",
    howToPlayMid:
      "Con Hacedor de Grietas + Diente de Nashor lo derrites en segundos sin importar cuánta vida tenga acumulada con su 4 (Festín). Cuida solamente no quedarte por debajo del 30% de vida cerca de él para que no te remate con su mordida verdadera.",
    emeraldMistake:
      'Quedarte parada sobre el círculo de su 1 (Ruptura) comiéndote el levantamiento + silencio (2) + mordida (4) estando baja de vida.',
    allInCombo: 'Esquiva su 1 con tu 3 → 2 (RM/Arm) + básicos → 1 (4 cargas daño verdadero) → 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 9,
  },
  {
    id: 'malphite',
    champion: 'Malphite',
    archetype: 'Tanques y Flex',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Malphite poke con 1 · Nv. 5+ Gwen destruye a Malphite tanque y gana a AP si esquiva 4',
    rivalSkills: {
      passive: 'Genera un escudo de roca del 10% de su vida máxima tras no recibir daño.',
      skill1: 'Fragmento Sísmico — Lanza una roca teledirigida que te ralentiza y le da esa velocidad a él.',
      skill2: 'Atronar — Gana armadura pasiva; al activar sus básicos golpean en cono.',
      skill3: 'Golpe en el Suelo — Daño en área que reduce muchísimo tu velocidad de ataque.',
      skill4: 'Fuerza Imparable (Ulti) — Embestida rápida e imparable que derriba por el aire en área.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Tu 1 hace daño verdadero que ignora toda la armadura de Malphite y la 2 bloquea su roca (1) a rango.',
    dodgeWithMoveOr3: [
      'Habilidad 4 (Ulti - Embestida): en cuanto veas que camina directo a rango de Ulti, prepara tu 3 o Destello lateral.',
    ],
    blockWithMist2: [
      'Bloquea su roca (1) si Malphite la lanza estando fuera de tu Niebla (2).',
      'Si Malphite va AP y tira su 4 (Ulti) desde fuera, ten en cuenta que entra dentro del círculo al chocar — mejor esquívala con 3 o Zhonya (Estasis).',
    ],
    mist2Rule:
      'Úsala para anular el poke de su roca (1) en oleadas de cañón o ganar RM si va armado de daño mágico.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Corte',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Hacedor de Grietas', 'Diente de Nashor', 'Ocaso y Alba'],
      situational: ['Reloj de Arena de Zhonya', 'Velo de la Banshee'],
    },
    howToPlayEarly:
      'Si Malphite va AP, pokea mucho con su 1 y busca matarte al nivel 5 con su 4. Toma Fuerzas Renovadas + Botas de Mercurio y rómpelo con tu 1 cada vez que se acerque.',
    howToPlayMid:
      'Malphite tanque no puede hacerte nada después del primer objeto. Si va AP, compra Reloj de Arena de Zhonya o Velo de la Banshee para sobrevivir su 4 (Ulti) y luego lo matas en 2 segundos.',
    emeraldMistake:
      'Quedarte con 50% de vida bajo torre frente a un Malphite AP nivel 5 sin Botas de Mercurio ni Zhonya (Estasis).',
    allInCombo: 'Esquiva o Zhonya (Estasis) su 4 → 2 + 3 → 1 (4 cargas daño verdadero) → 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 8,
  },
  {
    id: 'pantheon',
    champion: 'Pantheon',
    archetype: 'Tanques y Flex',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Pantheon muy fuerte · Nv. 5+ Gwen escala y gana si bloquea su 2/1',
    rivalSkills: {
      passive: 'Cada 5 básicos o habilidades potencia su siguiente habilidad básica.',
      skill1: 'Lanza Cometa — Estocada rápida de lanza o lanzamiento a larga distancia.',
      skill2: 'Salto del Escudo — Salta sobre ti y te aturde al instante (con pasiva da 3 golpes rápidos).',
      skill3: 'Asalto de Égida — Pone su escudo al frente volviéndose inmune a TODO daño desde esa dirección.',
      skill4: 'Gran Descarga Estelar (Ulti) — Salta al cielo y cae desde muy lejos en línea haciendo daño en área.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Necesitas la 3 para colocarte detrás de su escudo (3) y anular su inmunidad frontal.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Lanza arrojada): camina lateralmente cuando la cargue desde lejos.',
      'Habilidad 3 (Escudo frontal): salta DETRÁS de Pantheon con tu 3 para pegarle por la espalda.',
    ],
    blockWithMist2: [
      'Bloquea su lanza arrojada (1) desde fuera del círculo.',
      'Activa tu 2 en cuanto te salte encima con su 2 para ganar Armadura y mitigar sus 3 golpes potenciados.',
    ],
    mist2Rule:
      'Activa tu 2 en el segundo que salte con su escudo (2) por la Armadura extra.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Revestimiento de Huesos', 'Perseverancia'],
      secondary: 'Último Esfuerzo',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Punteras de Acero Revestidas (1200g)',
      bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Reloj de Arena de Zhonya', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Pantheon es uno de los campeones más fuertes niveles 1-3. No intercambies cuando tenga 5 cargas rojas de pasiva; aguanta hasta Punteras de Acero Revestidas.',
    howToPlayMid:
      'Cuando Pantheon ponga su escudo frontal (3), NO gastes tu 1 cargada ni tu 4 contra su escudo: salta detrás de él con tu 3 o espera 1.5s a que baje el escudo y bórralo.',
    emeraldMistake:
      'Soltar toda tu 1 cargada y tu 4 directo contra su escudo frontal (3) haciendo 0 de daño.',
    allInCombo: '2 (armadura) al recibir su salto 2 → 3 detrás de su escudo 3 → 1 (4 cargas) + 4',
    cdWindowSec: 16,
  },
  {
    id: 'kayle',
    champion: 'Kayle',
    archetype: 'Tanques y Flex',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Favorable',
    levelAdvantage: 'Gwen domina niveles 1 a 10 · Cuidado Kayle nivel 13+',
    rivalSkills: {
      passive: 'Evoluciona por niveles: a Nv. 5 gana rango de ataque permanente; a Nv. 10/15 gana ondas de fuego y más rango.',
      skill1: 'Fuego Radiante — Proyectil que ralentiza y reduce Armadura y RM.',
      skill2: 'Bendición Celestial — Cura y da velocidad de movimiento a sí misma y a un aliado.',
      skill3: 'Espadafuego Estelar — Básico potenciado a distancia que ejecuta por vida faltante.',
      skill4: 'Juicio Divino (Ulti) — Vuelve invulnerable al objetivo 2.5s y caen espadas alrededor.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Con 1 + 3 la castigas desde nivel 1 antes de que consiga rango en nivel 5.',
    dodgeWithMoveOr3: [
      'Habilidad 1 (Fuego Radiante): esquívala de costado para no quedar ralentizada.',
    ],
    blockWithMist2: [
      'Bloquea todos sus ataques a rango, su 1 y su 3 si la dejas fuera del borde de tu Niebla (2).',
    ],
    mist2Rule:
      'Activa tu 2 al lanzarte encima desde nivel 6+ para negar sus básicos a distancia.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
      secondary: 'Demoler',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Diente de Nashor (componentes) + Botas de Maná (1200g)',
      bootsAndEnchant: 'Botas de Maná → Botas del Lanzahechizos (Nv. 3 al min 10)',
      core: ['Diente de Nashor', 'Ocaso y Alba', 'Hacedor de Grietas'],
      situational: ['Sombrero Mortal de Rabadon', 'Orbe del Infinito'],
    },
    howToPlayEarly:
      'Castígala desde nivel 1: ponte delante de sus súbditos cuerpo a cuerpo y no la dejes farmear tranquila antes de nivel 5.',
    howToPlayMid:
      'Fuerza primero su 4 (Ulti - invulnerable) con 4 (1.ª) + básicos + 1 cargada. Cuando se tire su invulnerabilidad, espera 2 segundos caminando junto a ella y remátala con 4 (2.ª y 3.ª) apenas termine.',
    emeraldMistake:
      'Gastar todas tus cargas de 4 mientras Kayle es invulnerable dentro de su propia 4.',
    allInCombo: '4 (1.ª) + 3 + 1 (4 cargas) fuerza su 4 → espera 2s → 4 (2.ª y 3.ª)',
    cdWindowSec: 12,
  },
  {
    id: 'gragas',
    champion: 'Gragas',
    archetype: 'Tanques y Flex',
    isCoreMid: true,
    waveStyle: 'melee',
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Gragas sustain · Nv. 5+ Gwen gana duelos largos',
    rivalSkills: {
      passive: 'Se cura un porcentaje de su vida máxima al usar una habilidad cada pocos segundos.',
      skill1: 'Barril Rodante — Lanza un barril que puede detonar en área o dejar cargando para más daño.',
      skill2: 'Furia Ebria — Bebe reduciendo daño recibido y potencia su siguiente básico con daño porcentual.',
      skill3: 'Barrigazo — Embestida corta que aturde y empuja al primer enemigo (corta saltos).',
      skill4: 'Tonel Explosivo (Ulti) — Barril grande que explota lanzando a todos los enemigos lejos del centro.',
    },
    skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'La 3 esquiva su Barrigazo (3) y la 2 bloquea sus barriles (1 y 4) a distancia.',
    dodgeWithMoveOr3: [
      'Habilidad 3 (Barrigazo): salta hacia un lado con tu 3 para que no corte tu movimiento.',
      'Habilidad 1 (Barril): no te pares encima mientras fermenta.',
    ],
    blockWithMist2: [
      'Bloquea su barril (1) y su 4 (Ulti - Tonel Explosivo) si Gragas los lanza desde fuera de tu Niebla (2).',
    ],
    mist2Rule:
      'Activa tu 2 cuando te lances encima para evitar que su 4 (Ulti) te empuje bajo su torre.',
    runes: {
      keystone: 'Conquistador',
      resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
      secondary: 'Corte',
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: 'Botas de Mercurio (1200g) + Orbe del Olvido (si arma tanque)',
      bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)',
      core: ['Hacedor de Grietas', 'Diente de Nashor', 'Ocaso y Alba'],
      situational: ['Morellonomicón', 'Sombrero Mortal de Rabadon'],
    },
    howToPlayEarly:
      'Cuidado con su Barrigazo (3) cerca de su torre porque te puede empujar con su 4 hacia adentro. Juega trades largos cuando gaste su 3.',
    howToPlayMid:
      'Con Hacedor de Grietas y tu 1 cargada superas su curación pasiva con facilidad.',
    emeraldMistake:
      'Empujarle la oleada bajo su torre y acercarte a pegar placas dejándote meter con su 4 bajo torre.',
    allInCombo: 'Esquiva su 3 con tu 3 → 2 (bloquea su 4/1) + 1 (4 cargas) → 4 (1.ª, 2.ª y 3.ª)',
    cdWindowSec: 12,
  },
];

export const MID_MATCHUPS: MidMatchup[] = [...CORE_MID_MATCHUPS, ...EXTRA_CHAMPIONS];

export const MIST_SCENARIOS: MistScenario[] = [
  {
    id: 'edge_farm',
    label: '1. Borde vs Mago o Tirador',
    title: 'Borde de Niebla (Habilidad 2)',
    rivalName: 'Orianna / Lux / Corki',
    gwenX: 54,
    mageX: 84,
    wActive: true,
    wCenterX: 44,
    usedE: false,
    summary:
      'Gwen se coloca en el límite delantero de su Habilidad 2 (no en el centro). El rival queda fuera del círculo y su habilidad impacta contra la niebla sin hacerte daño.',
    tacticalNote:
      'Regla de oro contra rango: nunca te pares en el centro de tu 2. Párate en el borde frontal para pegar la 1 al cañón mientras sigues intocable.',
    hpSaved: 240,
  },
  {
    id: 'drag_e_w',
    label: '2. Arrastrar Niebla (2 + 3)',
    title: 'Reubicación Ofensiva (Habilidad 2 → 3)',
    rivalName: 'Syndra / Viktor / Lucian',
    gwenX: 66,
    mageX: 82,
    wActive: true,
    wCenterX: 64,
    usedE: true,
    summary:
      'Activas la Habilidad 2 y usas la Habilidad 3 hacia adelante saliendo del primer círculo: la niebla se arrastra una vez contigo, cerrando distancia mientras el rival sigue fuera.',
    tacticalNote:
      'Perfecto al nivel 5 después de conectar la 1.ª aguja de tu 4 (Ulti): su aturdimiento, láser o Ulti de empuje desaparece en el aire.',
    hpSaved: 310,
  },
  {
    id: 'melee_armor',
    label: '3. Duelo vs Asesino / Tanque',
    title: 'Armadura/RM + Bloqueo Previo (2)',
    rivalName: "Zed / Yasuo / Cho'Gath / Fizz",
    gwenX: 68,
    mageX: 74,
    wActive: true,
    wCenterX: 64,
    usedE: true,
    summary:
      'Aunque un campeón cuerpo a cuerpo entre dentro de tu círculo, tu Habilidad 2 sigue otorgando Armadura y Resistencia Mágica extra, y anula habilidades lanzadas desde atrás.',
    tacticalNote:
      'Contra Zed o Fizz, presiona tu 2 cuando salgan de su 4 (Ulti) o cuando lancen su proyectil desde fuera para anular su burst.',
    hpSaved: 290,
  },
  {
    id: 'emerald_mistake',
    label: '4. Error Típico en Esmeralda',
    title: 'Habilidad 2 Temprana y Quieta',
    rivalName: 'Orianna / Yasuo / Ziggs',
    gwenX: 38,
    mageX: 66,
    wActive: true,
    wCenterX: 38,
    usedE: false,
    isErrorCase: true,
    summary:
      'Activas la Habilidad 2 demasiado lejos del rival y te quedas quieta en el centro. El enemigo espera 4 segundos o entra caminando al círculo y te castiga durante 18s de enfriamiento.',
    tacticalNote:
      'Sin tu Habilidad 2 ni Habilidad 3 disponibles durante 18 segundos, pierdes el control de las siguientes dos oleadas enteras.',
    hpSaved: 0,
  },
];

export const WAVE_PLAN_RANGED: WaveStep[] = [
  {
    wave: 1,
    timestamp: '0:20',
    minions: 'Oleada 1 (vs Mago o Tirador)',
    hpGoal: 'Salir sobre 85% HP',
    waveState: 'Ceder empuje hacia tu torre',
    action:
      'Sube la Habilidad 1 al nivel 1. Toma los súbditos cuerpo a cuerpo cuando estén a 1 golpe y retrocede al rango seguro.',
    avoid:
      'No camines por 1 súbdito mago trasero a cambio de perder 250 de vida en poke + básicos.',
  },
  {
    wave: 2,
    timestamp: '0:50',
    minions: 'Oleada 2 · Nivel 2 al 1.º súbdito',
    hpGoal: 'Mantener 75%+ HP',
    waveState: 'Congelar justo fuera de tu torre',
    action:
      'Sube la Habilidad 3 al nivel 2. Mantén la oleada frente a tu torre para obligar al rival a adelantarse y quedar expuesto a tu jungla.',
    avoid:
      'No empujes con 1 + 3 sin visión o el rival congelará frente a su torre.',
  },
  {
    wave: 3,
    timestamp: '1:25',
    minions: 'Oleada de Cañón + Cangrejo',
    hpGoal: '70%+ HP · Habilidad 2 lista (Nivel 3)',
    waveState: 'Habilidad 2 en el borde para asegurar cañón',
    action:
      'Sube la Habilidad 2 al nivel 3. Activa la 2 en el borde frontal para limpiar el cañón sin recibir control de masas.',
    avoid:
      'No pelees el cangrejo al 1:25 si tienes súbditos chocando contra tu torre o poca vida.',
  },
  {
    wave: 4,
    timestamp: '1:55 - 2:25',
    minions: 'Oleada 4-5 · Nivel 5 (Ulti 4) y Primer Back',
    hpGoal: '1200g para Botas Mercurio / Punteras',
    waveState: 'Empuje rápido (1 + 3) → Back limpio',
    action:
      'Limpia rápido con tu 3 + 1 cargada para comprar tus botas defensivas completas. Al volver con tu 4 (Ulti), busca el primer asesinato.',
    avoid:
      'No te quedes con 25% de vida intentando rascar otra oleada; pierdes placas y ritmo.',
  },
];

export const WAVE_PLAN_MELEE: WaveStep[] = [
  {
    wave: 1,
    timestamp: '0:20',
    minions: 'Oleada 1 (vs Asesino, Tanque o Melee)',
    hpGoal: 'Dominar el centro con Habilidad 1',
    waveState: 'Empuje lento a tu favor',
    action:
      'Contra cuerpo a cuerpo (Katarina, Fizz, Zed, Cho’Gath, Talon), tú mandas al nivel 1. Párate delante de la oleada, carga tu 1 con básicos y castígalo cuando se acerque.',
    avoid:
      'No le regales el empuje nivel 1 a un rival cuerpo a cuerpo; si sube nivel 2 antes que tú, te quita la presión.',
  },
  {
    wave: 2,
    timestamp: '0:50',
    minions: 'Oleada 2 · Nivel 2 primero',
    hpGoal: '80%+ HP · Prioridad de río',
    waveState: 'Estrellar oleada 2-3 o congelar',
    action:
      'Sube nivel 2 primero, súbete la Habilidad 3 y busca un trade rápido con 1 cargada + 3 si intenta dar últimos golpes bajo presión.',
    avoid:
      'No te metas bajo su torre a nivel 2 si no sabes dónde empezó el jungla enemigo (puede gankear al 1:15).',
  },
  {
    wave: 3,
    timestamp: '1:25',
    minions: 'Oleada de Cañón + Cangrejo',
    hpGoal: 'Rotar primero al Cangrejo',
    waveState: 'Empuje completado → Visión o Cangrejo',
    action:
      'Al haber estrellado la oleada, ayuda a tu jungla en el cangrejo o coloca centinela profundo en los picuchillos rivales.',
    avoid:
      'No te quedes pegando placas sin visión cuando el rival acaba de subir nivel 3.',
  },
  {
    wave: 4,
    timestamp: '1:55 - 2:25',
    minions: 'Oleada 4-5 · Rebote y Congelamiento',
    hpGoal: '1200g Punteras de Acero Revestidas / Mercurio',
    waveState: 'Rebote hacia tu torre → All-in con 4 (Ulti)',
    action:
      'Tras volver con botas defensivas, deja que la oleada rebote hacia ti. Congela cerca de tu torre y obliga al rival a caminar largo para matarlo al nivel 5.',
    avoid:
      'Si el rival desaparece hacia Bot, avisa inmediato y destrúyele la torre.',
  },
];

export const PRE_GAME_CHECKLIST: ChecklistItem[] = [
  {
    id: 'check_resolve',
    text: '1. Ajusta Valor vs Precisión según el duelo (1 runa por fila, sin cruces)',
    why: 'En Wild Rift 7.3g solo puedes llevar 1 runa por fila en tu rama principal. Elegir bien Valor (aguante) o Precisión (DPS con Brutal + Último Esfuerzo/Corte + Leyenda: Celeridad) define los primeros 4 minutos.',
    ifPoke:
      'Contra Magos de Poke o Tiradores (Orianna, Lux, Viktor, Tristana, Ziggs): ve Valor principal con Fuerzas Renovadas (Valor · Fila 2) + Último Esfuerzo (Precisión · Fila 2) para curarte tras el desgaste.',
    ifMelee:
      'Contra Asesinos o Luchadores cuerpo a cuerpo: lleva Revestimiento de Huesos (Valor · Fila 2) si tienen burst rápido (Zed, Yasuo, Pantheon), o ve Precisión principal (Brutal + Último Esfuerzo/Corte + Leyenda: Celeridad) en líneas favorables y contra tanques.',
  },
  {
    id: 'check_keystone',
    text: '2. Elige la Runa Clave correcta: Sobre la Marcha vs Conquistador',
    why: 'Conquistador no se activa si no puedes acercarte a golpear 6 veces; adaptarla te permite llegar sano al nivel 5 sin perder farm.',
    ifPoke:
      'Si el rival te castiga desde muy lejos (Orianna, Viktor, Ziggs, Lucian, Caitlyn): lleva Sobre la Marcha (Runa Clave). Golpea un súbdito para curarte y usar esa velocidad para esquivar.',
    ifMelee:
      'Si el rival pelea cuerpo a cuerpo o tiene rango medio (Zed, Yone, Cho\'Gath, Lux, Ahri): lleva Conquistador (Runa Clave) para ganar todos los duelos largos y escalar con Diente de Nashor + Ocaso y Alba.',
  },
  {
    id: 'check_boots',
    text: '3. Fija tus Botas Nv. 2 (1200g → Nv. 3 al min 10) y tu núcleo 7.3g',
    why: 'En Wild Rift 7.3g completar botas primero te da velocidad y tenacidad/armadura clave, y al minuto 10 evolucionan a Nivel 3; luego cierras Diente de Nashor + Ocaso y Alba + Hacedor de Grietas.',
    ifPoke:
      'Contra daño mágico pesado o CC (Orianna, Syndra, Lux, Veigar): primer back a Botas de Mercurio (1200g, 30% Tenacidad → Trituradoras Encadenadas al min 10) con Destello + Ignición.',
    ifMelee:
      'Contra daño físico o tiradores (Zed, Yasuo, Yone, Tristana, Lucian, Irelia): primer back a Punteras de Acero Revestidas (1200g → Blindadas de Avance al min 10) y luego suma Reloj de Arena de Zhonya.',
  },
  {
    id: 'check_wave1',
    text: '4. Decide desde la carga qué harás en la Oleada 1 (Ceder vs Presionar)',
    why: 'Si regalas media barra de vida en el primer minuto por un súbdito de 40 de oro, te arruinas los siguientes 3 minutos de línea.',
    ifPoke:
      'Contra Rango (Magos / Tiradores): NO golpees los súbditos a nivel 1. Quédate en rango de experiencia, deja que la oleada llegue cerca de tu torre y usa tu Habilidad 1 solo para asegurar el último golpe.',
    ifMelee:
      'Contra Cuerpo a Cuerpo (Asesinos / Tanques): sube Habilidad 1 a nivel 1, párate adelante cargando 4 tijeretazos en los súbditos y castiga cada vez que intente dar un último golpe.',
  },
  {
    id: 'check_w_edge',
    text: '5. Identifica qué habilidad rival anularás con tu Niebla (Habilidad 2)',
    why: 'Tu Habilidad 2 tiene 18 segundos de enfriamiento al inicio: si la gastas por reflejo ante un golpe barato, quedas totalmente expuesta.',
    ifPoke:
      'Contra Rango: no te pares en el centro de tu 2, párate en el borde delantero. Guárdala para anular su CC o Ulti clave (ej: Jaula 1 de Lux, Empujón 3 de Syndra, Ulti 4 de Lucian).',
    ifMelee:
      'Contra Melee: actívala al iniciar el choque cercano para ganar Armadura y Resistencia Mágica extra, o para bloquear el proyectil que inicia su entrada (Tornado 1 de Yasuo, Tiburón 4 de Fizz).',
  },
];

export type { RivalTacticalGuide };

export function getRivalTacticalGuide(matchup: MidMatchup): RivalTacticalGuide {
  const found = RIVAL_GUIDES_CORE[matchup.id] ?? RIVAL_GUIDES_EXTRA[matchup.id];
  if (found) return found;
  return {
    movement: {
      wavePosition:
        matchup.waveStyle === 'ranged'
          ? 'Sepárate de tus súbditos para no regalar poke mientras limpia la oleada.'
          : 'Párate junto a los súbditos cuerpo a cuerpo para castigar sus últimos golpes.',
      footwork:
        'Muévete en diagonal lateral de 90° tras cada amague; evita retroceder en línea recta.',
      mistFootwork:
        matchup.waveStyle === 'ranged'
          ? 'Activa tu Habilidad 2 colocándote en el borde delantero (nunca en el centro) para avanzar sin daño.'
          : 'Activa tu Habilidad 2 al chocar para sumar Armadura y Resistencia Mágica mientras esquivas con la 3.',
    },
    skills: {
      1: {
        visual: matchup.rivalSkills.skill1,
        dodge: matchup.dodgeWithMoveOr3[0] ?? 'Camina perpendicular o esquiva con tu Habilidad 3.',
      },
      2: {
        visual: matchup.rivalSkills.skill2,
        dodge: matchup.blockWithMist2[0] ?? 'Usa tu Habilidad 2 desde el borde si viene a distancia.',
      },
      3: {
        visual: matchup.rivalSkills.skill3,
        dodge: 'Observa la animación inicial y responde con tu Habilidad 3 lateral.',
      },
      4: {
        visual: matchup.rivalSkills.skill4,
        dodge: matchup.mist2Rule,
      },
    },
  };
}

export function normalizeChampionSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

export function matchesChampionSearch(
  champion: string,
  archetype: string,
  rawQuery: string
): boolean {
  const q = normalizeChampionSearch(rawQuery);
  if (!q) return true;
  const normChamp = normalizeChampionSearch(champion);
  const normArch = normalizeChampionSearch(archetype);
  const qAlt = q.replace(/ghat/g, 'gath');
  return normChamp.includes(q) || normChamp.includes(qAlt) || normArch.includes(q);
}

