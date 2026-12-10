import {
  ChecklistItem,
  PRE_GAME_CHECKLIST,
  WAVE_PLAN_MELEE,
  WAVE_PLAN_RANGED,
  WaveStep,
} from './gwenMidData';

export type PlayerChampionId = 'gwen_mid' | 'darius_top' | 'jax_top';

export interface TopSimulatorScenario {
  id: string;
  label: string;
  title: string;
  rivalName: string;
  playerX: number;
  rivalX: number;
  stacks?: number;
  activeEffect?: boolean;
  summary: string;
  tacticalNote: string;
  metricValue: string;
}

export interface PlayerChampionConfig {
  id: PlayerChampionId;
  shortName: string;
  laneLabel: string;
  displayName: string;
  pickerFilterLabel: string;
  simulatorTabLabel: string;
  simulatorNavLabel: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  heroFallbackLabel: string;
  checklist: ChecklistItem[];
  waveMeleeLabel: string;
  waveRangedLabel: string;
  wavePlanMelee: WaveStep[];
  wavePlanRanged: WaveStep[];
  loggerTitle: string;
  loggerSubtitle: string;
  loggerNotePlaceholder: string;
  loggerOtherRivalLabel: string;
}

export const DARIUS_CHECKLIST: ChecklistItem[] = [
  {
    id: 'darius_keystone',
    text: '1. Elige Conquistador vs Fase Veloz según la movilidad del rival',
    why: 'Darius necesita alcanzar y mantener contacto para llegar a las 5 marcas de Hemorragia; la runa clave define si puedes alcanzar al rival tras tu gancho (3).',
    ifPoke:
      'Contra Rango o mucho kiting (Vayne, Teemo, Kennen, Gnar, Jayce): lleva Fase Veloz (o Sobre la Marcha) + Capa del Nimbo para pegarte tras activar Fantasmal.',
    ifMelee:
      'Contra Luchadores y Tanques (Garen, Sett, Aatrox, Jax, Gwen, Ornn): Conquistador + Brutal/Triunfo + Leyenda: Celeridad + Último Esfuerzo para ganar todo duelo largo.',
  },
  {
    id: 'darius_summoners',
    text: '2. Ajusta Hechizos: Fantasmal + Destello vs Ignición',
    why: 'Darius es un coloso sin saltos: en Baron Lane el Fantasmal te permite perseguir por toda la línea larga y encadenar resets de tu Ulti (4).',
    ifPoke:
      'Contra Rango o campeones veloces: Fantasmal + Destello es obligatorio para cerrar distancia sin gastar tu gancho (3) al vacío.',
    ifMelee:
      'Contra duelos cerrados de nivel 1-3 (Fiora, Olaf, Warwick, Sett): puedes llevar Fantasmal + Destello o Destello + Ignición para asegurar la primera sangre.',
  },
  {
    id: 'darius_boots',
    text: '3. Prioriza Botas Nv. 2 + Bacteriófago en el primer back',
    why: 'En Wild Rift 7.3g la velocidad de movimiento de Botas + Bacteriófago te permite reposicionar el filo exterior de tu Habilidad 1 con facilidad.',
    ifPoke:
      'Contra poke AP o mucho control (Kennen, Teemo, Mordekaiser, Gwen): Botas de Mercurio (1200g → Trituradoras Encadenadas al min 10) + Brillo/Bacteriófago.',
    ifMelee:
      'Contra daño físico de autoataques (Jax, Fiora, Irelia, Tryndamere, Vayne): Punteras de Acero Revestidas (1200g → Blindadas de Avance) y luego Fuerza de la Trinidad.',
  },
  {
    id: 'darius_wave1',
    text: '4. Controla el arbusto nivel 1 y el rebote hacia tu torre',
    why: 'La línea de Top es larga: si el rival se adelanta mucho, un Darius con 5 marcas y Fantasmal lo persigue hasta la torre enemiga.',
    ifPoke:
      'Contra Rango: no regales 40% de vida al nivel 1. Usa los 3 arbustos de Top para acercarte sin recibir básicos gratis y espera tu nivel 3.',
    ifMelee:
      'Contra Melee: sube Habilidad 1 (o 2 si pelea en tu cara nivel 1), métete al arbusto cercano y zonea al rival de la experiencia inicial.',
  },
  {
    id: 'darius_edge',
    text: '5. Asegura siempre el filo exterior de Diezmar (1) con tu 2 o 3',
    why: 'Si golpeas con el mango interior pierdes la curación y NO aplicas marca de Hemorragia; garantizar el filo exterior cambia cualquier 1v1 o 1v2.',
    ifPoke:
      'Contra Rango con dash (Vayne, Gnar, Jayce): camina hasta forzar su salto y recién ahí usa Gancho (3) → básico + 2 + 1 caminando atrás.',
    ifMelee:
      'Contra Melee con dash hacia adentro (Jax, Gwen, Irelia, Aatrox): usa Gancho (3) → básico + 2 (ralentiza 90%) y camina un paso atrás mientras lanzas la 1.',
  },
];

