import {
  DifficultyLevel,
  MID_MATCHUPS,
  MidMatchup,
  RivalTacticalGuide,
  getRivalTacticalGuide,
} from './gwenMidData';
import type { PlayerChampionId } from './championModes';

export const CORE_TOP_RIVAL_IDS = new Set<string>([
  'aatrox',
  'ambessa',
  'camille',
  'chogath',
  'darius',
  'drmundo',
  'fiora',
  'garen',
  'gnar',
  'gragas',
  'gwen',
  'irelia',
  'jax',
  'jayce',
  'kayle',
  'kennen',
  'malphite',
  'mordekaiser',
  'nasus',
  'olaf',
  'ornn',
  'pantheon',
  'poppy',
  'renekton',
  'riven',
  'rumble',
  'sett',
  'shen',
  'singed',
  'sion',
  'teemo',
  'tryndamere',
  'urgot',
  'vayne',
  'volibear',
  'yasuo',
  'yone',
]);

const GWEN_AS_RIVAL: MidMatchup = {
  id: 'gwen',
  champion: 'Gwen',
  archetype: 'Tanques y Flex',
  isCoreMid: false,
  waveStyle: 'melee',
  difficulty: 'Alta',
  levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Cuidado su daño verdadero y porcentual',
  rivalSkills: {
    passive: 'Mil Cortes — Sus básicos y habilidades infligen daño mágico porcentual según tu vida máxima y la curan.',
    skill1: '¡Corte, Corte! — Tijeretazos rápidos en cono; con 4 cargas el centro inflige daño verdadero puro.',
    skill2: 'Niebla Consagrada — Círculo que la vuelve intocable desde fuera y le da Armadura/RM extra dentro.',
    skill3: 'Salto y Costura — Dash corto que aumenta rango y velocidad de ataque; baja su CD al dar un básico.',
    skill4: 'Bordado (Ulti) — Dispara 1, 2 y 3 agujas en línea que ralentizan e infligen daño mágico porcentual.',
  },
  skillOrderEarly: 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2',
  skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
  skillOrderReason: 'Tu daño sostenido castiga los espacios de enfriamiento entre sus tijeretazos cargados.',
  dodgeWithMoveOr3: ['Sal lateralmente de su 1 cargada de 4 marcas para no recibir el daño verdadero del centro.'],
  blockWithMist2: ['Entra dentro del círculo de su Niebla (2) para poder golpearla normalmente.'],
  mist2Rule: 'No lances habilidades importantes desde fuera de su Niebla (2); entra al círculo o espera 4 segundos.',
  runes: {
    keystone: 'Conquistador',
    resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
    secondary: 'Revestimiento de Huesos',
    summoners: 'Destello + Ignición',
  },
  items: {
    firstBack: 'Botas de Mercurio (1200g)',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Fin del Ingenio'],
    situational: ['Llamado del Verdugo / Espadafuria', 'Rostro Espiritual'],
  },
  howToPlayEarly: 'Respeta cuando tenga 4 barras blancas cargadas debajo de su vida.',
  howToPlayMid: 'Evita pelear en línea recta frente a sus agujas de 4 (Ulti) y corta su curación.',
  emeraldMistake: 'Quedarte parado frente al centro de su 1 cargada comiéndote daño verdadero.',
  allInCombo: 'Esquiva su 1 cargada lateralmente y castiga mientras recarga.',
  cdWindowSec: 8,
};

const GWEN_VISUAL_GUIDE: RivalTacticalGuide = {
  movement: {
    wavePosition: 'Párate a un costado de los súbditos para que no cargue su 1 gratis mientras te golpea.',
    footwork: 'Muévete perpendicular en cuanto tenga 4 marcas bajo su barra de vida.',
    mistFootwork: 'Si activa Niebla (2), camina o salta dentro del círculo si quieres golpearla.',
  },
  skills: {
    1: {
      visual: 'Carga hasta 4 rayas blancas bajo su vida y desata tijeretazos rápidos en cono frente a ella.',
      dodge: 'Camina en diagonal lateral en cuanto veas el primer tijeretazo para que el golpe final no te dé en el centro.',
    },
    2: {
      visual: 'Crea un círculo azul verdoso brillante alrededor suyo (puede moverlo una vez si sale del borde).',
      dodge: 'Si necesitas pegarle, entra dentro del círculo; desde fuera tus habilidades y ganchos desaparecen.',
    },
    3: {
      visual: 'Deslizamiento corto con estela azul que potencia el alcance y brillo de sus tijeras.',
      dodge: 'Ten en cuenta este salto para que no entre dentro de tu filo exterior (Darius) o esquive tu giro (Jax).',
    },
    4: {
      visual: 'Lanza 1 aguja recta, luego 3 y finalmente 5 agujas azules en línea que ralentizan.',
      dodge: 'Muévete lateralmente entre cada oleada de agujas y corta su curación con Corta-curas o Ignición.',
    },
  },
};

export interface TopOverride {
  difficulty: DifficultyLevel;
  levelAdvantage: string;
  skillOrderEarly?: string;
  skillMaxOrder?: string;
  skillOrderReason?: string;
  dodgeWithMoveOr3: string[];
  blockWithMist2: string[];
  mist2Rule: string;
  keystone?: string;
  resolve?: string[];
  secondary?: string;
  summoners?: string;
  firstBack?: string;
  bootsAndEnchant?: string;
  core?: string[];
  situational?: string[];
  howToPlayEarly: string;
  howToPlayMid: string;
  emeraldMistake: string;
  allInCombo: string;
  wavePosition?: string;
  footwork?: string;
  mistFootwork?: string;
  skillDodges?: Partial<Record<1 | 2 | 3 | 4, string>>;
}

const DARIUS_OVERRIDES: Record<string, TopOverride> = {
  gwen: {
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Darius domina · Nv. 5+ Gana quien controle el filo de tu 1 vs su salto 3',
    dodgeWithMoveOr3: [
      'Su 1 cargada (4 barras): camina lateralmente en cuanto tijeretee para no comer el daño verdadero del centro.',
      'Su salto 3 hacia adentro: cuando tires tu 1, espera a que gaste su 3 o usa Gancho (3) + 2 para alejarla al filo exterior.',
    ],
    blockWithMist2: [
      '¡Cuidado! Si Gwen tiene Niebla (2) y estás fuera de su círculo, tu Gancho (3) y filo de 1 NO la tocan.',
      'Usa 2 (ralentización 90%) + caminar atrás para que tu filo exterior (1) la golpee desde dentro de su Niebla.',
    ],
    mist2Rule: 'Pelea dentro de su Niebla (2) y guarda tu Gancho (3) para cancelar su intento de meterse en tu mango.',
    firstBack: 'Botas de Mercurio (1200g) + Llamado del Verdugo / Bacteriófago',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas (o Proto-cinturón)',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Rostro Espiritual'],
    situational: ['Recordatorio Mortal (Corta-curas)', 'Coraza del Muerto'],
    howToPlayEarly:
      'Darius destruye a Gwen en niveles 1-4 si la enganchas o caminas con 2 cuando intente farmear. Zonea el arbusto desde el segundo 20.',
    howToPlayMid:
      'Si Gwen salta hacia tu pecho con su 3 para esquivar el filo de tu 1, jálala con tu 3 → básico + 2 y camina atrás para clavar el filo y rematar con 4.',
    emeraldMistake: 'Tirar Diezmar (1) cuando Gwen todavía tiene su salto (3) listo para meterse en tu cuerpo.',
    allInCombo: 'Básico + 2 (slow 90%) → camina al filo 1 (si salta adentro, usa 3 para reacomodar) → 5 marcas + 4',
    wavePosition: 'Párate entre ella y los súbditos cuerpo a cuerpo en niveles 1-4; en nivel 5+ mantén espacio para no comer su 1 gratis.',
    footwork: 'Camina en círculo pegado a ella para evitar el centro de su 1 y el tren de agujas de su 4.',
    mistFootwork: 'Nunca lances tu Gancho (3) si estás parado fuera de su círculo de Niebla (2).',
  },
  jax: {
    difficulty: 'Alta',
    levelAdvantage: 'Duelo de habilidad puro · Gana Darius si corta su Salto (1) o Contraataque (3) con tu Gancho (3)',
    dodgeWithMoveOr3: [
      'Contraataque (3): NO gastes tu 2 (Golpe Inmovilizador) mientras Jax gira el farol, o lo bloqueará por completo.',
      'Truco Challenger: apenas veas que Jax salta con 1 hacia ti o termina su giro (3), usa tu Gancho (3) para empujarlo/jalarlo y ganar tiempo.',
    ],
    blockWithMist2: [
      'Tu Gancho (3) tiene el mismo alcance que su stun: si lo jalas justo cuando termina su 3, ambos se cancelan y luego ganas con 1 + 2.',
      'Mantén el filo exterior de tu 1 mientras gira: ¡el filo de Diezmar (1) SÍ daña y cura aunque Jax tenga Contraataque (3) activo!',
    ],
    mist2Rule: 'Nunca ataques con básicos ni 2 durante su giro (3); aprovecha esos 2 segundos para clavar el filo exterior de tu 1.',
    firstBack: 'Punteras de Acero Revestidas (1200g) + Bacteriófago',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Coraza del Muerto'],
    situational: ['Cota de Espinas', 'Presagio de Randuin'],
    howToPlayEarly:
      'Si Jax inicia con 3 al nivel 1, retrocede 2 segundos sin darle básicos en su giro y castígalo apenas termine el aturdimiento.',
    howToPlayMid:
      'Si Jax salta adentro con 1 para esquivar tu 1, usa tu Gancho (3) después de su salto o camina con Fantasmal para volver a ponerlo en tu filo.',
    emeraldMistake: 'Gastar tu Habilidad 2 en medio de su Contraataque (3) y darle carga de daño gratis.',
    allInCombo: 'Esquiva o aguanta su 3 cargando tu filo 1 → Gancho (3) → Básico + 2 + Básicos hasta 5 marcas → 4',
    wavePosition: 'Controla los arbustos y obliga a Jax a gastar su Salto (1) para acercarse, nunca saltes primero.',
    footwork: 'Cuando Jax prenda su 3, camina hacia atrás midiendo la distancia del filo exterior de tu 1.',
    mistFootwork: 'Guarda Gancho (3) para interrumpir su salto de escape o reacomodar tu filo exterior.',
  },
  aatrox: {
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Darius si evita puntas de 1 · Nv. 5+ Gana Darius con Fantasmal y Corta-curas',
    dodgeWithMoveOr3: [
      'Cortes 1 y 2 de su Habilidad 1: camina dentro de su cuerpo o sal con Fantasmal; esquiva el 3.º círculo lateralmente.',
      'Cadenas (2): sal perpendicularmente hacia un lado antes de 1.5s.',
    ],
    blockWithMist2: [
      'Jala con Gancho (3) justo cuando Aatrox intente retroceder con su dash (3) para acomodar su tercer corte.',
      'Gana con 5 marcas + 4 antes de que se cure todo con su 4 (Ulti).',
    ],
    mist2Rule: 'Compra Recordatorio Mortal / Corta-curas pronto y corre encima con Fantasmal cuando gaste su tercer corte de 1.',
    firstBack: 'Cota de Zarzas / Llamado del Verdugo (800g) + Botas de Acero Revestidas',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Cota de Espinas'],
    situational: ['Recordatorio Mortal', 'Coraza del Muerto'],
    howToPlayEarly: 'Al nivel 1 eres mucho más fuerte si caminas pegado a él cuando tire su primer corte.',
    howToPlayMid: 'Activa Fantasmal al nivel 5 para esquivar todas sus puntas rojas y ejecutarlo al llegar a 5 marcas.',
    emeraldMistake: 'Recibir las 3 puntas rojas de su 1 a distancia media sin usar Fantasmal ni caminar hacia adentro.',
    allInCombo: 'Esquiva 1er corte con Fantasmal → 3 + Básico + 2 → Filo 1 → 5 marcas + 4',
  },
  fiora: {
    difficulty: 'Alta',
    levelAdvantage: 'Duelo táctico de Gancho (3) vs Réplica (2)',
    dodgeWithMoveOr3: [
      'Réplica (2): si Fiora bloquea tu Gancho (3) o tu Guillotina (4) con su postura de inmunidad, pierdes el duelo.',
      'Truco Challenger: usa Gancho (3) → ¡y lanza tu 1 inmediato! El micro-levantamiento del Gancho (3) garantiza el filo de la 1 antes de que pueda activar su Réplica (2).',
    ],
    blockWithMist2: [
      'Cuidado con tu 4 (Ulti): amaga con básicos para forzar su Réplica (2) antes de apretar Guillotina Noxiana.',
      'Si marca punto débil delante de ti, retrocede un segundo fuera de visión para reiniciarlo por detrás.',
    ],
    mist2Rule: 'Nunca tires la Guillotina (4) si Fiora todavía tiene su Réplica (2) disponible.',
    firstBack: 'Cota de Zarzas (800g) + Punteras de Acero Revestidas (1200g)',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Cota de Espinas'],
    situational: ['Coraza del Muerto', 'Presagio de Randuin'],
    howToPlayEarly: 'Pega detrás de puntos débiles pegado a un muro cuando tire su 4 (Ulti) para que no pueda romper las 4 marcas.',
    howToPlayMid: 'Cota de Zarzas corta su curación de pasiva y te da armadura clave para aguantar hasta las 5 marcas.',
    emeraldMistake: 'Apretar tu 4 (Guillotina) directo sobre su Réplica (2) perdiendo todo el daño verdadero.',
    allInCombo: '3 + Filo 1 inmediato (sin darle tiempo de Réplica) → básicos + 2 → espera su 2 → 4',
  },
  camille: {
    difficulty: 'Media',
    levelAdvantage: 'Darius domina toda la fase de líneas si corta su Gancho (3) de muro',
    dodgeWithMoveOr3: [
      'Tiro de Gancho (3): en cuanto Camille se pegue a la pared y vuele hacia ti, usa tu Gancho (3) en el aire para cortarle el dash y cancelarle el stun.',
    ],
    blockWithMist2: [
      'Barrido (2): camina hacia adelante para esquivar la punta exterior y devolverle Gancho (3) + combo.',
      'Dentro de su jaula (4), Darius gana siempre por 5 marcas.',
    ],
    mist2Rule: 'Guarda tu Gancho (3) para cortarle su patada de muro (3) en el aire.',
    firstBack: 'Punteras de Acero Revestidas (1200g) + Bacteriófago',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Coraza del Muerto'],
    situational: ['Presagio de Randuin', 'Cota de Espinas'],
    howToPlayEarly: 'Castígala cada vez que use su barrido (2) o no tenga su escudo pasivo listo.',
    howToPlayMid: 'Si te encierra con su Ulti (4), sonríe: la obligaste a pelear cuerpo a cuerpo donde llegas a 5 marcas gratis.',
    emeraldMistake: 'Gastar tu Gancho (3) al vacío dejándole libre la patada desde la pared para escapar.',
    allInCombo: 'Corta su 3 con tu 3 → Básico + 2 → Filo 1 → 5 marcas + 4',
  },
  sett: {
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Sett burst · Nv. 5+ Darius gana con filo 1 y esquivando el centro de su 2',
    dodgeWithMoveOr3: [
      'Trastazo (2): ¡NUNCA te comas el centro blanco de daño verdadero! Cuando cargue el puño, camina lateralmente o usa Fantasmal alrededor suyo.',
    ],
    blockWithMist2: [
      'Usa tu 1 en el filo exterior para no quedarte a rango de sus dos puñetazos seguidos sin ganar curación.',
      'Guarda tu 4 (Guillotina) para cuando caiga el escudo gigante de su 2 o para rematarlo antes de que lo active.',
    ],
    mist2Rule: 'Kitea a Sett con Fantasmal y Botas de velocidad mientras sangra por Hemorragia; no te quedes quieto pegando en su 2.',
    firstBack: 'Punteras de Acero Revestidas (1200g) + Bacteriófago',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Coraza del Muerto'],
    situational: ['Presagio de Randuin', 'Cota de Espinas'],
    howToPlayEarly: 'No te pares entre tus súbditos y él para que no te aturda con Rompecaras (3).',
    howToPlayMid: 'Con Fantasmal das vueltas alrededor suyo evitando su puño (2) y aplicas 5 marcas fácil.',
    emeraldMistake: 'Tirar tu 4 justo cuando Sett tiene todo el escudo blanco de su 2 recién activado.',
    allInCombo: 'Básico + 2 + Filo 1 (kiteando) → esquiva centro de su 2 lateralmente → 3 + 4 tras caer su escudo',
  },
  vayne: {
    difficulty: 'Extrema',
    levelAdvantage: 'Nv. 1-4 Vayne · Nv. 5+ Solo ganas con Fantasmal + Destello y arbustos',
    dodgeWithMoveOr3: [
      'Condena (3): nunca te pares cerca de las paredes laterales de Top para no quedar clavado contra el muro.',
      'Voltereta (1): camina hacia ella con Fantasmal para forzar su voltereta antes de tirar Gancho (3).',
    ],
    blockWithMist2: [
      'Si logras jalarla con Gancho (3), haz Básico + 2 y camina atrás para el filo de la 1 antes de que use su Condena (3).',
    ],
    mist2Rule: 'Necesitas Fase Veloz o Conquistador + Fantasmal + Capa del Nimbo + Botas rápidas; no regales vida en nivel 1.',
    keystone: 'Fase Veloz',
    resolve: ['Capa del Nimbo', 'Celeridad', 'Camino de Agua'],
    secondary: 'Fuerzas Renovadas',
    summoners: 'Destello + Fantasmal',
    firstBack: 'Punteras de Acero Revestidas (1200g) + Capa de Agilidad / Bacteriófago',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Protocinturón / Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Coraza del Muerto', 'Guantelete de Sterak'],
    situational: ['Presagio de Randuin', 'Fuerza de la Naturaleza'],
    howToPlayEarly: 'Cede todo farm peligroso en oleadas 1-3. Juega dentro de los arbustos y espera al jungla o nivel 5.',
    howToPlayMid: 'Activa Fantasmal + Protocinturón desde un arbusto sin visión y guárdate el Destello para seguir su 3 o Destello.',
    emeraldMistake: 'Caminar hacia Vayne en línea recta sin Fantasmal comiendo 6 disparos de daño verdadero.',
    allInCombo: 'Fantasmal desde arbusto → fuerza su 1/3 → 3 (Gancho) → Básico + 2 → Filo 1 → 4',
  },
  teemo: {
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Teemo poke · Nv. 5+ Darius lo borra si conecta Gancho (3)',
    dodgeWithMoveOr3: [
      'Dardo Cegador (1): cuando te ciegue, tus básicos y tu 2 fallan, ¡PERO el filo de tu Habilidad 1 y tu 4 SÍ hacen todo su daño!',
    ],
    blockWithMist2: [
      'Si te ciega al jalarlo con 3, no gastes tu 2 al aire: tira tu Filo 1 mientras pasa la ceguera y luego remata.',
    ],
    mist2Rule: 'Usa Fuerzas Renovadas + Botas de Mercurio + Lente Reveladora desde nivel 5; un solo Gancho (3) con Fantasmal es kill.',
    keystone: 'Fase Veloz',
    resolve: ['Capa del Nimbo', 'Celeridad', 'Camino de Agua'],
    secondary: 'Fuerzas Renovadas',
    summoners: 'Destello + Fantasmal',
    firstBack: 'Botas de Mercurio (1200g) + Bacteriófago',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas',
    core: ['Fuerza de la Trinidad', 'Fuerza de la Naturaleza', 'Guantelete de Sterak'],
    situational: ['Rostro Espiritual', 'Coraza del Muerto'],
    howToPlayEarly: 'Aguanta en arbustos sin regalar vida gratis. Al nivel 3-5, si camina al alcance de tu Gancho (3) sin su velocidad (2), muere.',
    howToPlayMid: 'Limpia hongos con Lente Reveladora antes de activar Fantasmal.',
    emeraldMistake: 'Gastar tu Habilidad 2 justo mientras tienes el icono de Ceguera encima.',
    allInCombo: 'Fantasmal + 3 (Gancho) → Filo 1 (mientras pasa ceguera) → Básico + 2 → 5 marcas + 4',
  },
  garen: {
    difficulty: 'Favorable',
    levelAdvantage: 'Darius domina a Garen en toda la línea',
    dodgeWithMoveOr3: [
      'Silencio (1): activa tu Habilidad 1 ANTES de que su espada silenciadora te golpee para que el giro siga mientras estás silenciado.',
    ],
    blockWithMist2: [
      'Mantén 1 marca de sangrado sobre él cada pocos segundos para que su pasiva curativa nunca se active.',
      'Si intenta correr con su 1 tras perder el trade, jálalo de vuelta con Gancho (3).',
    ],
    mist2Rule: 'El sangrado pasivo de Darius cancela por completo la regeneración pasiva de Garen.',
    firstBack: 'Cuchilla Oscura / Bacteriófago + Punteras de Acero Revestidas',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Cuchilla Oscura', 'Guantelete de Sterak'],
    situational: ['Coraza del Muerto', 'Rostro Espiritual'],
    howToPlayEarly: 'Párate delante de la oleada desde nivel 1; Garen nunca te gana un intercambio de 4+ segundos.',
    howToPlayMid: 'Apenas gaste su Coraje (2 - escudo), sigue pegando hasta 5 marcas y remata con 4 antes de su propia Guillotina.',
    emeraldMistake: 'Dejarlo escapar y esperar 10 segundos sin pegarle para que regenere toda su vida.',
    allInCombo: 'Básico + 2 → persigue su giro con Filo 1 → Gancho (3) cuando intente huir → 5 marcas + 4',
  },
  mordekaiser: {
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Darius · Nv. 5+ Gana quien esquive habilidad clave (su 1 aislada vs tu filo 1)',
    dodgeWithMoveOr3: [
      'Aniquilación (1): pelea junto a tus súbditos para que el mazazo no pegue daño aislado, o esquívalo lateralmente.',
      'Garra (3): camina en perpendicular para no ser jalado hacia él.',
    ],
    blockWithMist2: [
      'Dentro de su Reino de la Muerte (4), tienes que usar Filo 1 + Fantasmal para kitar su pasiva mientras subes tus 5 marcas.',
    ],
    mist2Rule: 'Compra Fajín de Mercurio (encanto) si te encierra muy atrás, o Botas de Mercurio + Fuerza de la Naturaleza.',
    firstBack: 'Botas de Mercurio (1200g) + Bacteriófago',
    bootsAndEnchant: 'Botas de Mercurio → Fajín (Quicksilver) / Trituradoras',
    core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Fuerza de la Naturaleza'],
    situational: ['Rostro Espiritual', 'Cuchilla Oscura'],
    howToPlayEarly: 'Al nivel 1-4 Darius destroza a Mordekaiser; zonea desde el primer minuto para sacarle ventaja de oro.',
    howToPlayMid: 'Llega a 5 marcas antes de que él junte su barra blanca de escudo (2) y remátalo antes de que se cure.',
    emeraldMistake: 'Pelear aislado lejos de súbditos con 0 marcas mientras Mordekaiser ya tiene su tormenta pasiva activa.',
    allInCombo: 'Básico + 2 → Filo 1 → esquiva su mazazo 1 lateralmente → 3 + 5 marcas + 4',
  },
};