export const JAX_CHECKLIST: ChecklistItem[] = [
  {
    id: 'jax_keystone',
    text: '1. Elige Cadencia Letal vs Conquistador / Sobre la Marcha',
    why: 'Jax escala con velocidad de ataque y efectos de impacto; Cadencia Letal domina los duelos prolongados mientras Sobre la Marcha sostiene líneas de poke.',
    ifPoke:
      'Contra Poke duro (Kennen, Teemo, Vayne, Jayce, Gnar): lleva Sobre la Marcha (o Cadencia Letal con Fuerzas Renovadas) para llegar sano al nivel 5.',
    ifMelee:
      'Contra Luchadores y Tanques (Darius, Gwen, Aatrox, Sett, Camille, Fiora): Cadencia Letal + Triunfo/Brutal + Leyenda: Celeridad + Último Esfuerzo.',
  },
  {
    id: 'jax_resolve',
    text: '2. Ajusta tu rama secundaria de Valor (Revestimiento vs Perseverancia)',
    why: 'Tu ventana vulnerable ocurre cuando Contraataque (3) está en enfriamiento; la runa defensiva correcta cubre esos segundos.',
    ifPoke:
      'Contra Poke mágico o CC pesado (Kennen, Teemo, Mordekaiser, Malphite): Fuerzas Renovadas + Perseverancia para resistir desgaste y ralentizaciones.',
    ifMelee:
      'Contra burst AD o combos rápidos (Renekton, Riven, Pantheon, Fiora): Revestimiento de Huesos para ganar el primer intercambio tras saltar con tu 1.',
  },
  {
    id: 'jax_boots',
    text: '3. Primer back: Brillo (Sheen) + Botas defensivas (1200g)',
    why: 'En Wild Rift 7.3g, Brillo multiplica cada Habilidad 2 (Potenciación) y te permite ganar trades cortos con 1 + 2 antes de cerrar Fuerza de la Trinidad.',
    ifPoke:
      'Contra AP o CC (Gwen, Kennen, Teemo, Rumble): Botas de Mercurio (1200g → Trituradoras Encadenadas al min 10) + Brillo rumbo a Trinidad / Fin del Ingenio.',
    ifMelee:
      'Contra AD y duelistas (Fiora, Darius, Irelia, Tryndamere): Punteras de Acero Revestidas (1200g → Blindadas de Avance) + Brillo → Trinidad + Desgarrador / Sterak.',
  },
  {
    id: 'jax_wave1',
    text: '4. Domina nivel 1 cargando Pasiva + Contraataque (3) en los súbditos',
    why: 'Al nivel 1, Contraataque (3) bloquea todos los básicos del rival y los súbditos enemigos potencian tu aturdimiento si te pegan.',
    ifPoke:
      'Contra Rango: empieza con Salto (1) o Contraataque (3) en el arbusto, cede las primeras oleadas si pierdes mucha vida y busca trade corto al nivel 2-3.',
    ifMelee:
      'Contra Melee: carga tu pasiva en súbditos, camina con Contraataque (3) cuando quiera last-hitear, aturde y sal antes de que responda.',
  },
  {
    id: 'jax_e_timing',
    text: '5. Nunca gastes Salto (1) y Contraataque (3) a la vez sin salida',
    why: 'Si saltas con 1 y fallas el aturdimiento de tu 3, quedas sin escape en la línea larga de Top frente al rival y su jungla.',
    ifPoke:
      'Contra Rango: camina desde el arbusto o usa 1 → básico + 2 + 3 para evitar que te respondan con básicos mientras te alejas.',
    ifMelee:
      'Contra Melee (Darius, Gwen, Garen, Sett): guarda el Salto (1) para salir de su habilidad fuerte (ej. filo de Darius o 1 cargada de Gwen) o saltar hacia un súbdito aliado.',
  },
];