const JAX_OVERRIDES: Record<string, TopOverride> = {
  gwen: {
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Jax con Contraataque (3) · Nv. 5+ Gana Jax si guarda Salto (1) y esquiva el centro de su 1',
    dodgeWithMoveOr3: [
      '¡Corte, Corte! (1 de Gwen): cuando veas 4 marcas blancas bajo su vida, usa tu Salto (1) hacia un lado o detrás de ella para esquivar el centro de daño verdadero.',
      'Niebla Consagrada (2): como Jax pelea cuerpo a cuerpo, entra dentro de su círculo caminando o con tu 1 para pegarle normal.',
    ],
    blockWithMist2: [
      'Tu Contraataque (3) esquiva TODOS sus básicos potenciados con la 3 (el daño mágico en impacto de su pasiva también se frena en básicos).',
      '¡Atención! El daño de su Habilidad 1 SÍ te pega mientras giras con la 3 — por eso usa Salto (1) lateral para esquivar su 1.',
    ],
    mist2Rule: 'Camina hacia ella con Contraataque (3) activo y guarda tu Salto (1) para rodear su 1 cargada de 4 marcas o escapar si te ultea.',
    firstBack: 'Brillo (Sheen) + Botas de Mercurio (1200g)',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas',
    core: ['Fuerza de la Trinidad', 'Fin del Ingenio', 'Guantelete de Sterak'],
    situational: ['Desgarrador Divino', 'Ángel Guardián'],
    howToPlayEarly:
      'Presiónala desde nivel 1-3 con Contraataque (3) + Pasiva cargada cada vez que dé últimos golpes. No te quedes quieto frente a sus tijeras.',
    howToPlayMid:
      'Con Fuerza de la Trinidad + Fin del Ingenio ganas el duelo 1v1 en línea lateral si esquivas al menos una carga de su 1 o sus agujas de 4.',
    emeraldMistake: 'Quedarte parado frente a sus tijeras pensando que tu Contraataque (3) bloquea su Habilidad 1.',
    allInCombo: 'Camina con 3 → Stun + Básico + 2 → Salto (1) lateral para esquivar su 1 cargada → 4 + Básicos',
    wavePosition: 'Pelea cerca de los súbditos aliados para tener siempre un objetivo atrás donde saltar con tu 1 si falla el duelo.',
    footwork: 'Da pasos alrededor de Gwen mientras pegas básicos para que falle el centro de sus tijeras.',
    mistFootwork: 'Activa Maestro de Armas (4) dentro de su pelea para sumar Armadura y mucha RM contra su daño.',
  },
  darius: {
    difficulty: 'Alta',
    levelAdvantage: 'Duelo de timing puro: tu Salto (1) y Contraataque (3) contrarrestan todo su kit si los usas bien',
    dodgeWithMoveOr3: [
      'Diezmar (1 de Darius): en cuanto levante el hacha para girar, usa tu Salto (1) DIRECTO ENCIMA DE SU CUERPO (dentro del mango interior) para negarle curación, daño y marca.',
      'Golpe Inmovilizador (2): activa Contraataque (3) para esquivar su golpe ralentizador.',
    ],
    blockWithMist2: [
      'Contraataque (3) bloquea por completo los básicos y la Habilidad 2 de Darius, frenando que acumule sus 5 marcas de Hemorragia.',
      'Ojo: el filo exterior de su 1 SÍ atraviesa tu 3, por eso debes saltar ADENTRO de su cuerpo.',
    ],
    mist2Rule: '¡Regla de Oro! Nunca saltes con la 1 hacia Darius sin razón; guárdala para saltar ADENTRO cuando tire su 1, o para salir tras tu stun (3).',
    firstBack: 'Brillo (Sheen) + Punteras de Acero Revestidas (1200g)',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Hoja del Rey Arruinado', 'Guantelete de Sterak'],
    situational: ['Desgarrador Divino', 'Ángel Guardián'],
    howToPlayEarly:
      'Haz trades cortos de 2 segundos: camina con Contraataque (3), aturde, pega básico + 2 y salta hacia un súbdito aliado antes de que te jale con su 3.',
    howToPlayMid:
      'Con Trinidad + Rey Arruinado + tu 4 (Ulti) lo derrites en pelea directa si entras en el mango de su 1 y bloqueas su 2 con tu 3.',
    emeraldMistake: 'Correr hacia atrás cuando gira su hacha (1) comiéndote el filo exterior y dejándolo curarse y llegar a 5 marcas.',
    allInCombo: 'Básicos + 3 (bloquea su 2) → Stun → 1 ADENTRO cuando gire su 1 → 2 + 4 + Básicos',
    wavePosition: 'Deja siempre un súbdito aliado atrás como ruta de escape tras un trade corto.',
    footwork: 'Camina hacia su pecho (nunca hacia atrás) si estás cerca cuando empiece la animación de su 1.',
    mistFootwork: 'Guarda tu 3 para cuando Darius intente acumular marcas rápidas tras su Gancho (3).',
  },
  fiora: {
    difficulty: 'Alta',
    levelAdvantage: 'Duelo mental entre tu Contraataque (3) y su Réplica (2)',
    dodgeWithMoveOr3: [
      'Réplica (2 de Fiora): nunca sueltes automáticamente el segundo cast de tu Contraataque (3) al instante. Puedes mantenerlo 2 segundos o reactivar antes para engañar su Réplica.',
    ],
    blockWithMist2: [
      'Tu Contraataque (3) esquiva su Embestida (1) y los golpes críticos de su 3, impidiendo que rompa tus puntos débiles.',
    ],
    mist2Rule: 'Varía el segundo exacto en que detonas tu Contraataque (3) — temprano o al final — para que Fiora falle su Réplica (2) y no te aturda.',
    firstBack: 'Cota de Zarzas (800g) + Brillo + Punteras de Acero Revestidas',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Desgarrador Divino', 'Guantelete de Sterak'],
    situational: ['Cota de Espinas', 'Ángel Guardián'],
    howToPlayEarly: 'Si sale un punto débil al frente, aléjate un segundo para reiniciarlo atrás.',
    howToPlayMid: 'Si Fiora ultea, pégate a una pared para taparle la última marca mientras peleas con tu 4.',
    emeraldMistake: 'Soltar tu stun de 3 siempre al mismo ritmo predecible directo contra su Réplica (2).',
    allInCombo: 'Activa 3 esquivando su 1 → mueve lateralmente el stun para baitear su 2 → 2 + 4 + Básicos',
  },
  garen: {
    difficulty: 'Media',
    levelAdvantage: 'Jax gana si bloquea su Silencio (1) con Contraataque (3)',
    dodgeWithMoveOr3: [
      'Golpe Decisivo (1): apenas veas que su espada brilla y corre hacia ti, prende Contraataque (3) para bloquear el silencio por completo.',
    ],
    blockWithMist2: [
      'Cuando gire con su Juicio (3), usa tu Salto (1) hacia un súbdito atrás o aguanta con tu Ulti (4) activa.',
    ],
    mist2Rule: 'Guarda Contraataque (3) exclusivamente para anular la espada silenciadora (1) de Garen.',
    firstBack: 'Brillo + Punteras de Acero Revestidas (o Desgarrador Divino)',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Desgarrador Divino', 'Guantelete de Sterak'],
    situational: ['Hoja del Rey Arruinado', 'Ángel Guardián'],
    howToPlayEarly: 'Pega un básico con 2 (daño mágico) cada pocos segundos para frenar su pasiva y esquiva su 1 con tu 3.',
    howToPlayMid: 'Con Desgarrador Divino + Trinidad lo superas en split push por mucho en el juego medio y tardío.',
    emeraldMistake: 'Comerte su silencio (1) y todo su giro (3) teniendo tu Contraataque (3) sin usar.',
    allInCombo: '3 bloquea su 1 → Stun → Básico + 2 → 4 + Básicos sostenidos',
  },
  malphite: {
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Parejo · Nv. 5+ Compra Botas de Mercurio / Fin del Ingenio para anular su reducción de velocidad',
    dodgeWithMoveOr3: [
      'Golpe en el Suelo (3): reduce tu velocidad de ataque; haz trades cortos con 1 + 2 (daño mágico) en lugar de quedarte pegando lento.',
      'Fuerza Imparable (4): prepárate para saltar con 1 a un súbdito si amenaza bajo torre.',
    ],
    blockWithMist2: [
      'Tu Habilidad 2 y el 3.º golpe pasivo de tu Ulti (4) hacen DAÑO MÁGICO que atraviesa su Armadura gigante.',
    ],
    mist2Rule: 'Pega con trades cortos de Brillo + 2 + 3er golpe de tu 4 (daño mágico) y no compitas en básicos cuando tengas el debuff de su 3.',
    keystone: 'Cadencia Letal',
    resolve: ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'],
    secondary: 'Fuerzas Renovadas',
    firstBack: 'Brillo + Botas de Mercurio (1200g)',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas',
    core: ['Desgarrador Divino', 'Fin del Ingenio', 'Fuerza de la Trinidad'],
    situational: ['Guantelete de Sterak', 'Ángel Guardián'],
    howToPlayEarly: 'Rómpele el escudo pasivo con 1 básico o 2 antes de comprometer un trade.',
    howToPlayMid: 'Desgarrador Divino + Fin del Ingenio te dan curación, daño porcentual y RM contra su poke.',
    emeraldMistake: 'Pelear trades largos con velocidad de ataque reducida sin haber comprado Resistencia Mágica o Desgarrador.',
    allInCombo: 'Carga 2 golpes en súbditos → 1 + 2 + 3er golpe de 4 (mágico) → sal o aturde con 3',
  },
  kennen: {
    difficulty: 'Extrema',
    levelAdvantage: 'Nv. 1-4 Kennen poke · Nv. 5+ Jax gana all-in con Sobre la Marcha / Botas de Mercurio + 1 + 3',
    dodgeWithMoveOr3: [
      'Shuriken (1): escóndete detrás de súbditos.',
      'Impulso Relámpago (3): pre-carga tu Contraataque (3) ANTES de saltar con 1 para aturdirlo en el aire antes de que huya.',
    ],
    blockWithMist2: [
      'Contraataque (3) bloquea todos sus básicos potenciados (la marca eléctrica de su pasiva) mientras cierras distancia.',
    ],
    mist2Rule: 'Prende tu 3 medio segundo antes de saltar con 1 + 2 para aturdir a Kennen en el impacto.',
    keystone: 'Sobre la Marcha',
    resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
    secondary: 'Leyenda: Celeridad',
    summoners: 'Destello + Ignición',
    firstBack: 'Botas de Mercurio (1200g) + Brillo',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas',
    core: ['Fuerza de la Trinidad', 'Fin del Ingenio', 'Guantelete de Sterak'],
    situational: ['Ángel Guardián', 'Fuerza de la Naturaleza'],
    howToPlayEarly: 'Usa los arbustos y Sobre la Marcha para no perder vida. A nivel 3, entra desde el arbusto con 3 + 1.',
    howToPlayMid: 'Activa Maestro de Armas (4) apenas Kennen prenda su Tempestad (4) para ganar mucha RM y aguantar el stun.',
    emeraldMistake: 'Saltar con la 1 cuando ya tienes 2 marcas eléctricas encima y sin tu 3 activado.',
    allInCombo: 'Pre-carga 3 → Salto 1 + 2 → Stun inmediato → 4 (RM extra) + Básicos',
  },
  teemo: {
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Cuidado ceguera · Nv. 5+ Jax lo borra si espera la ceguera con 3',
    dodgeWithMoveOr3: [
      'Dardo Cegador (1): cuando Teemo te dispare la ceguera, activa tu 3 (Contraataque) para durar esos 1.5s sin recibir básicos ni daño, atúrdelo justo al terminar la ceguera y mátalo.',
    ],
    blockWithMist2: [
      'Contraataque (3) niega todos los básicos venenosos de Teemo durante toda la duración de la ceguera.',
    ],
    mist2Rule: '¡Sincroniza tu Contraataque (3) con su Dardo Cegador (1)! Mientras estás cegado giras el farol bloqueando sus tiros, y al acabar la ceguera lo aturdes y pegas todo.',
    keystone: 'Sobre la Marcha',
    resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia'],
    secondary: 'Último Esfuerzo',
    summoners: 'Destello + Ignición',
    firstBack: 'Botas de Mercurio (1200g) + Brillo',
    bootsAndEnchant: 'Botas de Mercurio → Trituradoras Encadenadas',
    core: ['Fuerza de la Trinidad', 'Fin del Ingenio', 'Guantelete de Sterak'],
    situational: ['Fuerza de la Naturaleza', 'Ángel Guardián'],
    howToPlayEarly: 'Aguanta niveles 1-2 desde el arbusto. Con nivel 3, salta con 1, activa 3 cuando te tire el dardo y castígalo tras el stun.',
    howToPlayMid: 'Lleva Lente Reveladora y Fin del Ingenio para borrarlo en 2 segundos.',
    emeraldMistake: 'Gastar tu stun de 3 antes de que te tire la ceguera (1) y quedarte pegando al aire.',
    allInCombo: 'Salto 1 → activa 3 cuando tire Dardo (1) → espera que pase ceguera y aturde → 2 + 4 + Básicos',
  },
  vayne: {
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Vayne poke · Nv. 5+ Jax gana all-in con doble salto/arbusto y Contraataque (3)',
    dodgeWithMoveOr3: [
      'Condena (3): nunca pelees pegado a los muros laterales de Top.',
      'Truco: acércate desde el arbusto sin gastar tu 1 primero, así cuando Vayne use Condena (3) o Voltereta (1), saltas encima con tu Salto (1) + Contraataque (3).',
    ],
    blockWithMist2: [
      'Contraataque (3) bloquea 100% de sus básicos y los anillos de daño verdadero de su 2 durante 2 segundos.',
    ],
    mist2Rule: 'Guarda tu Salto (1) para seguir su Condena (3) o Voltereta (1) y activa Contraataque (3) mientras golpeas.',
    keystone: 'Sobre la Marcha',
    resolve: ['Fuente de Vida', 'Fuerzas Renovadas', 'Crecimiento Excesivo'],
    secondary: 'Último Esfuerzo',
    firstBack: 'Punteras de Acero Revestidas (1200g) + Brillo',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Hoja del Rey Arruinado', 'Presagio de Randuin'],
    situational: ['Guantelete de Sterak', 'Ángel Guardián'],
    howToPlayEarly: 'Cede las oleadas 1-2 sin regalar 40% de vida. A nivel 3, entra con 1 + 3 + 2 solo si está lejos de su torre.',
    howToPlayMid: 'Con Trinidad + Rey Arruinado + Contraataque (3), Vayne no puede pelear contra ti.',
    emeraldMistake: 'Gastar tu Salto (1) de frente cuando Vayne tiene Condena (3) junto a un muro.',
    allInCombo: 'Entra desde arbusto con 3 → fuerza su 1/3 → Salto 1 + 2 + 4 → Stun y remate',
  },
  sett: {
    difficulty: 'Media',
    levelAdvantage: 'Nv. 1-4 Trade corto con 3 · Nv. 5+ Jax gana si salta detrás de su Trastazo (2)',
    dodgeWithMoveOr3: [
      'Trastazo (2): guarda tu Salto (1) sobre un súbdito aliado o sobre él mismo (cuando puedas posicionarte detrás) para esquivar el cono de daño verdadero.',
    ],
    blockWithMist2: [
      'Contraataque (3) bloquea sus dos puñetazos rápidos y el daño extra de su Habilidad 1.',
    ],
    mist2Rule: 'Activa 3 cuando active sus Nudillos (1) y guarda tu Salto (1) para salir de su Trastazo (2).',
    firstBack: 'Brillo + Punteras de Acero Revestidas (1200g)',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Desgarrador Divino', 'Guantelete de Sterak'],
    situational: ['Hoja del Rey Arruinado', 'Ángel Guardián'],
    howToPlayEarly: 'Trades cortos: entra con 3 + 2 y sal antes de que llene su barra blanca de Trastazo (2).',
    howToPlayMid: 'Con Trinidad + Desgarrador Divino superas su duelo largo si esquivas el centro de su 2.',
    emeraldMistake: 'Comerte el centro blanco de su 2 en lugar de usar tu Salto (1) para esquivarlo.',
    allInCombo: '3 (bloquea sus golpes 1) → Stun → 2 + 4 → guarda Salto (1) para esquivar su 2',
  },
  renekton: {
    difficulty: 'Alta',
    levelAdvantage: 'Nv. 1-4 Renekton burst · Nv. 5+ Jax escala y gana',
    dodgeWithMoveOr3: [
      'Depredador Implacable (2 - Stun): el golpe aturdidor de Renekton ES UN ATAQUE BÁSICO. ¡Tu Contraataque (3) lo bloquea por completo!',
    ],
    blockWithMist2: [
      'Cuando veas su arma brillar verde/rojo para aturdirte con su 2, prende Contraataque (3): bloquearás los 3 golpes y su stun.',
    ],
    mist2Rule: 'Aprende a leer su animación de Habilidad 2: tu Contraataque (3) anula por completo su aturdimiento.',
    firstBack: 'Brillo + Punteras de Acero Revestidas (1200g)',
    bootsAndEnchant: 'Punteras de Acero Revestidas → Blindadas de Avance',
    core: ['Fuerza de la Trinidad', 'Desgarrador Divino', 'Guantelete de Sterak'],
    situational: ['Cota de Espinas', 'Ángel Guardián'],
    howToPlayEarly: 'Respeta cuando tenga más de 50 de furia (barra roja). En cuanto gaste sus habilidades en la oleada, castígalo.',
    howToPlayMid: 'Desde nivel 9 y 2 objetos, Jax destroza a Renekton en cualquier pelea 1v1.',
    emeraldMistake: 'Gastar tu 3 antes de tiempo dejando que te aturda con su 2 cargada de furia.',
    allInCombo: 'Lee su entrada con 3 (bloquea su 2) → Stun → 2 + 4 + Básicos persiguiendo con 1',
  },
};