export const DARIUS_WAVE_MELEE: WaveStep[] = [
  {
    wave: 1,
    timestamp: '0:20',
    minions: 'Oleada 1 (vs Luchador o Tanque en Top)',
    hpGoal: 'Control del arbusto y presión Nv. 1',
    waveState: 'Empuje lento a tu favor',
    action:
      'Espera en el arbusto frontal o zonea los primeros súbditos. Golpea con el filo exterior de tu Habilidad 1 (o inicia con 2 si pelea de frente) para ganar la ventaja de vida desde el inicio.',
    avoid:
      'No empujes golpeando sin parar los súbditos con tu 1 si quieres mantener la oleada en el centro para perseguirlo.',
  },
  {
    wave: 2,
    timestamp: '0:50',
    minions: 'Oleada 2 · Nivel 2 primero',
    hpGoal: '80%+ HP · Nivel 2 antes que el rival',
    waveState: 'Empuje controlado (3 oleadas)',
    action:
      'Sube Nivel 2 al primer súbdito de la oleada 2, toma Habilidad 2 (o 3 si estás muy adelantado) y amenaza el all-in con 5 marcas si se acerca por oro.',
    avoid:
      'No regales el nivel 2 dejando que el rival empuje antes que tú; sin presión pierdes el control de la ola.',
  },
  {
    wave: 3,
    timestamp: '1:25',
    minions: 'Oleada de Cañón + Cangrejo',
    hpGoal: 'Estrellar oleada y asegurar visión/cangrejo',
    waveState: 'Oleada chocando bajo torre rival',
    action:
      'Estrella las oleadas 2 y 3 bajo su torre para tener prioridad en el cangrejo de Top o poner centinela en el arbusto de río contra el gank al 1:25.',
    avoid:
      'No te quedes pegando placas sin visión ni Fantasmal cuando el jungla enemigo termina su ruta hacia Top.',
  },
  {
    wave: 4,
    timestamp: '1:55 - 2:25',
    minions: 'Oleada 4-5 · Rebote y Congelamiento',
    hpGoal: '1200g Botas + Bacteriófago',
    waveState: 'Congelar frente a tu torre → Kill con Fantasmal',
    action:
      'Haz back limpio o deja que la oleada rebote hacia tu torre. Congela afuera de tu torre para que el rival camine lejos de su zona segura y cázalo al Nivel 5 con Fantasmal + 4.',
    avoid:
      'No rompas tu propio congelamiento tirando la 1 sobre toda la oleada sin necesidad.',
  },
];

export const DARIUS_WAVE_RANGED: WaveStep[] = [
  {
    wave: 1,
    timestamp: '0:20',
    minions: 'Oleada 1 (vs Rango / Poke en Top)',
    hpGoal: 'Salir sobre 85% HP',
    waveState: 'Ceder empuje y usar arbustos',
    action:
      'Entra y sal de los 3 arbustos de Top para tomar experiencia sin recibir básicos gratis. Cede los súbditos lejanos y prioriza llegar sano al nivel 3.',
    avoid:
      'No pierdas el 40% de vida por 2 súbditos en nivel 1; si quedas bajo, no podrás hacer all-in al nivel 3-5.',
  },
  {
    wave: 2,
    timestamp: '0:50',
    minions: 'Oleada 2 · Nivel 2 bajo presión',
    hpGoal: '75%+ HP · Oleada acercándose',
    waveState: 'Dejar que la oleada llegue a tu torre',
    action:
      'Sube Habilidad 2 para asegurar últimos golpes bajo torre o espera la oleada 3 cerca de tu zona segura.',
    avoid:
      'No gastes tu Gancho (3) al aire sin tener espacio largo detrás del rival para perseguirlo.',
  },
  {
    wave: 3,
    timestamp: '1:25',
    minions: 'Oleada de Cañón · Nivel 3 completo',
    hpGoal: '70%+ HP · Combo 3 + 2 + 1 listo',
    waveState: 'Congelar fuera de torre y castigar error',
    action:
      'Con Habilidades 1, 2 y 3 listas, si el rango se acerca a golpear tu torre o al cañón, jálalo con tu 3 → básico + 2 + filo de 1 y activa Fantasmal.',
    avoid:
      'No persigas a un rango bajo su propia torre si todavía tiene su dash o Destello.',
  },
  {
    wave: 4,
    timestamp: '1:55 - 2:25',
    minions: 'Oleada 4-5 · Botas Nv. 2 y Nivel 5',
    hpGoal: 'Botas de Mercurio / Punteras (1200g)',
    waveState: 'Back rápido → All-in con Nivel 5 y Fantasmal',
    action:
      'Compra tus botas defensivas completas para ganar velocidad de movimiento. Al volver con tu Ulti (4) + Fantasmal, cualquier error de posición del rango es asesinato seguro.',
    avoid:
      'No pelees sin Fantasmal ni Destello contra tiradores móviles cuando la oleada está frente a su torre.',
  },
];

export const JAX_WAVE_MELEE: WaveStep[] = [
  {
    wave: 1,
    timestamp: '0:20',
    minions: 'Oleada 1 (vs Luchador / Melee en Top)',
    hpGoal: 'Ganar trade Nv. 1 con Contraataque (3)',
    waveState: 'Presión temprana y cargas de Pasiva',
    action:
      'Sube Habilidad 3 (Contraataque) al nivel 1. Pega a los súbditos para cargar tu pasiva de velocidad de ataque y presiona cuando el rival quiera farmear.',
    avoid:
      'No desperdicies Contraataque (3) cuando el rival todavía no está en rango de básicos.',
  },
  {
    wave: 2,
    timestamp: '0:50',
    minions: 'Oleada 2 · Nivel 2 con Salto (1)',
    hpGoal: '80%+ HP · Amenaza de salto + stun',
    waveState: 'Empuje lento hacia su torre',
    action:
      'Sube Habilidad 1 al nivel 2. Puedes caminar con 3 y usar tu 1 para cerrar distancia al final del giro (o guardar la 1 para salir tras el aturdimiento).',
    avoid:
      'No saltes bajo su torre sin saber dónde está el jungla enemigo al minuto 1:15.',
  },
  {
    wave: 3,
    timestamp: '1:25',
    minions: 'Oleada de Cañón + Cangrejo',
    hpGoal: 'Prioridad de río con 3 + 1 listos',
    waveState: 'Estrellar oleada o pelear cangrejo',
    action:
      'Usa tu ventaja de empuje para ayudar a tu jungla en el cangrejo o asegurar el cañón con básicos + 2 (Potenciación) al subir nivel 3.',
    avoid:
      'No gastes Salto (1) y Contraataque (3) al mismo tiempo si no tienes centinela en el río.',
  },
  {
    wave: 4,
    timestamp: '1:55 - 2:25',
    minions: 'Oleada 4-5 · Brillo + Botas + Nivel 5',
    hpGoal: 'Brillo (900g) + Botas (1200g)',
    waveState: 'Trades cortos cada 3.º básico (Pasiva Ulti 4)',
    action:
      'Al nivel 5 cada 3.º golpe pega daño mágico adicional de tu 4. Carga 2 golpes en súbditos, salta con 1 + 2 + 3.º básico y retrocede con Contraataque (3).',
    avoid:
      'No mantengas peleas largas sin haber activado tu 4 (Ulti) si el rival tiene mucho daño sostenido.',
  },
];

export const JAX_WAVE_RANGED: WaveStep[] = [
  {
    wave: 1,
    timestamp: '0:20',
    minions: 'Oleada 1 (vs Rango / Mago en Top)',
    hpGoal: '85%+ HP sin regalar vida',
    waveState: 'Ceder empuje hacia tu torre',
    action:
      'Empieza con Salto (1) o Contraataque (3) según necesites esquivar poke. Quédate en los arbustos de Top tomando experiencia y solo da último golpe seguro.',
    avoid:
      'No saltes al nivel 1 sobre un rango rodeado de sus 4 súbditos; te bajarán media barra al retroceder.',
  },
  {
    wave: 2,
    timestamp: '0:50',
    minions: 'Oleada 2 · Preparar rebote',
    hpGoal: '75%+ HP · Oleada frente a tu torre',
    waveState: 'Farmear limpio cerca de tu torre',
    action:
      'Al nivel 2 con 1 + 3 ya puedes castigar si el rango se acerca demasiado a tu torre: camina desde el arbusto o salta con 1 + 3 para forzar su Destello.',
    avoid:
      'No rompas la posición segura empujando hacia el centro sin tu Contraataque (3) listo.',
  },
  {
    wave: 3,
    timestamp: '1:25',
    minions: 'Oleada de Cañón · Nivel 3 completo',
    hpGoal: '70%+ HP · Burst corto 1 + 2 + 3',
    waveState: 'Trade corto y salida a arbusto',
    action:
      'Usa Contraataque (3) justo al entrar con Salto (1) + Potenciación (2), aturde, pega un básico extra y retrocede inmediato al arbusto para cortar sus básicos.',
    avoid:
      'No persigas tras el aturdimiento cuando tu 3 ya terminó y sus habilidades vuelven a estar listas.',
  },
  {
    wave: 4,
    timestamp: '1:55 - 2:25',
    minions: 'Oleada 4-5 · Brillo + Botas Mercurio/Punteras',
    hpGoal: 'Botas Nv. 2 + Brillo para all-in Nv. 5',
    waveState: 'All-in con Nivel 5 y doble salto',
    action:
      'Con Brillo + Botas completas tienes velocidad y daño explosivo. Inicia caminando desde el arbusto con 3 y guarda tu Salto (1) para seguir el dash o Destello del rival.',
    avoid:
      'No inicies gastando tu Salto (1) si puedes acercarte caminando; así no puede escaparse cuando use su dash.',
  },
];