function buildAdaptedDariusMatchup(base: MidMatchup): MidMatchup {
  const override = DARIUS_OVERRIDES[base.id];
  const isRanged = base.waveStyle === 'ranged';
  const isAD =
    base.items.firstBack.includes('Punteras') ||
    base.archetype === 'Asesinos' ||
    base.archetype === 'Luchadores / Tiradores';

  const defaultKeystone = isRanged ? 'Fase Veloz' : 'Conquistador';
  const defaultResolve = isRanged
    ? ['Capa del Nimbo', 'Celeridad', 'Camino de Agua']
    : ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'];
  const defaultSecondary = isRanged
    ? 'Fuerzas Renovadas'
    : isAD
      ? 'Revestimiento de Huesos'
      : 'Perseverancia';
  const defaultBoots = isAD
    ? 'Punteras de Acero Revestidas (1200g)'
    : 'Botas de Mercurio (1200g)';
  const defaultBootsNv3 = isAD
    ? 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)'
    : 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)';

  if (override) {
    return {
      ...base,
      isCoreMid: CORE_TOP_RIVAL_IDS.has(base.id),
      difficulty: override.difficulty,
      levelAdvantage: override.levelAdvantage,
      skillOrderEarly:
        override.skillOrderEarly ??
        'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 2 · Nv. 3: Habilidad 3',
      skillMaxOrder:
        override.skillMaxOrder ?? 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
      skillOrderReason:
        override.skillOrderReason ??
        'Maxear la 1 te da curación, empuje y daño principal en el filo; la 3 reduce enfriamiento del gancho y suma penetración pasiva.',
      dodgeWithMoveOr3: override.dodgeWithMoveOr3,
      blockWithMist2: override.blockWithMist2,
      mist2Rule: override.mist2Rule,
      runes: {
        keystone: override.keystone ?? defaultKeystone,
        resolve: override.resolve ?? defaultResolve,
        secondary: override.secondary ?? defaultSecondary,
        summoners: override.summoners ?? 'Destello + Fantasmal',
      },
      items: {
        firstBack: override.firstBack ?? `${defaultBoots} + Bacteriófago`,
        bootsAndEnchant: override.bootsAndEnchant ?? defaultBootsNv3,
        core: override.core ?? [
          'Fuerza de la Trinidad',
          'Guantelete de Sterak',
          'Coraza del Muerto',
        ],
        situational: override.situational ?? [
          'Cuchilla Oscura',
          'Rostro Espiritual',
        ],
      },
      howToPlayEarly: override.howToPlayEarly,
      howToPlayMid: override.howToPlayMid,
      emeraldMistake: override.emeraldMistake,
      allInCombo: override.allInCombo,
    };
  }

  return {
    ...base,
    isCoreMid: CORE_TOP_RIVAL_IDS.has(base.id),
    skillOrderEarly: isRanged
      ? 'Nv. 1: Habilidad 1 · Nv. 2: Habilidad 2 · Nv. 3: Habilidad 3'
      : 'Nv. 1: Habilidad 1 (o 2) · Nv. 2: Habilidad 2 · Nv. 3: Habilidad 3',
    skillMaxOrder: 'Maxear 1 → 3 → 2 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Maxear Diezmar (1) aumenta daño y baja el cooldown de tu curación; la 3 te da penetración de armadura pasiva y ganchos más frecuentes.',
    dodgeWithMoveOr3: [
      isRanged
        ? 'Usa los arbustos y Fantasmal para evitar poke gratis antes de tener Gancho (3) en nivel 3.'
        : 'Guarda tu Gancho (3) para cortar desplazamientos rivales o garantizar el filo exterior de tu 1.',
      ...base.dodgeWithMoveOr3.slice(0, 1).map((t) => t.replace(/tu 3/g, 'tu Fantasmal / movimiento lateral')),
    ],
    blockWithMist2: [
      'Asegura golpear con el filo exterior de Diezmar (1): aplica 1 marca de Hemorragia y te cura un porcentaje de vida faltante.',
      'Combina Gancho (3) → Básico + 2 (90% ralentización) y da un paso atrás para que el filo de tu 1 nunca falle.',
    ],
    mist2Rule: isRanged
      ? 'No gastes tu Gancho (3) hasta forzar primero la habilidad de escape del rival o entrar con Fantasmal.'
      : 'Espera llegar a 5 marcas de Hemorragia (Poderío Noxiano) antes de soltar tu Guillotina Noxiana (4) para máximo daño verdadero y reinicio.',
    runes: {
      keystone: defaultKeystone,
      resolve: defaultResolve,
      secondary: defaultSecondary,
      summoners: 'Destello + Fantasmal',
    },
    items: {
      firstBack: `${defaultBoots} + Bacteriófago`,
      bootsAndEnchant: defaultBootsNv3,
      core: ['Fuerza de la Trinidad', 'Guantelete de Sterak', 'Coraza del Muerto'],
      situational: isAD
        ? ['Cota de Espinas', 'Presagio de Randuin']
        : ['Fuerza de la Naturaleza', 'Rostro Espiritual'],
    },
    howToPlayEarly: isRanged
      ? `Juega en los arbustos de Top sin regalar vida en oleadas 1-2. En nivel 3, si ${base.champion} camina al alcance de tu Gancho (3), jala con 3 → básico + 2 + Filo 1 + Fantasmal.`
      : `Darius castiga fuerte en nivel 1-3 contra ${base.champion}. Controla la zona delantera de la oleada y busca intercambios largos hasta acumular 5 marcas.`,
    howToPlayMid:
      `Al nivel 5 con Botas completas y Fantasmal, congela la oleada cerca de tu torre para forzar a ${base.champion} a caminar largo y ejecutarlo con 5 marcas + Guillotina (4).`,
    emeraldMistake: isRanged
      ? `Correr en línea recta hacia ${base.champion} sin Fantasmal comiendo todo su poke antes de llegar a rango.`
      : `Lanzar Diezmar (1) cuando ${base.champion} todavía puede pegarse al mango interior, o usar tu 4 con solo 1-2 marcas.`,
    allInCombo: 'Fantasmal → 3 (Gancho) → Básico + 2 → Paso atrás + Filo 1 → Básicos hasta 5 marcas → 4',
  };
}

function buildAdaptedJaxMatchup(base: MidMatchup): MidMatchup {
  const override = JAX_OVERRIDES[base.id];
  const isRanged = base.waveStyle === 'ranged';
  const isAD =
    base.items.firstBack.includes('Punteras') ||
    base.archetype === 'Asesinos' ||
    base.archetype === 'Luchadores / Tiradores';

  const defaultKeystone = isRanged ? 'Sobre la Marcha' : 'Cadencia Letal';
  const defaultResolve = isRanged
    ? ['Fuente de Vida', 'Fuerzas Renovadas', 'Perseverancia']
    : ['Brutal', 'Último Esfuerzo', 'Leyenda: Celeridad'];
  const defaultSecondary = isRanged
    ? 'Último Esfuerzo'
    : isAD
      ? 'Revestimiento de Huesos'
      : 'Fuerzas Renovadas';
  const defaultBoots = isAD
    ? 'Punteras de Acero Revestidas (1200g)'
    : 'Botas de Mercurio (1200g)';
  const defaultBootsNv3 = isAD
    ? 'Punteras de Acero Revestidas → Blindadas de Avance (Nv. 3 al min 10)'
    : 'Botas de Mercurio → Trituradoras Encadenadas (Nv. 3 al min 10)';

  if (override) {
    return {
      ...base,
      isCoreMid: CORE_TOP_RIVAL_IDS.has(base.id),
      difficulty: override.difficulty,
      levelAdvantage: override.levelAdvantage,
      skillOrderEarly:
        override.skillOrderEarly ??
        (isRanged
          ? 'Nv. 1: Habilidad 1 (o 3) · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2'
          : 'Nv. 1: Habilidad 3 · Nv. 2: Habilidad 1 · Nv. 3: Habilidad 2'),
      skillMaxOrder:
        override.skillMaxOrder ?? 'Maxear 2 → 1 → 3 (4 Ulti en Nv. 5, 9, 13)',
      skillOrderReason:
        override.skillOrderReason ??
        'Maxear Potenciación (2) maximiza tu daño mágico híbrido con Brillo cada 3 segundos; la 1 te da movilidad constante.',
      dodgeWithMoveOr3: override.dodgeWithMoveOr3,
      blockWithMist2: override.blockWithMist2,
      mist2Rule: override.mist2Rule,
      runes: {
        keystone: override.keystone ?? defaultKeystone,
        resolve: override.resolve ?? defaultResolve,
        secondary: override.secondary ?? defaultSecondary,
        summoners: override.summoners ?? 'Destello + Ignición',
      },
      items: {
        firstBack: override.firstBack ?? `Brillo (Sheen) + ${defaultBoots}`,
        bootsAndEnchant: override.bootsAndEnchant ?? defaultBootsNv3,
        core: override.core ?? [
          'Fuerza de la Trinidad',
          'Desgarrador Divino',
          'Guantelete de Sterak',
        ],
        situational: override.situational ?? [
          'Fin del Ingenio',
          'Ángel Guardián',
        ],
      },
      howToPlayEarly: override.howToPlayEarly,
      howToPlayMid: override.howToPlayMid,
      emeraldMistake: override.emeraldMistake,
      allInCombo: override.allInCombo,
    };
  }

  return {
    ...base,
    isCoreMid: CORE_TOP_RIVAL_IDS.has(base.id),
    skillOrderEarly: isRanged
      ? 'Nv. 1: Habilidad 1 (o 3) · Nv. 2: Habilidad 3 · Nv. 3: Habilidad 2'
      : 'Nv. 1: Habilidad 3 · Nv. 2: Habilidad 1 · Nv. 3: Habilidad 2',
    skillMaxOrder: 'Maxear 2 → 1 → 3 (4 Ulti en Nv. 5, 9, 13)',
    skillOrderReason:
      'Potenciación (2) es tu principal herramienta de trade corto con Brillo y daño mágico híbrido; Salto (1) reduce su enfriamiento para entrar y salir.',
    dodgeWithMoveOr3: [
      'Usa Salto Golpe (1) sobre un súbdito aliado o centinela para salir de las habilidades fuertes del rival.',
      'Activa Contraataque (3) 0.5s antes de saltar sobre objetivos móviles para garantizar el aturdimiento al caer.',
    ],
    blockWithMist2: [
      'Contraataque (3) esquiva el 100% de los ataques básicos enemigos durante 2 segundos y aumenta el daño del stun por cada golpe esquivado.',
      'Maestro de Armas (4) otorga gran Armadura y Resistencia Mágica adicional al golpear campeones.',
    ],
    mist2Rule: isRanged
      ? 'Pre-carga Contraataque (3) medio segundo antes de saltar con 1 + 2 para aturdir al instante y evitar que responda.'
      : 'No gastes Salto (1) y Contraataque (3) a la vez sin ruta de escape; guarda tu 1 para salir tras el stun o seguir su dash.',
    runes: {
      keystone: defaultKeystone,
      resolve: defaultResolve,
      secondary: defaultSecondary,
      summoners: 'Destello + Ignición',
    },
    items: {
      firstBack: `Brillo (Sheen) + ${defaultBoots}`,
      bootsAndEnchant: defaultBootsNv3,
      core: isAD
        ? ['Fuerza de la Trinidad', 'Desgarrador Divino', 'Guantelete de Sterak']
        : ['Fuerza de la Trinidad', 'Fin del Ingenio', 'Guantelete de Sterak'],
      situational: ['Hoja del Rey Arruinado', 'Ángel Guardián'],
    },
    howToPlayEarly: isRanged
      ? `Aguanta en los arbustos las oleadas 1-2 con Sobre la Marcha / Fuerzas Renovadas. Al nivel 3, entra con Contraataque (3) + Salto (1) + 2 y retrocede al arbusto.`
      : `Carga tu Pasiva en súbditos desde nivel 1 y presiona con Contraataque (3) cuando ${base.champion} quiera farmear. Al nivel 5 prepara 2 golpes en súbditos para pegar el 3er golpe mágico de tu 4 al saltar.`,
    howToPlayMid:
      `Con Fuerza de la Trinidad + Botas completas, Jax domina las líneas laterales (split push) frente a ${base.champion}: haz trades cortos con 1 + 2 o pelea prolongada activando Maestro de Armas (4).`,
    emeraldMistake: `Gastar Salto (1) de frente y fallar el stun de tu 3, quedando atrapado sin movilidad frente a ${base.champion}.`,
    allInCombo: 'Carga 2 golpes en súbdito → Pre-carga 3 → Salto 1 + Básico + 2 + 4 → Stun → Básicos',
  };
}