export const DARIUS_SCENARIOS: TopSimulatorScenario[] = [
  {
    id: 'darius_outer_blade',
    label: '1. Filo Exterior (1)',
    title: 'Sweet Spot de Diezmar (Habilidad 1)',
    rivalName: 'Garen / Sett / Aatrox',
    playerX: 46,
    rivalX: 64,
    stacks: 1,
    activeEffect: true,
    summary:
      'El rival está justo en el anillo exterior del hacha (entre 14 y 22 u de distancia). Recibe daño completo, Darius se cura un % de vida faltante y suma +1 marca de Hemorragia.',
    tacticalNote:
      'Regla de oro de Darius: apenas pulses la 1, camina en la dirección necesaria para mantener al rival dentro del anillo rojo exterior durante el giro.',
    metricValue: '+15% HP curado',
  },
  {
    id: 'darius_hook_combo',
    label: '2. Gancho (3) → Filo (1)',
    title: 'Garantizar Filo tras Aprehender (3)',
    rivalName: 'Gwen / Jax / Fiora / Rango',
    playerX: 52,
    rivalX: 74,
    stacks: 0,
    activeEffect: false,
    summary:
      'El rival intenta mantener distancia o entrar pegado a ti. Usa Aprehender (3) para jalarlo, aplica básico + 2 (90% slow) y da un paso atrás para clavar el filo exterior de la 1.',
    tacticalNote:
      'Contra campeones que saltan dentro de tu hacha (Jax, Gwen, Irelia), guardar el Gancho (3) o ralentizar con la 2 te deja retroceder lo justo para que el filo acierte.',
    metricValue: '3 marcas en 1.5s',
  },
  {
    id: 'darius_five_stacks',
    label: '3. 5 Marcas + Guillotina (4)',
    title: 'Poderío Noxiano (5 Marcas)',
    rivalName: 'Cualquier rival de Top',
    playerX: 56,
    rivalX: 66,
    stacks: 5,
    activeEffect: true,
    summary:
      'Al llegar a 5 marcas de Hemorragia, Darius gana muchísimo AD adicional y cada básico aplica las 5 marcas de golpe. Guillotina Noxiana (4) pega daño verdadero máximo y se reinicia al matar.',
    tacticalNote:
      'No tires la Guillotina (4) con 1 o 2 marcas si el rival todavía tiene vida: espera las 5 marcas para multiplicar el daño verdadero y reiniciar el enfriamiento.',
    metricValue: 'Daño Verdadero Máx.',
  },
  {
    id: 'darius_inner_mistake',
    label: '4. Error: Pegar con Mango',
    title: 'Mango Interior (Sin Curación ni Marca)',
    rivalName: 'Jax / Gwen / Fiora',
    playerX: 56,
    rivalX: 61,
    stacks: 0,
    activeEffect: true,
    summary:
      'El rival caminó o saltó pegado a tu cuerpo dentro del círculo interior del hacha. Solo recibe 35% de daño físico, NO te curas y NO suma carga de Hemorragia.',
    tacticalNote:
      'Error clásico en Top: tirar la 1 a ciegas cuando Jax tiene su 1 o Gwen tiene su 3 listos para meterse dentro de tu mango.',
    metricValue: '0 curación · 0 marcas',
  },
];

export const JAX_SCENARIOS: TopSimulatorScenario[] = [
  {
    id: 'jax_counter_bush',
    label: '1. Giro (3) + Súbditos',
    title: 'Contraataque (3) en Intercambio Temprano',
    rivalName: 'Darius / Tryndamere / Sett',
    playerX: 54,
    rivalX: 64,
    stacks: 3,
    activeEffect: true,
    summary:
      'Jax activa Contraataque (3): esquiva el 100% de los ataques básicos durante 2 segundos y aumenta el daño del aturdimiento por cada ataque esquivado.',
    tacticalNote:
      'Contra campeones basados en básicos (Darius con 2, Tryndamere, Irelia, Vayne), tu 3 anula todo su daño mientras cargas tu Pasiva.',
    metricValue: '100% Básicos Esquivados',
  },
  {
    id: 'jax_leap_stun',
    label: '2. Salto (1) + Stun (3)',
    title: 'Entrada con Recarga de Contraataque',
    rivalName: 'Teemo / Kennen / Gnar / Kayle',
    playerX: 38,
    rivalX: 74,
    stacks: 2,
    activeEffect: true,
    summary:
      'Activa Contraataque (3) un segundo antes de saltar con Habilidad 1 + Potenciación (2): caes encima aturdiendo al instante antes de que pueda reaccionar o empujarte.',
    tacticalNote:
      'Si saltas primero y recién luego prendes la 3, un rango te empuja o escapa; pre-cargar la 3 medio segundo antes garantiza el aturdimiento al caer.',
    metricValue: 'Stun instantáneo + 2',
  },
  {
    id: 'jax_short_trade',
    label: '3. Trade Corto + Salida (1)',
    title: 'Guardar Salto (1) para Escapar',
    rivalName: 'Darius / Gwen / Mordekaiser',
    playerX: 56,
    rivalX: 66,
    stacks: 2,
    activeEffect: true,
    summary:
      'Caminas desde el arbusto, pegas básico + 2 (Potenciación + Brillo) con la 3 activa, aturdes y usas tu Salto (1) hacia un súbdito aliado atrás para ganar el trade sin recibir respuesta.',
    tacticalNote:
      'Contra Darius o Gwen: si guardas la 1 para salir hacia tus súbditos o meterte dentro del filo exterior de Darius, nunca pueden devolverte el intercambio.',
    metricValue: '0 daño de vuelta',
  },
  {
    id: 'jax_wasted_q_e',
    label: '4. Error: Gastar 1 y 3 sin salida',
    title: 'Sin Contraataque ni Salto en Top',
    rivalName: 'Darius / Renekton / Riven',
    playerX: 70,
    rivalX: 76,
    stacks: 0,
    activeEffect: false,
    summary:
      'Saltaste con tu 1 de frente y fallaste el aturdimiento de tu 3. Ahora estás lejos de tu torre sin movilidad ni bloqueo de básicos durante 12 segundos.',
    tacticalNote:
      'Si el rival esquiva tu 3 con un dash (Gwen 3, Fiora 1, Riven 3), no fuerces la pelea sin tu Ulti (4) o ventaja de vida.',
    metricValue: '12s vulnerable',
  },
];