export function getMatchupsForChampion(playerId: PlayerChampionId): MidMatchup[] {
  if (playerId === 'gwen_mid') {
    return MID_MATCHUPS;
  }

  const fullPool: MidMatchup[] = [...MID_MATCHUPS, GWEN_AS_RIVAL];

  if (playerId === 'darius_top') {
    return fullPool
      .filter((m) => m.id !== 'darius')
      .map(buildAdaptedDariusMatchup)
      .sort((a, b) => Number(Boolean(b.isCoreMid)) - Number(Boolean(a.isCoreMid)));
  }

  return fullPool
    .filter((m) => m.id !== 'jax')
    .map(buildAdaptedJaxMatchup)
    .sort((a, b) => Number(Boolean(b.isCoreMid)) - Number(Boolean(a.isCoreMid)));
}

export function getPlayerTacticalGuide(
  playerId: PlayerChampionId,
  matchup: MidMatchup
): RivalTacticalGuide {
  const baseGuide =
    matchup.id === 'gwen' ? GWEN_VISUAL_GUIDE : getRivalTacticalGuide(matchup);

  if (playerId === 'gwen_mid') {
    return baseGuide;
  }

  if (playerId === 'darius_top') {
    const ov = DARIUS_OVERRIDES[matchup.id];
    const isRanged = matchup.waveStyle === 'ranged';
    return {
      movement: {
        wavePosition:
          ov?.wavePosition ??
          (isRanged
            ? 'Usa los 3 arbustos de Baron Lane para acercarte sin recibir básicos gratis y congela cerca de tu torre.'
            : 'Controla el espacio entre los súbditos cuerpo a cuerpo y tu torre para obligarlo a caminar lejos si quiere farmear.'),
        footwork:
          ov?.footwork ??
          'Camina al ritmo del giro de tu Habilidad 1 (Diezmar): da un paso atrás si intenta meterse en tu mango, o adelante si huye.',
        mistFootwork:
          ov?.mistFootwork ??
          'Guarda tu Gancho (3) para reacomodar el filo exterior o cortar su intento de escape cuando ya tengas 3+ marcas.',
      },
      skills: {
        1: {
          visual: baseGuide.skills[1].visual,
          dodge:
            ov?.skillDodges?.[1] ??
            baseGuide.skills[1].dodge
              .replace(/tu Habilidad 3|tu 3/g, 'Fantasmal o paso lateral')
              .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'tu distancia de filo exterior (1)'),
        },
        2: {
          visual: baseGuide.skills[2].visual,
          dodge:
            ov?.skillDodges?.[2] ??
            baseGuide.skills[2].dodge
              .replace(/tu Habilidad 3|tu 3/g, 'Fantasmal o paso lateral')
              .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'tu Gancho (3) para castigar'),
        },
        3: {
          visual: baseGuide.skills[3].visual,
          dodge:
            ov?.skillDodges?.[3] ??
            baseGuide.skills[3].dodge
              .replace(/tu Habilidad 3|tu 3/g, 'Fantasmal o paso lateral')
              .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'tu Gancho (3)'),
        },
        4: {
          visual: baseGuide.skills[4].visual,
          dodge:
            ov?.skillDodges?.[4] ??
            baseGuide.skills[4].dodge
              .replace(/tu Habilidad 3|tu 3/g, 'Destello / Fantasmal lateral')
              .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'Guantelete de Sterak o curación de filo (1)'),
        },
      },
    };
  }

  // jax_top
  const ov = JAX_OVERRIDES[matchup.id];
  const isRanged = matchup.waveStyle === 'ranged';
  return {
    movement: {
      wavePosition:
        ov?.wavePosition ??
        (isRanged
          ? 'Mantente dentro de los arbustos de Top y deja siempre un súbdito aliado atrás para saltar con tu 1 tras un trade corto.'
          : 'Párate junto a los súbditos cuerpo a cuerpo cargando tu Pasiva y amenaza con Contraataque (3) cada último golpe.'),
      footwork:
        ov?.footwork ??
        'Muévete alrededor del rival mientras pegas básicos rápidos; nunca te quedes quieto cuando tu Contraataque (3) esté en enfriamiento.',
      mistFootwork:
        ov?.mistFootwork ??
        'Activa Contraataque (3) para bloquear ataques básicos y guarda Salto (1) para esquivar habilidades clave o salir.',
    },
    skills: {
      1: {
        visual: baseGuide.skills[1].visual,
        dodge:
          ov?.skillDodges?.[1] ??
          baseGuide.skills[1].dodge
            .replace(/tu Habilidad 3|tu 3/g, 'tu Salto (1) lateral')
            .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'Contraataque (3) si es básico o Salto (1)'),
      },
      2: {
        visual: baseGuide.skills[2].visual,
        dodge:
          ov?.skillDodges?.[2] ??
          baseGuide.skills[2].dodge
            .replace(/tu Habilidad 3|tu 3/g, 'tu Salto (1)')
            .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'Contraataque (3)'),
      },
      3: {
        visual: baseGuide.skills[3].visual,
        dodge:
          ov?.skillDodges?.[3] ??
          baseGuide.skills[3].dodge
            .replace(/tu Habilidad 3|tu 3/g, 'tu Salto (1)')
            .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'Contraataque (3)'),
      },
      4: {
        visual: baseGuide.skills[4].visual,
        dodge:
          ov?.skillDodges?.[4] ??
          baseGuide.skills[4].dodge
            .replace(/tu Habilidad 3|tu 3/g, 'tu Salto (1) a un súbdito')
            .replace(/tu Habilidad 2|tu 2|tu Niebla \(2\)/g, 'Maestro de Armas (4) por Armadura/RM extra'),
      },
    },
  };
}