export const CHAMPION_MODES: Record<PlayerChampionId, PlayerChampionConfig> = {
  gwen_mid: {
    id: 'gwen_mid',
    shortName: 'Gwen',
    laneLabel: 'Mid',
    displayName: 'Gwen Mid',
    pickerFilterLabel: 'Mid Habituales',
    simulatorTabLabel: 'Simulador Niebla (2)',
    simulatorNavLabel: 'Simulador 2',
    heroKicker: 'Wild Rift Parche 7.3g · Gwen Mid Rumbo a Challenger',
    heroTitle: 'Domina cualquier rival en Mid con habilidades del 1 al 4',
    heroSubtitle:
      'Busca a tu rival para ver cómo se ven sus habilidades, cómo esquivarlas o bloquearlas con la Niebla (2), cómo moverte en línea y qué armar en Wild Rift 7.3g.',
    heroImage: '/src/assets/images/gwen_hallowed_mist_banner_1796726502345.jpg',
    heroImageAlt: 'Tijeras de Gwen rodeadas por el anillo de Niebla Consagrada',
    heroFallbackLabel: 'Habilidad 2 · Niebla Consagrada',
    checklist: PRE_GAME_CHECKLIST,
    waveMeleeLabel: 'Contra Asesinos / Melee',
    waveRangedLabel: 'Contra Magos / Tiradores',
    wavePlanMelee: WAVE_PLAN_MELEE,
    wavePlanRanged: WAVE_PLAN_RANGED,
    loggerTitle: 'Bitácora de Partidas con Gwen Mid',
    loggerSubtitle: 'Seguimiento Personal · Gwen Mid · Esmeralda → Challenger',
    loggerNotePlaceholder: '¿Qué bloqueaste con la 2 o qué habilidad te complicó?',
    loggerOtherRivalLabel: 'Otro campeón de Mid',
  },
  darius_top: {
    id: 'darius_top',
    shortName: 'Darius',
    laneLabel: 'Top',
    displayName: 'Darius Top',
    pickerFilterLabel: 'Top Habituales',
    simulatorTabLabel: 'Simulador Filo (1) y 5 Marcas',
    simulatorNavLabel: 'Simulador 1/4',
    heroKicker: 'Wild Rift Parche 7.3g · Darius Top Rumbo a Challenger',
    heroTitle: 'Domina Top con Darius: filo exterior (1), gancho (3) y 5 marcas',
    heroSubtitle:
      'Selecciona a tu rival de Baron Lane para ver sus habilidades 1 al 4, cómo asegurar el filo de Diezmar (1), cuándo ganchar con la 3 y qué runas e ítems armar en 7.3g.',
    heroImage: '/src/assets/images/darius_noxian_axe_banner_1796738530942.jpg',
    heroImageAlt: 'Hacha noxiana de Darius apoyada contra piedra oscura en la línea superior',
    heroFallbackLabel: 'Habilidad 1 · Diezmar (Filo Exterior)',
    checklist: DARIUS_CHECKLIST,
    waveMeleeLabel: 'Contra Luchadores / Tanques',
    waveRangedLabel: 'Contra Rango / Poke en Top',
    wavePlanMelee: DARIUS_WAVE_MELEE,
    wavePlanRanged: DARIUS_WAVE_RANGED,
    loggerTitle: 'Bitácora de Partidas con Darius Top',
    loggerSubtitle: 'Seguimiento Personal · Darius Top · Esmeralda → Challenger',
    loggerNotePlaceholder: '¿Acertaste el filo de la 1, Fantasmal o qué rival te kiteó?',
    loggerOtherRivalLabel: 'Otro campeón de Top',
  },
  jax_top: {
    id: 'jax_top',
    shortName: 'Jax',
    laneLabel: 'Top',
    displayName: 'Jax Top',
    pickerFilterLabel: 'Top Habituales',
    simulatorTabLabel: 'Simulador Contraataque (3)',
    simulatorNavLabel: 'Simulador 3',
    heroKicker: 'Wild Rift Parche 7.3g · Jax Top Rumbo a Challenger',
    heroTitle: 'Domina Top con Jax: timing de Contraataque (3), saltos y split push',
    heroSubtitle:
      'Selecciona a tu rival de Baron Lane para ver qué bloqueas con Contraataque (3), cómo usar Salto (1) + Potenciación (2), control de oleadas y build en Wild Rift 7.3g.',
    heroImage: '/src/assets/images/jax_lamppost_banner_1796738532088.jpg',
    heroImageAlt: 'Farol dorado encendido de Jax en la arena brumosa de la línea superior',
    heroFallbackLabel: 'Habilidad 3 · Contraataque',
    checklist: JAX_CHECKLIST,
    waveMeleeLabel: 'Contra Luchadores / Duelistas',
    waveRangedLabel: 'Contra Rango / Magos en Top',
    wavePlanMelee: JAX_WAVE_MELEE,
    wavePlanRanged: JAX_WAVE_RANGED,
    loggerTitle: 'Bitácora de Partidas con Jax Top',
    loggerSubtitle: 'Seguimiento Personal · Jax Top · Esmeralda → Challenger',
    loggerNotePlaceholder: '¿Esquivaste bien con la 3 o guardaste tu Salto (1)?',
    loggerOtherRivalLabel: 'Otro campeón de Top',
  },
};

export const PLAYER_CHAMPION_LIST: PlayerChampionConfig[] = [
  CHAMPION_MODES.gwen_mid,
  CHAMPION_MODES.darius_top,
  CHAMPION_MODES.jax_top,
];
