export interface SkillVisualAndDodge {
  visual: string;
  dodge: string;
}

export interface RivalTacticalGuide {
  movement: {
    wavePosition: string;
    footwork: string;
    mistFootwork: string;
  };
  skills: {
    1: SkillVisualAndDodge;
    2: SkillVisualAndDodge;
    3: SkillVisualAndDodge;
    4: SkillVisualAndDodge;
  };
}

export const RIVAL_GUIDES_CORE: Record<string, RivalTacticalGuide> = {
  orianna: {
    movement: {
      wavePosition:
        'Párate por fuera y a un costado de tus súbditos (nunca detrás ni encima de los magos). Así obligas a Orianna a elegir entre gastar su 1 en la oleada o en ti.',
      footwork:
        'Muévete en ángulo lateral de 90° respecto a donde está la bola en el suelo, nunca retrocedas en línea recta. Finge caminar hacia un súbdito bajo de vida y da un paso atrás para que tire su 1 al aire.',
      mistFootwork:
        'Cuando actives tu Habilidad 2, colócate en el borde delantero mirando a Orianna (nunca en el centro). Usa tu Habilidad 3 hacia un lado o en diagonal al entrar.',
    },
    skills: {
      1: {
        visual: 'Ves una bola metálica dorada/azul deslizarse rápido por el suelo desde su posición hacia un punto fijo.',
        dodge: 'Camina perpendicular a la trayectoria de la bola antes de que llegue, o anúlala quedando en el borde interior de tu Habilidad 2 mientras Orianna está fuera.',
      },
      2: {
        visual: 'La bola emite un aro de ondas moradas/doradas en el suelo y deja un círculo que ralentiza.',
        dodge: 'Si la bola está cerca, no te quedes parada mirando el círculo: sal lateralmente antes del pulso o bloquéalo con tu Habilidad 2 si Orianna está fuera.',
      },
      3: {
        visual: 'La bola vuela rápido en línea recta hacia Orianna o un aliado rodeándolo con un escudo brillante.',
        dodge: 'Cuidado con quedar entre la bola y Orianna porque hace daño al volver; camina hacia un costado para salir de la línea recta.',
      },
      4: {
        visual: 'La bola brilla intensamente y dibuja un anillo giratorio durante 0.75s antes de jalar hacia el centro.',
        dodge: 'Usa tu Habilidad 3 o Destello para salir del círculo apenas veas el giro, o activa tu Habilidad 2 en el instante previo si Orianna está fuera del borde.',
      },
    },
  },
  syndra: {
    movement: {
      wavePosition:
        'No te pares nunca en línea recta entre una esfera oscura del suelo y Syndra, ni encima de tus súbditos moribundos.',
      footwork:
        'Camina en zigzag continuo derecha-izquierda cuando estés a rango medio. Eso arruina la puntería de su 1 y su empujón (3).',
      mistFootwork:
        'Entra siempre en diagonal con tu Habilidad 3, nunca de frente. Activa la 2 justo cuando veas que levanta las manos para empujar la esfera.',
    },
    skills: {
      1: {
        visual: 'Aparece un círculo morado oscuro en el suelo durante medio segundo y brota una esfera flotante.',
        dodge: 'Sigue moviéndote en círculos o zigzag: si nunca te quedas quieta al dar el último golpe, la esfera cae vacía.',
      },
      2: {
        visual: 'Syndra agarra una esfera o súbdito flotando en el aire y lo arroja mostrando un círculo indicador donde caerá.',
        dodge: 'Apenas veas la esfera volando en su mano, camina hacia adelante o costado del círculo indicador.',
      },
      3: {
        visual: 'Syndra extiende ambas manos lanzando una onda cónica morada que empuja las esferas del suelo en línea recta.',
        dodge: 'Mira siempre las esferas negras en el piso: nunca quedes alineada con ellas. Si la lanza desde fuera, tu Habilidad 2 la bloquea por completo.',
      },
      4: {
        visual: 'Todas las esferas oscuras del suelo flotan hacia ti en ráfaga rápida una tras otra.',
        dodge: 'Activa tu Habilidad 2 antes de que salgan disparadas si Syndra está fuera del borde, o usa Zhonya (Estasis) justo cuando te apuntan.',
      },
    },
  },
  viktor: {
    movement: {
      wavePosition:
        'Sepárate lateralmente de tu oleada. Si estás detrás de los súbditos, Viktor traza un solo láser (3) que limpia la oleada y te quita vida al mismo tiempo.',
      footwork:
        'Muévete paralelo a los súbditos y mantén distancia corta de amague: entra un paso y sal rápido para hacerle gastar el láser en el aire.',
      mistFootwork:
        'No camines en línea recta dentro de su Campo Gravitatorio (2). Usa tu Habilidad 3 lateralmente para salir antes del segundo 1.5 o entra desde flanco con 2 + 3.',
    },
    skills: {
      1: {
        visual: 'Lanza un rayo azul corto desde su báculo, aparece un escudo amarillo/azul sobre él y su brazo brilla para el siguiente básico.',
        dodge: 'El rayo es teledirigido: bloquéalo con tu Habilidad 2 desde el borde o retrocede 1 segundo para que no te dé el básico potenciado.',
      },
      2: {
        visual: 'Un dispositivo hextech cae en el suelo creando un círculo azul eléctrico que se cierra hacia el centro.',
        dodge: 'Sal caminando de inmediato por el borde más cercano o salta con tu Habilidad 3 antes de acumular las 3 cargas de aturdimiento.',
      },
      3: {
        visual: 'Un brazo mecánico sobre su hombro apunta un punto inicial y traza una línea láser dorada/roja por el suelo que explota al instante.',
        dodge: 'Observa su hombro: en cuanto gire o apunte cerca de ti, camina perpendicular a la línea o bloquéalo con tu Habilidad 2 en oleadas de cañón.',
      },
      4: {
        visual: 'Aparece una tormenta eléctrica circular con rayos morados/azules que te persigue lento por la arena.',
        dodge: 'Aléjate de la nube con tu Habilidad 3 y camina fuera; si Viktor está fuera de tu Habilidad 2, la tormenta no puede dañarte mientras sigas dentro de tu Niebla.',
      },
    },
  },
  lux: {
    movement: {
      wavePosition:
        'Mantén siempre al menos un súbdito aliado entre tú y Lux para tapar su Habilidad 1, pero no te pegues al súbdito para no comer su explosión 3 gratis.',
      footwork:
        'Camina hacia los costados cada 2 segundos en rango medio. En cuanto Lux tire su 1 al aire, corre hacia ella en diagonal porque queda indefensa.',
      mistFootwork:
        'Activa tu Habilidad 2 justo en el borde cuando la esfera de su 1 o su láser (4) vengan hacia ti estando Lux afuera.',
    },
    skills: {
      1: {
        visual: 'Lux gira su varita y dispara dos aros de luz blanca/dorada en línea recta a velocidad media.',
        dodge: 'Coloca un súbdito entre ambas (si ya pegó en 2 objetivos desaparece) o esquívala lateralmente con tu Habilidad 3 / bloquea con la 2.',
      },
      2: {
        visual: 'Arroja su vara girando hacia adelante y regresa otorgándole un escudo brillante.',
        dodge: 'No es ataque, pero calcula que absorbe daño: no sueltes tu 1 cargada justo cuando la vara va y vuelve encima de ella.',
      },
      3: {
        visual: 'Lanza un orbe brillante que abre un círculo luminoso amplio en el piso con un punto central brillante.',
        dodge: 'Camina hacia adelante o hacia un costado (no siempre hacia atrás, porque Lux suele apuntar detrás de ti para atrapar tu retroceso).',
      },
      4: {
        visual: 'Lux se detiene y aparece una delgada línea roja/blanca de aviso durante ~1s antes de disparar un rayo láser gigante.',
        dodge: 'Sal de la línea roja dando un paso lateral o con tu Habilidad 3; si estás encerrada o a poca vida, activa tu Habilidad 2 estando Lux fuera.',
      },
    },
  },
  ahri: {
    movement: {
      wavePosition:
        'Juega detrás de los súbditos cuerpo a cuerpo vivos: su Encanto (3) se estrella contra el primer súbdito que toca.',
      footwork:
        'Cuando Ahri tire su Orbe (1), muévete hacia un lado justo cuando el orbe alcance su punto máximo para esquivar la vuelta de daño verdadero.',
      mistFootwork:
        'Al nivel 5, entra caminando en el borde de tu Habilidad 2 para comerte su Encanto en el aire y guarda tu Habilidad 3 para seguir su primer salto de 4.',
    },
    skills: {
      1: {
        visual: 'Ahri arroja un orbe azul brillante en línea recta que brilla verde/azul y regresa directo hacia donde ella esté caminando.',
        dodge: 'Si esquivas la ida hacia la izquierda, sigue caminando o usa tu Habilidad 3 perpendicular para que el regreso hacia Ahri tampoco te toque.',
      },
      2: {
        visual: 'Tres pequeñas llamas azules orbitan alrededor de Ahri y salen disparadas al objetivo cercano.',
        dodge: 'Aléjate medio segundo de los súbditos bajos o activa tu Habilidad 2 para volverlas inútiles si Ahri está fuera.',
      },
      3: {
        visual: 'Lanza un corazón rosa brillante en línea recta que deja una estela rosada.',
        dodge: 'Párate detrás de un súbdito, usa tu Habilidad 3 lateral o bloquéalo directamente con tu Habilidad 2.',
      },
      4: {
        visual: 'Ahri se desliza rápido rodeada de aura azul hasta 3 veces lanzando rayos pequeños.',
        dodge: 'No intentes adivinar dónde caerá: pega básicos mientras usa su primer salto y guarda tu 1 de 4 cargas hasta que quede quieta.',
      },
    },
  },
  vex: {
    movement: {
      wavePosition:
        'Colócate en diagonal lejos de los súbditos y observa la barra roja debajo de su vida: cuando esté llena, mantente fuera de su alcance.',
      footwork:
        'No uses tu Habilidad 3 cerca de ella mientras su barra roja esté llena, porque te aplica Miedo instantáneo y reduce el cooldown de su pasiva.',
      mistFootwork:
        'Cuando gaste la barra roja en la oleada, entra caminando con tu Habilidad 2 activa y guarda tu Habilidad 3 para perseguirla o esquivar su sombra (4).',
    },
    skills: {
      1: {
        visual: 'Onda oscura gruesa que sale lento y al medio camino se vuelve delgada y muy rápida.',
        dodge: 'Esquívala lateralmente al inicio del lanzamiento antes de que acelere, o anúlala con tu Habilidad 2.',
      },
      2: {
        visual: 'Estalla un escudo morado oscuro circular alrededor de Vex (si tiene pasiva roja lista, te empuja con Miedo).',
        dodge: 'No saltes dentro de su círculo cuerpo a cuerpo cuando tenga barra roja; espera a que la gaste en otra cosa.',
      },
      3: {
        visual: 'Su sombra dibuja un círculo grande y oscuro en el suelo que tarda ~0.8s en explotar.',
        dodge: 'Camina rápido fuera del círculo hacia un costado para que no te marque con Penumbra.',
      },
      4: {
        visual: 'Dispara una sombra en línea larga y oscura que vuela rápido; si impacta, marca tu cabeza con un símbolo morado y Vex vuela directo.',
        dodge: 'Sal de la trayectoria con tu Habilidad 3 apenas escuches el grito de lanzamiento, o activa tu Habilidad 2 para que el proyectil desaparezca en el borde.',
      },
    },
  },
  ziggs: {
    movement: {
      wavePosition:
        'No te pares encima ni justo al lado de tus súbditos: las bombas (1) de Ziggs rebotan y explotan al tocar cualquier súbdito.',
      footwork:
        'Muévete hacia los costados y hacia adelante cuando Ziggs tire la bomba lejos: la bomba salta por encima si acortas distancia en ángulo.',
      mistFootwork:
        'Cruza el centro de la línea en el borde delantero de tu Habilidad 2 para limpiar el cañón o entrar sin que su Carga (2) te empuje hacia atrás.',
    },
    skills: {
      1: {
        visual: 'Una bomba redonda con mecha encendida que da 2 botes en línea recta y explota con círculo naranja.',
        dodge: 'Sepárate de la oleada y camina hacia un lado o en diagonal hacia delante para que la bomba te pase por detrás.',
      },
      2: {
        visual: 'Lanza un explosivo redondo con círculo rojo en el piso que detona empujando a todos hacia afuera del centro.',
        dodge: 'Si estás encima, usa tu Habilidad 3 para salir; si entras con tu Habilidad 2 activa y Ziggs está fuera, no te empuja.',
      },
      3: {
        visual: 'Esparce un campo de varias minas pequeñas rojas en el suelo en un área ancha.',
        dodge: 'Rodéalas caminando por un flanco limpio; si debes cruzar por encima para matarlo, activa tu Habilidad 2 estando Ziggs fuera.',
      },
      4: {
        visual: 'Aparece un enorme círculo rojo de aviso en el piso que se va rellenando antes de caer la bomba gigante.',
        dodge: 'Usa tu Habilidad 3 para salir del centro del círculo rojo (donde pega mucho más) o anúlala con tu Habilidad 2 si Ziggs está fuera.',
      },
    },
  },
  zoe: {
    movement: {
      wavePosition:
        'Juega pegada detrás de tus súbditos vivos para que tapen su Estrella (1) y nunca camines junto a las paredes laterales sin visión.',
      footwork:
        'Fíjate en la dirección hacia atrás donde tira primero su estrella: si la lanza hacia tu izquierda, ella la redirigirá hacia adelante por ese mismo ángulo, así que corre al lado contrario.',
      mistFootwork:
        'Apenas veas que abre un portal (4) para lanzarse hacia adelante, pulsa tu Habilidad 2 al instante y prepara tu Habilidad 3 hacia la marca del portal de regreso.',
    },
    skills: {
      1: {
        visual: 'Lanza una estrella brillante hacia atrás y tras un segundo la dispara veloz en línea recta hacia ti.',
        dodge: 'Coloca un súbdito entre la estrella y tú, o camina perpendicular apenas veas que dispara hacia atrás.',
      },
      2: {
        visual: 'Aparecen burbujas brillantes alrededor de ella y te lanza 3 orbes automáticos tras usar un Destello o hechizo.',
        dodge: 'No le regales Destellos cerca ni intercambies en largo mientras tiene un hechizo dorado en el suelo.',
      },
      3: {
        visual: 'Dispara una burbuja rosada/azul que se estira a través de las paredes y deja un charco dormilón si falla.',
        dodge: 'Esquívala lateralmente con tu Habilidad 3 antes de tocarla o anúlala por completo activando tu Habilidad 2.',
      },
      4: {
        visual: 'Abre un portal azul en el piso, asoma medio cuerpo 1 segundo y siempre vuelve exactamente al primer círculo.',
        dodge: 'No esquives hacia atrás en pánico: quédate lista o salta con tu Habilidad 3 hacia el primer portal de retorno para pegarle tu 1 de 4 cargas segura.',
      },
    },
  },
  seraphine: {
    movement: {
      wavePosition:
        'Párate por fuera de los lados de tu oleada para obligarla a gastar su 1 y su 3 solo en súbditos o solo en ti.',
      footwork:
        'Observa su barra secundaria bajo el maná: cuando tenga 3 rayas llenas (doble habilidad), aléjate del rango de su onda 3 hasta que la descargue.',
      mistFootwork:
        'Entra con tu Habilidad 2 en el borde cuando veas que comienza a cargar la animación larga de su 4 (Ulti) o cuando su onda 3 doble venga hacia ti.',
    },
    skills: {
      1: {
        visual: 'Lanza una nota musical brillante que abre un círculo rosado en el piso y explota tras ~0.7s.',
        dodge: 'Sal del círculo caminando en diagonal apenas veas el marcador rosa bajo tus pies.',
      },
      2: {
        visual: 'Crea un aura circular verde/rosa a su alrededor dándose escudo y velocidad.',
        dodge: 'No es daño; aprovecha los 18 segundos después de que la gaste para forzar el all-in.',
      },
      3: {
        visual: 'Dispara una onda de sonido rectangular ancha en línea recta de color azul/rosa.',
        dodge: 'Camina perpendicular (arriba o abajo de la línea) o bloquéala con tu Habilidad 2 si está cargada doble.',
      },
      4: {
        visual: 'Seraphine se detiene cantando y lanza una onda rosa gigante de largo alcance en línea recta.',
        dodge: 'Sal de la línea con tu Habilidad 3 lateral o pulsa tu Habilidad 2 en el instante en que la veas preparar el canto.',
      },
    },
  },
  morgana: {
    movement: {
      wavePosition:
        'Mantén siempre un súbdito cuerpo a cuerpo entre Morgana y tú para bloquear su Jaula (1), y evita pararte encima del charco morado (2).',
      footwork:
        'Cuando Morgana camine rodeando tus súbditos para buscar ángulo limpio de Jaula (1), muévete al lado contrario de la oleada para seguir cubierta.',
      mistFootwork:
        'Si entras al all-in, activa tu Habilidad 2 en el borde para anular su Jaula a distancia. Si se mete dentro y tira sus cadenas (4), usa tu Habilidad 3 para salir o romper el enlace.',
    },
    skills: {
      1: {
        visual: 'Arroja una esfera morada oscura de tamaño mediano que avanza en línea recta bastante lento.',
        dodge: 'Es fácil de ver: escóndete tras un súbdito, da un paso lateral o anúlala con tu Habilidad 2.',
      },
      2: {
        visual: 'Aparece un charco circular negro y morado en el suelo que burbujea durante varios segundos.',
        dodge: 'Nunca pelees parada encima del charco porque le reduce el cooldown; mueve el duelo hacia un costado limpio.',
      },
      3: {
        visual: 'Rodea a Morgana con una esfera escudo de color morado brillante que bloquea ralentizaciones y CC.',
        dodge: 'Rompe el escudo con básicos + tu 1 (el daño verdadero lo ignora) antes de gastar tu 4 (1.ª aguja) para no perder la ralentización.',
      },
      4: {
        visual: 'Salen cadenas moradas conectadas entre Morgana y tú formando un círculo grande a su alrededor.',
        dodge: 'Tienes 3 segundos antes del stun: sal del círculo grande con tu Habilidad 3 o usa Zhonya (Estasis) justo antes de que se complete.',
      },
    },
  },
  heimerdinger: {
    movement: {
      wavePosition:
        'Nunca pelees dentro del triángulo de sus torretas: quédate en el borde exterior y ve limpiando primero la torreta más adelantada.',
      footwork:
        'Cuando las torretas carguen una línea azul brillante (láser), camina en ángulo constante hacia un lado para que todos los láseres fallen.',
      mistFootwork:
        'Enciende tu Habilidad 2 justo en el borde para destruir sus torretas delanteras sin recibir daño, o al saltar encima de él con 4 + 3 para anular su granada (3).',
    },
    skills: {
      1: {
        visual: 'Torretas mecánicas pequeñas que disparan balas rápidas y cada varios segundos cargan una línea de láser azul.',
        dodge: 'Camina lateralmente en cuanto aparezca la línea azul de carga y destrúyelas con tu 1 desde el borde.',
      },
      2: {
        visual: 'Heimerdinger apunta un cono y dispara 5 cohetes pequeños que convergen hacia un punto.',
        dodge: 'Mantente detrás de los súbditos o muévete lateralmente en cuanto apunte; tu Habilidad 2 los anula todos desde fuera.',
      },
      3: {
        visual: 'Lanza una granada en arco lento dibujando un círculo pequeño rojo/naranja en el suelo.',
        dodge: 'En cuanto veas la granada en el aire, usa tu Habilidad 3 hacia un lado (hacia él si vas a matar) o anúlala con tu Habilidad 2.',
      },
      4: {
        visual: 'Su llave inglesa brilla grande y lanza una versión gigante de sus habilidades (Torreta enorme, lluvia de cohetes o granada triple).',
        dodge: 'No pelees frente a su Torreta Gigante si tu Habilidad 2 está apagada: aléjate del círculo y espera a que desaparezca.',
      },
    },
  },
  zed: {
    movement: {
      wavePosition:
        'Nivel 1-2 párate delante de la oleada para castigarlo. Desde nivel 3, mantén súbditos delante de ti para que sus shurikens (1) hagan menos daño.',
      footwork:
        'Apenas veas que Zed arroja una sombra negra (2) al lado tuyo, da inmediatamente un paso diagonal hacia el lado contrario antes de que salgan los shurikens.',
      mistFootwork:
        'Cuando Zed use su 4 (Ulti), SIEMPRE reaparece justo detrás de tu espalda: gira apuntando tu 1 cargada hacia atrás y enciende la 2 para ganar Armadura extra.',
    },
    skills: {
      1: {
        visual: 'Dispara una estrella ninja giratoria en línea recta (y cada sombra suya lanza otra apuntando al mismo punto).',
        dodge: 'Camina en diagonal apenas aparezca la sombra o párate detrás de los súbditos; desde lejos la Habilidad 2 las anula todas.',
      },
      2: {
        visual: 'Proyecta una sombra negra idéntica a él en un punto cercano y puede intercambiar lugar con ella.',
        dodge: 'Respeta el radio alrededor de la sombra durante 5 segundos; cuando desaparezca tiene ~18 segundos sin escape.',
      },
      3: {
        visual: 'Un destello circular de cuchillas negras alrededor de Zed y de sus sombras.',
        dodge: 'No te acerques al cuerpo de la sombra para no recibir la ralentización que facilita sus shurikens.',
      },
      4: {
        visual: 'Zed desaparece, aparecen tres sombras en cruz convergiendo sobre ti y deja una X oscura sobre tu cabeza durante 3 segundos.',
        dodge: 'Activa tu Habilidad 2 apenas aparezca detrás de tu espalda (ganas Armadura y bloqueas shurikens de la sombra anterior) y usa Zhonya (Estasis) al segundo 2.5 antes de que estalle la X.',
      },
    },
  },
  yasuo: {
    movement: {
      wavePosition:
        'No pelees rodeada de muchos súbditos aliados vivos, porque Yasuo salta sin parar entre ellos para esquivar el centro de tu 1.',
      footwork:
        'Muévete en ángulo lateral cuando Yasuo cargue su tercer golpe (verás remolinos de viento girando alrededor suyo).',
      mistFootwork:
        'Usa tu Habilidad 3 para cruzar por un costado de su Muro de Viento (2) antes de soltar tu 4 (Ulti). Activa tu Habilidad 2 al chocar para tener más Armadura.',
    },
    skills: {
      1: {
        visual: 'Estocada corta al frente; tras acertar 2, lanza un tornado de viento blanco giratorio en línea recta.',
        dodge: 'Cuando lo veas rodeado de viento, camina en zigzag o usa tu Habilidad 3 lateralmente apenas inicie la animación del tornado.',
      },
      2: {
        visual: 'Levanta una pared ancha de viento azul translúcido que dura ~3.75 segundos.',
        dodge: 'Tu 4 (agujas) se destruye al chocar con el muro, pero tu Habilidad 1 atraviesa el muro sin problemas. Rodea el muro con tu 3 antes de ultear.',
      },
      3: {
        visual: 'Deslizamiento rápido recto a través de un súbdito o campeón dejando un círculo de espera sobre ese objetivo.',
        dodge: 'No persigas a Yasuo hacia tu propia oleada; mantén el combate en terreno limpio.',
      },
      4: {
        visual: 'Solo puede usarla si estás levantada en el aire: aparece sobre ti dando 3 cortes rápidos en suspensión.',
        dodge: 'Si bloqueas o esquivas su tornado con tu Habilidad 3 o 2 desde fuera, Yasuo jamás puede activar su 4.',
      },
    },
  },
  yone: {
    movement: {
      wavePosition:
        'A nivel 1-2 pelea firme. Cuando Yone tenga 2 cargas de viento (aura blanca alrededor), aléjate ligeramente de su rango de salto.',
      footwork:
        'Camina hacia un costado (90°) cuando vaya a saltar con viento cargado o con su 4 (Ulti). Cuando su espíritu vaya a volver, camina hacia su cuerpo original en el suelo.',
      mistFootwork:
        'Enciende tu Habilidad 2 al chocar en melee para reducir tanto el daño físico como el mágico de su combo mixto.',
    },
    skills: {
      1: {
        visual: 'Estocada rápida; con 2 cargas brilla viento blanco y Yone se lanza hacia adelante disparando un tornado.',
        dodge: 'Salta hacia un lado con tu Habilidad 3 cuando lo veas deslizarse en línea recta.',
      },
      2: {
        visual: 'Un tajo ancho en forma de cono rojo/azul frente a él que le da un escudo blanco.',
        dodge: 'No es fácil de esquivar de cerca, pero el escudo dura poco: aguarda 1.5s o rómpelo con tu 1 de daño verdadero.',
      },
      3: {
        visual: 'Deja un cuerpo gris quieto conectado con una línea negra hacia su forma espiritual roja.',
        dodge: 'No retrocedas en línea recta persiguiendo al espíritu; camina hacia el cuerpo original donde volverá forzosamente y prepárale tu 1 cargada.',
      },
      4: {
        visual: 'Dibuja un rectángulo rojo largo en el suelo durante ~0.75s antes de teletransportarse cortando toda la línea.',
        dodge: 'Apenas veas el rectángulo rojo en el suelo, sal hacia un lado caminando o con tu Habilidad 3.',
      },
    },
  },
  katarina: {
    movement: {
      wavePosition:
        'Párate delante de los súbditos nivel 1-4 para negarle el farm y nunca te quedes parada dentro del círculo brillante de una daga caída en el suelo.',
      footwork:
        'Cada vez que Katarina tire su 1 sobre ti, recuerda que la daga SIEMPRE cae un poco detrás del primer objetivo golpeado: camina hacia adelante o a un costado, no hacia atrás encima de la daga.',
      mistFootwork:
        'Activa tu Habilidad 2 apenas Katarina salte a una daga cercana para ganar Resistencia Mágica y reducir su lluvia de dagas.',
    },
    skills: {
      1: {
        visual: 'Lanza una daga curva que rebota en 3 objetivos y cae girando dentro de un círculo marcado en el suelo.',
        dodge: 'Fíjate en el círculo del suelo detrás de ti: sal fuera de ese radio antes de que ella salte.',
      },
      2: {
        visual: 'Lanza una daga directo hacia arriba sobre sí misma que cae al suelo tras 1.25 segundos.',
        dodge: 'Si la ves lanzarla en medio de una pelea, da un paso lateral o aléjate del círculo antes de que caiga.',
      },
      3: {
        visual: 'Desaparece al instante y aparece sobre la daga o campeón realizando un corte breve.',
        dodge: 'Es instantáneo, pero sabes exactamente a dónde irá: apunta tu 1 cargada justo al círculo de la daga a la que está saltando.',
      },
      4: {
        visual: 'Gira rápidamente rodeada de un círculo rojo lanzando múltiples dagas a los campeones cercanos.',
        dodge: 'Sal del círculo rojo con tu Habilidad 3 si estás baja, o activa tu 2 + 1 cargada si tienes buena vida porque Gwen gana ese duelo.',
      },
    },
  },
  akali: {
    movement: {
      wavePosition:
        'Juega en el límite exterior de su abanico de kunais (1) y mantén súbditos entre ambas para tapar su shuriken (3).',
      footwork:
        'Cuando Akali te dé con una habilidad y aparezca un gran anillo en el piso alrededor tuyo, no camines hacia su borde donde está entrando ella para su básico largo.',
      mistFootwork:
        'Si Akali tira su humo (2), no te quedes parada dentro de la nube: sal al borde y usa tu 4 (1.ª aguja) o 1 cargada hacia donde brille su silueta roja.',
    },
    skills: {
      1: {
        visual: 'Lanza un abanico corto de 5 kunais negros/verdes frente a ella.',
        dodge: 'Mantente justo fuera del cono o da un paso atrás apenas se acerque para hacerla gastar energía al aire.',
      },
      2: {
        visual: 'Expande una nube circular grande de humo negro/verde que la vuelve invisible.',
        dodge: 'No desperdicies básicos al aire: aléjate de la nube 4 segundos y espera afuera con tu 1 cargada.',
      },
      3: {
        visual: 'Da un salto hacia atrás y dispara un shuriken verde en línea recta; si te pega, deja una marca de humo.',
        dodge: 'Párate tras súbditos, usa tu Habilidad 3 lateral o bloquéalo en el aire con tu Habilidad 2.',
      },
      4: {
        visual: 'Dos desplazamientos muy rápidos: el primero salta encima tuyo y el segundo corta en línea recta ejecutando.',
        dodge: 'Activa tu Habilidad 2 para Resistencia Mágica en el primer salto y guarda tu Habilidad 3 o Zhonya (Estasis) para esquivar el segundo tajo cuando estés baja de vida.',
      },
    },
  },
  fizz: {
    movement: {
      wavePosition:
        'Controla el frente de la oleada en niveles 1 y 2. Desde nivel 3, mantén distancia media y no desperdicies tu 1 cargada antes de que salte.',
      footwork:
        'Si Fizz camina agresivo, prepárate para moverte lateralmente en línea con su pez (4) o retroceder un paso cuando salte con su tridente.',
      mistFootwork:
        'Guarda tu Habilidad 2 para anular el pez de su 4 (Ulti) en el aire si lo tira desde fuera; si ya saltó encima, tu 2 reduce su combo mágico.',
    },
    skills: {
      1: {
        visual: 'Se lanza en línea recta clavando el tridente y atravesando al objetivo.',
        dodge: 'Es teledirigido en rango corto: responde al instante con básicos + tu 1 cuando termine de atravesarte.',
      },
      2: {
        visual: 'Su tridente brilla azul/verde para potenciar el siguiente golpe con sangrado.',
        dodge: 'Activa tu Habilidad 2 para ganar RM extra si intenta intercambiar largo.',
      },
      3: {
        visual: 'Fizz salta arriba en su tridente volviéndose gris/intocable durante un instante y cae haciendo un círculo azul de agua.',
        dodge: 'Espera a que toque el suelo antes de soltar tu 1 de 4 cargas, y sal del círculo de caída con tu Habilidad 3.',
      },
      4: {
        visual: 'Lanza un pez azul brillante en línea recta que deja un círculo grande de agua si cae o se pega a ti antes de salir el tiburón.',
        dodge: 'Si lo lanza desde fuera de tu Habilidad 2, el pez pasa de largo sin pegarse. Si se te pegó, usa Zhonya (Estasis) antes de que muerda el tiburón.',
      },
    },
  },
  talon: {
    movement: {
      wavePosition:
        'Presiónalo al nivel 1 antes de que tenga su salto. A nivel 2+, evita que te golpee con ida Y vuelta de sus cuchillas (2) para que no sume 3 marcas de sangrado.',
      footwork:
        'Si te toca la ida de sus cuchillas (2), camina inmediatamente hacia un lado o usa tu Habilidad 3 para que el regreso no te golpee.',
      mistFootwork:
        'Activa tu Habilidad 2 al borde para anular sus cuchillas a distancia o en melee para ganar Armadura contra su salto (1) + Ulti (4).',
    },
    skills: {
      1: {
        visual: 'Salta corto hacia ti con una cuchilla roja (si ya estaba pegado te hace golpe crítico).',
        dodge: 'Mantén una mínima separación en trades cortos para que no saque el crítico cuerpo a cuerpo.',
      },
      2: {
        visual: 'Abanico de 3 cuchillas grises/rojas que salen, flotan medio segundo en el aire y regresan rápido directo hacia Talon.',
        dodge: 'Da un paso lateral o salta con tu Habilidad 3 antes de que regresen; desde fuera tu Habilidad 2 las bloquea.',
      },
      3: {
        visual: 'Brinca por encima de cualquier pared dejando una grieta roja temporal sobre ese muro.',
        dodge: 'No es combate directo, pero si ves grieta roja en un muro de río, avisa a Bot/Top porque está rotando.',
      },
      4: {
        visual: 'Extiende un anillo de cuchillas giratorias y se vuelve invisible durante ~2 segundos antes de cerrarse sobre ti.',
        dodge: 'Enciende tu Habilidad 2 para Armadura extra y apunta tu 1 cargada justo donde salte sobre ti; Zhonya (Estasis) corta su remate.',
      },
    },
  },
  ekko: {
    movement: {
      wavePosition:
        'Párate a un lado de tus súbditos y observa siempre dónde está su clon holográfico azul que lo sigue con 4 segundos de retraso.',
      footwork:
        'Cuando Ekko lance su engranaje (1), muévete lateralmente para esquivar la vuelta lenta. Nunca te quedes parada en una zona brillante de su 2.',
      mistFootwork:
        'Activa tu Habilidad 2 para anular el engranaje (1) a rango o para ganar RM al iniciar el duelo. Guarda cargas de tu 4 hasta que gaste su clon de retorno.',
    },
    skills: {
      1: {
        visual: 'Lanza un dispositivo azul giratorio que se abre en un campo ralentizador y vuelve en línea recta hacia Ekko.',
        dodge: 'Camina perpendicular cuando vaya a regresar para no comerte el daño fuerte de vuelta ni la 2.ª marca de pasiva.',
      },
      2: {
        visual: 'Lanza un clon fantasma al aire y tras ~3s aparece un círculo enorme azul/verde brillante en el suelo.',
        dodge: 'Sal del círculo grande con tu Habilidad 3 en cuanto empiece a brillar antes de que Ekko entre dentro a aturdirte.',
      },
      3: {
        visual: 'Hace una voltereta corta y luego aparece instantáneamente encima del objetivo en su siguiente básico.',
        dodge: 'Cuando haga la voltereta hacia ti, prepárate para contestar con tu 1 de 4 cargas en cuanto aparezca.',
      },
      4: {
        visual: 'Su rastro holográfico brilla y Ekko regresa en el tiempo al lugar del fantasma explotando en círculo y curándose.',
        dodge: 'Aléjate del fantasma azul que lo sigue para no recibir la explosión y guarda la 2.ª y 3.ª aguja de tu 4 para cuando reaparezca.',
      },
    },
  },
  kassadin: {
    movement: {
      wavePosition:
        'Colócate delante de la oleada niveles 1 a 4 para impedirle tocar los súbditos cuerpo a cuerpo.',
      footwork:
        'Cuando salte con su 4 (Ulti) desde nivel 5, camina en diagonal pegada a él o usa tu Habilidad 3 para esquivar el cono de fuerza (3).',
      mistFootwork:
        'Enciende tu Habilidad 2 mientras avanzas para anular su esfera (1) a distancia y sumar RM extra en el choque.',
    },
    skills: {
      1: {
        visual: 'Dispara una esfera morada oscura teledirigida que corta canalizaciones y le da escudo antimágico.',
        dodge: 'Bloquéala por completo activando tu Habilidad 2 antes del impacto si Kassadin está fuera.',
      },
      2: {
        visual: 'Su espada brilla de energía morada intensa para el próximo golpe cuerpo a cuerpo.',
        dodge: 'No puedes esquivar el básico, pero tu Habilidad 1 cargada devuelve el doble de daño verdadero.',
      },
      3: {
        visual: 'Libera un cono frontal ancho de ondas moradas de aire comprimido que ralentizan.',
        dodge: 'Al entrar en pelea cercana, camina o usa tu Habilidad 3 rodeando su espalda para salir del cono frontal.',
      },
      4: {
        visual: 'Parpadea instantáneamente unos metros dejando una explosión morada en círculo al caer.',
        dodge: 'Sigue su salto con tu Habilidad 3 y las agujas de tu 4; tu daño sostenido siempre gana si no lo dejas escapar.',
      },
    },
  },
  veigar: {
    movement: {
      wavePosition:
        'Juega por los costados de tus súbditos y presiona en cuanto gaste su 1 en farmear.',
      footwork:
        'Nunca camines hacia atrás pegada al borde de su jaula circular (3): si estás dentro y no tienes la 2 lista, quédate en el centro moviéndote lateralmente.',
      mistFootwork:
        'Guarda tu Habilidad 2 para atravesar la pared morada de su jaula (3) sin aturdirte mientras Veigar esté fuera, o para anular su Ulti (4) en el aire.',
    },
    skills: {
      1: {
        visual: 'Dispara un rayo fino morado recto desde su bastón (golpea hasta 2 objetivos).',
        dodge: 'Mantén 2 súbditos delante o camina de lado en rango medio.',
      },
      2: {
        visual: 'Un círculo morado brillante se marca en el suelo durante ~1.2s antes de caer un meteorito oscuro.',
        dodge: 'Es muy lento: simplemente sigue caminando hacia un costado apenas aparezca el círculo.',
      },
      3: {
        visual: 'Dibuja un anillo grande con pilares morados durante 0.5s que luego forman una jaula paralizante.',
        dodge: 'Si estás en el borde al aparecer el anillo, sal rápido con tu Habilidad 3. Si ya cerró y Veigar está fuera, activa tu Habilidad 2 y camina directo a través del muro.',
      },
      4: {
        visual: 'Lanza una enorme bola morada teledirigida hacia tu campeón.',
        dodge: 'Activa tu Habilidad 2 antes de que impacte si Veigar está fuera del círculo, o usa Zhonya (Estasis) en el aire.',
      },
    },
  },
  twisted_fate: {
    movement: {
      wavePosition:
        'Juega agresivo cuando tenga Carta Azul o Roja gastada; apenas veas las cartas girar sobre su cabeza, aléjate del rango de básico hasta que saque amarilla y la gaste.',
      footwork:
        'Al caminar en rango medio, sitúate en los huecos diagonales entre las 3 cartas de su 1 en lugar de correr derecho hacia atrás.',
      mistFootwork:
        'No pulses tu Habilidad 2 mientras la carta amarilla aún gira sobre su cabeza: espera a que la LANCE hacia ti y pulsa la 2 en el aire.',
    },
    skills: {
      1: {
        visual: 'Lanza un abanico de 3 cartas brillantes separándose en tres líneas rectas.',
        dodge: 'Camina en diagonal pasando por el espacio vacío entre la carta central y la lateral.',
      },
      2: {
        visual: 'Giran cartas Azul, Roja y Dorada sobre su cabeza hasta que elige una y potencia su próximo ataque.',
        dodge: 'Si arroja la Dorada estando fuera de tu Habilidad 2, activa la 2 mientras la carta vuela hacia ti para desaparecer el aturdimiento.',
      },
      3: {
        visual: 'Cada 4 ataques gira un aura de cartas alrededor suyo para pegar daño mágico extra.',
        dodge: 'No regales trades cuando veas el aura brillante lista sobre su cuerpo.',
      },
      4: {
        visual: 'Aparecen ojos morados sobre todos los campeones y un círculo de cartas girando en el punto al que va a teletransportarse.',
        dodge: 'Si desaparece hacia Bot/Top, empuja al máximo la línea de Mid y tira su torre; si cae cerca de ti, prepara tu 1 cargada justo en el círculo antes de que aparezca.',
      },
    },
  },
  annie: {
    movement: {
      wavePosition:
        'Mira siempre el contador de 4 rayas debajo de su maná. Con 0-2 rayas, pelea cómoda. Con 4 rayas moradas/blancas brillando, quédate fuera de su rango de salto/Destello.',
      footwork:
        'Cuando veas que Annie camina directo hacia ti en línea recta con las 4 cargas llenas, está buscando tirar 1/2/4 + stun: retrocede o prepara el dedo en tu Habilidad 2.',
      mistFootwork:
        'Pre-activa tu Habilidad 2 en el instante en que dé el paso hacia ti con stun cargado para anular su bola de fuego (1) o su oso (4) si cae desde fuera.',
    },
    skills: {
      1: {
        visual: 'Arroja una bola de fuego naranja teledirigida de rango medio.',
        dodge: 'Activa tu Habilidad 2 mientras vuela si viene con stun y Annie está fuera.',
      },
      2: {
        visual: 'Lanza una llamarada corta en forma de cono amplio frente a ella.',
        dodge: 'Mantente fuera de ese corto alcance cuando tenga stun cargado; si ya gastó el stun, entra sin miedo.',
      },
      3: {
        visual: 'Un escudo circular de llamas naranjas envuelve a Annie y le da velocidad de movimiento.',
        dodge: 'No es peligroso por sí solo, pero indica que corre hacia ti a tirarte stun.',
      },
      4: {
        visual: 'Cae un oso gigante en llamas en un círculo instantáneo en el suelo.',
        dodge: 'Usa Zhonya (Estasis) si amaga Destello + oso con 4 cargas, o mantente en el borde de tu Habilidad 2 para anular el impacto desde fuera.',
      },
    },
  },
  aurelion_sol: {
    movement: {
      wavePosition:
        'Colócate en los costados de la oleada y castígalo en cuanto se plante a canalizar el aliento (1) sobre los súbditos.',
      footwork:
        'Si ves su Agujero Negro (3) en el piso, no pelees adentro: rodea hacia un costado y salta sobre Aurelion con tu Habilidad 3.',
      mistFootwork:
        'Usa tu Habilidad 2 en el borde cuando canalice su aliento desde lejos o cuando veas caer el meteorito gigante de su 4 (Ulti) desde fuera.',
    },
    skills: {
      1: {
        visual: 'Escupe un chorro continuo de fuego estelar azul/dorado en línea recta quedándose quieto.',
        dodge: 'Rodea hacia un costado con tu Habilidad 3 o anúlalo por completo entrando en tu Habilidad 2.',
      },
      2: {
        visual: 'Aurelion despega volando en línea recta larga sobre muros mientras dispara su aliento.',
        dodge: 'Sigue su trayectoria lateral con tu 4 (1.ª aguja) para ralentizarlo apenas termine el vuelo.',
      },
      3: {
        visual: 'Dibuja un círculo negro morado gravitacional en el suelo que jala hacia el centro.',
        dodge: 'Sal rápido del círculo lateralmente con tu Habilidad 3 si estás en el centro o por debajo de poca vida.',
      },
      4: {
        visual: 'Marca un gran círculo brillante celeste en el suelo y tras ~1.2s cae un meteorito gigante con onda expansiva.',
        dodge: 'Usa tu Habilidad 3 para salir del círculo antes de que caiga o activa tu Habilidad 2 si Aurelion está fuera.',
      },
    },
  },
  brand: {
    movement: {
      wavePosition:
        'Juega siempre separada de tus súbditos (especialmente si alguno está ardiendo) para que su 3 no salte sobre ti ni su 4 rebote entre ustedes.',
      footwork:
        'Si estás quemada por cualquier habilidad suya, pon inmediatamente un súbdito delante o prepárate para moverte lateralmente porque va a lanzar su bola (1) de stun.',
      mistFootwork:
        'Guarda tu Habilidad 2 para anular su bola de fuego (1) cuando ya estés quemada o para frenar los rebotes de su 4 (Ulti).',
    },
    skills: {
      1: {
        visual: 'Lanza una bola de fuego naranja en línea recta rápida (si estás quemada te aturde).',
        dodge: 'Tápala con súbditos, sal lateralmente con tu Habilidad 3 o bloquéala por completo con tu Habilidad 2.',
      },
      2: {
        visual: 'Se dibuja un círculo rojo/naranja en el suelo que tarda ~0.6s antes de explotar una columna de fuego.',
        dodge: 'Camina en diagonal hacia adelante o a un lado apenas aparezca el círculo bajo tus pies.',
      },
      3: {
        visual: 'Un estallido instantáneo de fuego que salta en anillo a unidades cercanas si ya ardían.',
        dodge: 'Mantente separada de tus súbditos en llamas para evitar el daño gratuito.',
      },
      4: {
        visual: 'Una bola grande de fuego que rebota lento hasta 5 veces entre campeones cercanos y él mismo.',
        dodge: 'Aléjate de tus aliados y súbditos en cuanto veas la bola rebotar, o enciende tu Habilidad 2 si Brand está fuera.',
      },
    },
  },
  lissandra: {
    movement: {
      wavePosition:
        'No te pares detrás de súbditos a poca vida porque cuando su fragmento (1) golpea un súbdito se parte y llega mucho más lejos.',
      footwork:
        'Vigila su Garra de Hielo (3) lenta en el suelo: en cuanto la envíe hacia ti, camina en ángulo contrario porque puede teletransportarse ahí y atar con su 2.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde al pelear para ganar RM y anular sus fragmentos (1); no gastes todas las agujas de tu 4 hasta que gaste su propia 4 de hielo.',
    },
    skills: {
      1: {
        visual: 'Lanza una lanza de hielo azul que se fragmenta en cono al chocar con el primer objetivo.',
        dodge: 'Colócate al costado de la oleada para que los fragmentos divididos no te alcancen.',
      },
      2: {
        visual: 'Estalla un anillo azul de hielo alrededor de Lissandra inmovilizando al instante.',
        dodge: 'Mantén distancia cuando entre con su garra o acéptalo con Botas de Mercurio y remátala al salir.',
      },
      3: {
        visual: 'Una garra grande de hielo azul avanza lento por el suelo dejando rastro brillante.',
        dodge: 'Camina fuera de la ruta final de la garra para que no caiga encima tuyo con su 2.',
      },
      4: {
        visual: 'Congela al objetivo o se encierra a sí misma en una tumba de hielo grande brillante volviéndose invulnerable.',
        dodge: 'Si se congela a sí misma, quédate junto a ella preparando 4 cargas de tu 1 para soltárselas en el segundo exacto en que se rompa el hielo.',
      },
    },
  },
  vladimir: {
    movement: {
      wavePosition:
        'Pelea firme cuando su barra secundaria esté gris/amarilla. Cuando la barra llegue al rojo y empiece a bajar rápido, aléjate de su rango por 2 segundos.',
      footwork:
        'En trades largos, mantente cerca para forzar su charco (2) con tus básicos + 4 (1.ª aguja), pero guarda tu 1 cargada hasta que salga del charco.',
      mistFootwork:
        'Usa tu Habilidad 2 en el borde para anular la ola de sangre (3) o la marca de su 4 (Ulti) si Vladimir está fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Sifón instantáneo de sangre; cuando su barra bajo la vida está roja, Vladimir gana velocidad y el sifón brilla carmesí.',
        dodge: 'No se puede esquivar si estás en rango: simplemente retrocede 2 segundos cuando la barra se ponga roja hasta que la gaste en un súbdito.',
      },
      2: {
        visual: 'Se hunde en un charco rojo oscuro en el suelo volviéndose intocable durante 2 segundos.',
        dodge: 'No sueltes tu 1 cargada ni tu 4 sobre el charco; camina al lado del charco esperando a que emerja.',
      },
      3: {
        visual: 'Carga un anillo rojo brillante a su alrededor y explota lanzando proyectiles de sangre en todas direcciones.',
        dodge: 'Tápalo detrás de tus súbditos o bloquéalo con tu Habilidad 2 estando Vladimir fuera.',
      },
      4: {
        visual: 'Marca un círculo rojo amplio en el suelo que infecta durante 4s antes de estallar y curarlo.',
        dodge: 'Activa tu Habilidad 2 antes de que la lance si está fuera, y corta su curación con Ignición o Morellonomicón.',
      },
    },
  },
  galio: {
    movement: {
      wavePosition:
        'Párate delante o al costado de la oleada para castigar su pasiva en los súbditos. No te pegues a él mientras carga su escudo (2).',
      footwork:
        'Cuando Galio dé un paso hacia atrás (animación inicial de su Puño 3), salta lateralmente con tu Habilidad 3 para que pase de largo.',
      mistFootwork:
        'Tu Habilidad 2 anula sus tornados (1) desde lejos; al chocar, guarda tu 1 cargada hasta que termine la provocación de su 2.',
    },
    skills: {
      1: {
        visual: 'Dos ráfagas curvas de viento azul que se juntan formando un remolino en un punto.',
        dodge: 'Camina hacia adelante o a un costado fuera del remolino en cuanto veas las dos curvas.',
      },
      2: {
        visual: 'Un círculo azul brillante se expande lento alrededor de Galio mientras camina lento.',
        dodge: 'Aléjate del borde creciente o espera 1.5s a que suelte la provocación antes de gastar tu 1 de 4 cargas.',
      },
      3: {
        visual: 'Da un salto corto hacia atrás y luego embiste rápido en línea recta hacia adelante.',
        dodge: 'En el instante en que veas el paso hacia atrás, usa tu Habilidad 3 lateralmente.',
      },
      4: {
        visual: 'Salta muy alto al cielo dejando un círculo gigante brillante sobre un aliado lejano antes de caer.',
        dodge: 'Si ultea cerca, sal del círculo gigante con tu Habilidad 3; si ultea a otra línea, destrúyele la torre de Mid.',
      },
    },
  },
  swain: {
    movement: {
      wavePosition:
        'No retrocedas en línea recta detrás de tus súbditos porque su garra (3) atraviesa a la ida y explota inmovilizando al volver.',
      footwork:
        'Camina hacia adelante en ángulo o perpendicular en cuanto lance la garra (3). Si ya estás dentro de su Ulti (4), no pelees cerca sin Ignición/Corta-curas.',
      mistFootwork:
        'Activa tu Habilidad 2 para anular su garra (3) y su ojo (2) desde fuera, o mantén a Swain en el borde exterior durante su 4 (Ulti) para que no drene vida ni te alcance la explosión.',
    },
    skills: {
      1: {
        visual: 'Dispara 5 rayos cortos rojos/morados en cono frente a su mano.',
        dodge: 'Pelea rodeando su espalda con tu Habilidad 3 o toma distancia corta cuando la gaste.',
      },
      2: {
        visual: 'Abre un círculo grande rojo brillante con un ojo demoníaco que tarda ~1.5s en explotar.',
        dodge: 'Camina fuera del círculo en cualquier dirección antes de que cierre el ojo.',
      },
      3: {
        visual: 'Lanza una garra oscura en línea recta que vuelve al punto máximo explotando en un círculo rojo al tocar el primer objetivo.',
        dodge: 'Muévete hacia un costado (no hacia atrás) o bloquéala por completo activando tu Habilidad 2.',
      },
      4: {
        visual: 'Se transforma con alas negras y un aura circular roja grande que drena vida y luego brilla intenso antes de explotar.',
        dodge: 'Sal del círculo rojo con tu Habilidad 3 antes de la explosión final o mantenlo fuera de tu Habilidad 2.',
      },
    },
  },
  karma: {
    movement: {
      wavePosition:
        'Sepárate lateralmente de tus súbditos cuerpo a cuerpo para que la explosión de su 1 no te alcance mientras empuja.',
      footwork:
        'En cuanto veas el anillo luminoso verde/morado sobre su cabeza (Mantra cargado), mantén distancia o prepárate para usar tu Habilidad 3/2 al ver el proyectil.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando tire su 1 potenciada o el anillo de su 4 (Ulti). Si lanza su enlace (2), aléjate fuera del círculo o déjala fuera de tu Niebla.',
    },
    skills: {
      1: {
        visual: 'Proyectil verde/turquesa que explota en círculo (con Mantra deja una zona brillante que estalla por segunda vez).',
        dodge: 'Aléjate de los súbditos y sal de la segunda explosión caminando lateralmente o bloqueando con tu Habilidad 2.',
      },
      2: {
        visual: 'Una cuerda energética verde brillante te conecta con Karma durante ~2 segundos.',
        dodge: 'Usa tu Habilidad 3 para salir del rango antes de que se complete o mantén a Karma fuera de tu Habilidad 2.',
      },
      3: {
        visual: 'Escudo brillante verde que le da mucha velocidad de movimiento.',
        dodge: 'Espera 2 segundos a que baje la velocidad antes de soltar tu 1 cargada.',
      },
      4: {
        visual: 'Dibuja un anillo turquesa ancho en el piso que brilla en el borde y atrae al centro tras ~1.2s.',
        dodge: 'Sal del anillo de inmediato con tu Habilidad 3 o activa tu Habilidad 2 estando Karma fuera del borde.',
      },
    },
  },
  ryze: {
    movement: {
      wavePosition:
        'No te pares pegada a súbditos marcados con runas moradas para no recibir rebotes gratuitos de su 3 + 1.',
      footwork:
        'Cuando entres en rango medio, camina en zigzag detrás de súbditos sin marca morada para bloquear su Descarga (1).',
      mistFootwork:
        'Activa tu Habilidad 2 justo al lanzarte con tu Habilidad 3 encima para anular su Prisión Rúnica (2) y sus descargas desde fuera.',
    },
    skills: {
      1: {
        visual: 'Orbe azul brillante muy rápido en línea recta desde sus manos.',
        dodge: 'Pon un súbdito sin marca entre ambos, camina lateral o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Te rodea al instante de runas azules en el suelo (si ya tenías marca morada te inmoviliza).',
        dodge: 'Es instantánea en rango medio: la única forma de evitarla al entrar es tener tu Habilidad 2 activa dejando a Ryze fuera.',
      },
      3: {
        visual: 'Esfera corta azul/morada que deja una marca rúnica brillante sobre los súbditos cercanos.',
        dodge: 'Aléjate de cualquier súbdito con la runa brillante hasta que desaparezca la marca.',
      },
      4: {
        visual: 'Abre un círculo rúnico enorme en el piso con un contorno que se cierra durante 2 segundos antes de teletransportar.',
        dodge: 'Si intenta escapar con su portal en 1v1, usa tu 4 (1.ª) + 1 (4 cargas) rápido para matarlo antes de que termine el círculo.',
      },
    },
  },
  irelia: {
    movement: {
      wavePosition:
        'Aléjate de tus súbditos a poca vida cuando Irelia tenga 3 o 4 cargas pasivas brillantes; castígala con tu 1 justo cuando salte a rematar un súbdito.',
      footwork:
        'Apenas veas que lanza la primera cuchilla al suelo (su 3), muévete en perpendicular o diagonal antes de que lance la segunda cuchilla para formar la línea.',
      mistFootwork:
        'Activa tu Habilidad 2 en el choque cercano para ganar Armadura contra sus básicos rápidos, o en el borde para anular el lanzamiento lejano de su 4 (Ulti).',
    },
    skills: {
      1: {
        visual: 'Salto instantáneo en línea recta a través de un súbdito o campeón marcado dejando estela azul.',
        dodge: 'Sabes a qué súbdito moribundo saltará: apunta tu 1 de 4 cargas justo encima de ese súbdito.',
      },
      2: {
        visual: 'Se queda quieta girando sus cuchillas en un aura azul y luego suelta un tajo recto.',
        dodge: 'No gastes tu 1 cargada mientras carga la reducción de daño; espera a que suelte el tajo y camina lateral.',
      },
      3: {
        visual: 'Coloca dos cuchillas en el suelo que trazan una línea recta brillante entre sí y aturden.',
        dodge: 'Apenas veas la primera cuchilla en el suelo, prepárate para usar tu Habilidad 3 en perpendicular a donde la mire Irelia.',
      },
      4: {
        visual: 'Arroja un abanico de cuchillas en línea recta que abre un rombo de espadas alrededor.',
        dodge: 'Esquívalo lateralmente con tu Habilidad 3 o bloquéalo con tu Habilidad 2 estando Irelia fuera. Si quedas encerrada, no atravieses el muro sin necesidad.',
      },
    },
  },
  tristana: {
    movement: {
      wavePosition:
        'En niveles 1 a 4, cede la oleada y quédate lejos de su rango de salto (2). No regales básicos gratis al lado de la torre.',
      footwork:
        'Cuando Tristana use su Salto Cohete (2) para retroceder o caer cerca, camina en diagonal manteniendo distancia hasta nivel 5 + Punteras de Acero Revestidas.',
      mistFootwork:
        'Al nivel 5, el secreto es activar tu Habilidad 2 en el borde cuando saltes con tu 3 encima: así su tiro destructor (4) no te patea lejos.',
    },
    skills: {
      1: {
        visual: 'Sus armas brillan naranja/rojo y empieza a disparar rapidísimo.',
        dodge: 'No intercambies a distancia mientras dura; entra con tu Habilidad 2 activa para negar sus básicos.',
      },
      2: {
        visual: 'Salta por el aire en un arco visible dejando una estela de fuego hacia el punto de caída.',
        dodge: 'Si salta sobre ti temprano, usa tu Habilidad 3 hacia tu torre para evitar que explote su bomba.',
      },
      3: {
        visual: 'Coloca una bomba redonda parpadeante sobre tu cabeza que crece con cada básico (4 golpes = explosión grande).',
        dodge: 'Si te la pega con 0 golpes, activa tu Habilidad 2 estando fuera o aléjate 3 segundos para que no pueda sumarle básicos.',
      },
      4: {
        visual: 'Dispara una bala gigante con explosión circular que patea hacia atrás muy lejos.',
        dodge: 'Solo la neutralizas activando tu Habilidad 2 justo en el borde dejando a Tristana fuera antes de que dispare.',
      },
    },
  },
  lucian: {
    movement: {
      wavePosition:
        'Nunca te pares detrás de súbditos alineados con Lucian, porque su láser (1) atraviesa el súbdito y te pega mucho más lejos.',
      footwork:
        'Muévete en ángulo lateral cada vez que Lucian camine hacia un súbdito tuyo bajo de vida. Al nivel 5, fuerza su salto (3) con tu 4 (1.ª) antes de soltar tu 1.',
      mistFootwork:
        'Guarda tu Habilidad 2 para anular el 100% de las balas de su 4 (Ulti) manteniendo a Lucian fuera del círculo mientras avanzas por el borde.',
    },
    skills: {
      1: {
        visual: 'Traza una línea blanca brillante y dispara un láser dorado recto casi inmediato.',
        dodge: 'Aléjate de la línea recta detrás de tus súbditos; desde fuera tu Habilidad 2 lo anula.',
      },
      2: {
        visual: 'Dispara una bola de luz que explota formando una cruz de 4 puntas blancas.',
        dodge: 'Camina en diagonal (entre los brazos de la cruz) o bloquéalo con tu Habilidad 2.',
      },
      3: {
        visual: 'Deslizamiento corto y veloz en cualquier dirección seguido de 2 disparos rápidos.',
        dodge: 'No sueltes tu 1 de 4 cargas hasta que Lucian ya haya gastado este salto.',
      },
      4: {
        visual: 'Se posiciona apuntando hacia una dirección y dispara una ráfaga continua de docenas de balas doradas.',
        dodge: 'Activa tu Habilidad 2 para bloquear toda la ráfaga si está fuera, o sal de la línea de tiro con tu Habilidad 3 hacia un costado.',
      },
    },
  },
  jayce: {
    movement: {
      wavePosition:
        'Colócate detrás de tus súbditos cuerpo a cuerpo cuando esté en Cañón para que la esfera eléctrica (1) choque contra ellos.',
      footwork:
        'Cuando veas que coloca un portal eléctrico horizontal en el suelo (su 3 de Cañón), muévete lateralmente de inmediato porque va a disparar una esfera rapidísima.',
      mistFootwork:
        'Activa tu Habilidad 2 para absorber su esfera acelerada desde fuera o para ganar Armadura cuando salte en modo Martillo.',
    },
    skills: {
      1: {
        visual: 'En Cañón: bola eléctrica azul rápida. En Martillo: salto aéreo que golpea en círculo al caer.',
        dodge: 'Cañón: tápate con súbditos o usa tu Habilidad 2/3. Martillo: acepta el choque con tu 2 por la Armadura.',
      },
      2: {
        visual: 'En Cañón: 3 tiros seguidos rápidos. En Martillo: aro eléctrico girando alrededor de su cuerpo.',
        dodge: 'Con Punteras de Acero Revestidas + tu Habilidad 2 mitigas casi todo ese daño.',
      },
      3: {
        visual: 'En Cañón: portal vertical brillante azul. En Martillo: martillazo que te empuja hacia atrás.',
        dodge: 'No te lances encima si tiene el Martillo equipado: espera a que cambie a Cañón para entrarle con 6s sin empuje.',
      },
      4: {
        visual: 'Destello breve dorado o azul al cambiar entre Martillo y Cañón.',
        dodge: 'Cuando cambie de Martillo a Cañón es el instante exacto para iniciar tu all-in.',
      },
    },
  },
  diana: {
    movement: {
      wavePosition:
        'Juega ligeramente hacia el lado izquierdo (desde tu vista) o a distancia media fuera del arco curvo de su 1.',
      footwork:
        'El arco lunar (1) de Diana SIEMPRE se curva de su derecha hacia su izquierda: camina hacia el lado opuesto a la curva (tu izquierda) para esquivarlo fácil.',
      mistFootwork:
        'Enciende tu Habilidad 2 para anular su arco (1) desde fuera (así no te marca ni resetea su salto 3) y guarda tu 3 para salir de su 4 (Ulti).',
    },
    skills: {
      1: {
        visual: 'Dispara una media luna plateada/azul curva que deja luz brillante sobre los objetivos.',
        dodge: 'Camina hacia adelante/izquierda contrario a la curva, usa tu Habilidad 3 lateral o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Tres esferas blancas orbitan a Diana y un escudo plateado la envuelve.',
        dodge: 'Tus 4 cargas de la 1 rompen ese escudo rápido; no dejes de pelear si ya falló su marca.',
      },
      3: {
        visual: 'Se lanza en línea recta brillante hasta el objetivo marcado.',
        dodge: 'Si bloqueas su 1 con tu Habilidad 2, solo podrá saltar una vez y quedará atrapada.',
      },
      4: {
        visual: 'Círculo azul brillante grande que atrae hacia Diana y tras 1 segundo cae un rayo lunar gigante.',
        dodge: 'Apenas veas el círculo azul creciente bajo Diana, usa tu Habilidad 3 o Zhonya (Estasis) antes de que caiga el rayo.',
      },
    },
  },
  corki: {
    movement: {
      wavePosition:
        'Mantén súbditos delante para tapar sus misiles (4) y sepárate de tus súbditos a poca vida para no comer su bomba (1) gratis.',
      footwork:
        'Camina en diagonal constante en rango medio. En cuanto gaste su vuelo (2 - Valquiria) hacia un costado o atrás, persíguelo con todo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para anular misiles y bombas mientras avanzas, y sal de su cono de metralleta (3) rodeándolo.',
    },
    skills: {
      1: {
        visual: 'Lanza una bomba luminosa en arco que dibuja un círculo naranja en el suelo antes de explotar.',
        dodge: 'Camina en diagonal saliendo del círculo apenas salga la bomba del avión.',
      },
      2: {
        visual: 'Vuela rápido en línea dejando un rastro largo de fuego en el suelo.',
        dodge: 'No camines sobre la alfombra de fuego; aprovecha los 16s sin escape para entrar con tu 4.',
      },
      3: {
        visual: 'Cono frontal de metralleta echando chispas naranjas que reduce Armadura y RM.',
        dodge: 'Usa tu Habilidad 3 para cruzar por detrás o a un lado de Corki y salir del cono.',
      },
      4: {
        visual: 'Dispara misiles rectos desde lejos; cada 3.º misil es mucho más grande y rojo.',
        dodge: 'Tápalo con súbditos, da un paso lateral o anúlalos por completo con tu Habilidad 2.',
      },
    },
  },
  akshan: {
    movement: {
      wavePosition:
        'Quédate lejos de la parte trasera de tus súbditos (donde el bumerán gana rango extra) y no pelees cerca de muros donde pueda balancearse.',
      footwork:
        'Si Akshan activa su gancho (3) girando alrededor de una pared, camina o salta con tu Habilidad 3 justo a través de su camino para cortarlo al instante.',
      mistFootwork:
        'Guarda tu Habilidad 2 para anular el bumerán al acercarte o para bloquear todas las balas de su 4 (Ulti) desde fuera.',
    },
    skills: {
      1: {
        visual: 'Arroja un bumerán brillante dorado/azul que atraviesa súbditos alargando su vuelo.',
        dodge: 'Ponte a un costado de la oleada para que no gane extensión ni te toque al volver.',
      },
      2: {
        visual: 'Se vuelve semitransparente caminando pegado a paredes.',
        dodge: 'Pon centinela en el arbusto lateral y aléjate de los muros si desaparece.',
      },
      3: {
        visual: 'Dispara una cuerda a un muro y gira en arco disparando rápido al enemigo cercano.',
        dodge: 'Corta su giro chocando con tu cuerpo o saltando con tu Habilidad 3 justo en su línea de balanceo.',
      },
      4: {
        visual: 'Traza una línea de mira roja sobre ti cargando balas durante ~2 segundos antes de disparar.',
        dodge: 'Escóndete detrás de tu torre o súbditos para que absorban las balas, o activa tu Habilidad 2 estando Akshan fuera.',
      },
    },
  },
  chogath: {
    movement: {
      wavePosition:
        'Párate delante o al costado de tus súbditos cuerpo a cuerpo desde nivel 1. Así le cortas el farm y nunca te golpeará en línea con su cono de silencio (2).',
      footwork:
        'Apenas veas que Cho\'Gath pisa el suelo levantando una pierna (animación de su 1), camina o salta en diagonal con tu Habilidad 3 fuera del círculo. Nunca camines en línea recta frente a su boca.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando vayas a intercambiar: anulas su Ruptura (1) si está fuera, y ganas Armadura/RM en melee. Recuerda que su mordida (4) sí entra en melee, así que aléjate si tienes menos del 30% de vida.',
    },
    skills: {
      1: {
        visual: 'Cho\'Gath pisa fuerte y dibuja un círculo rojo/morado en el piso durante ~0.6s antes de que salgan pinchos de roca.',
        dodge: 'Sal caminando en diagonal apenas veas el círculo bajo tus pies o usa tu Habilidad 3 lateral. Si él está lejos, tu Habilidad 2 también la bloquea.',
      },
      2: {
        visual: 'Abre la boca y lanza una onda sónica en forma de cono corto frente a él.',
        dodge: 'Pelea rodeando su costado con tu Habilidad 3 en lugar de quedarte quieta justo enfrente de su boca.',
      },
      3: {
        visual: 'Sus pinchos de la espalda brillan y sus siguientes 3 golpes lanzan hileras de púas por el suelo.',
        dodge: 'No te pares detrás de los súbditos que está golpeando porque las púas atraviesan en cono largo.',
      },
      4: {
        visual: 'Mordida cuerpo a cuerpo inmediata de daño verdadero (verás un indicador rojo bajo tu barra de vida si puede ejecutarte).',
        dodge: 'No se puede esquivar si llega a rango cuerpo a cuerpo: no te acerques con menos de 30% de vida sin Zhonya (Estasis) o destello.',
      },
    },
  },
  malphite: {
    movement: {
      wavePosition:
        'Presiónalo desde nivel 1 si arma tanque; si va AP, mantén buena vida detrás del rango de su roca (1) hasta tener Botas de Mercurio.',
      footwork:
        'A nivel 5+, mantén distancia de seguridad si estás bajo 60% de vida y nunca te pares pegada a tus compañeros o en el centro de la línea si lo ves caminar recto hacia ti (prepara 4).',
      mistFootwork:
        'Usa tu Habilidad 2 para anular el poke de su roca (1) en oleadas importantes. Para su 4 (Ulti), es mejor esquivarla con tu Habilidad 3 lateral o Zhonya (Estasis) porque Malphite entra dentro del círculo.',
    },
    skills: {
      1: {
        visual: 'Hace rodar una piedra gris brillante por el piso directo hacia ti (teledirigida).',
        dodge: 'Como es teledirigida, la única forma de anularla es activar tu Habilidad 2 antes de que la piedra toque tu cuerpo estando Malphite fuera.',
      },
      2: {
        visual: 'Su cuerpo brilla dorado/naranja y sus puños golpean en cono.',
        dodge: 'Tu daño verdadero de la Habilidad 1 ignora por completo toda su armadura.',
      },
      3: {
        visual: 'Golpea el suelo creando una grieta circular naranja alrededor suyo que reduce velocidad de ataque.',
        dodge: 'Usa básicos mientras cargas tu 1 y suelta el daño principal con tu Habilidad 1 y 4 aunque baje tu velocidad de ataque.',
      },
      4: {
        visual: 'Sale disparado como un misil imparable en línea recta a gran velocidad levantando en círculo.',
        dodge: 'Anticipa cuando camine agresivo hacia ti y salta lateralmente con tu Habilidad 3 o usa Zhonya (Estasis) en el aire.',
      },
    },
  },
  pantheon: {
    movement: {
      wavePosition:
        'En niveles 1-3 cede la prioridad cuando su barra debajo de la vida tenga 4 o 5 cargas rojas encendidas.',
      footwork:
        'Cuando Pantheon apunte con la lanza hacia atrás para arrojarla de lejos, camina perpendicular (derecha-izquierda). Cuando ponga su escudo frontal (3), salta detrás de su espalda.',
      mistFootwork:
        'Enciende tu Habilidad 2 apenas te salte con su 2 para sumar Armadura contra sus golpes rápidos, y usa tu Habilidad 3 para rodear la espalda de su escudo.',
    },
    skills: {
      1: {
        visual: 'Toque rápido: estocada corta frontal. Mantenida: levanta el brazo brillando y lanza la jabalina en línea recta.',
        dodge: 'Si la carga en alto desde lejos, camina lateralmente o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Salta directo sobre ti golpeando con el escudo y aturdiendo (seguido de 3 cortes rápidos si tenía pasiva roja).',
        dodge: 'No se esquiva por ser fija: activa tu Habilidad 2 en cuanto inicie el salto para reducir el daño con Armadura extra.',
      },
      3: {
        visual: 'Se cubre hacia una dirección con un muro rectangular de luz dorada delante de su escudo durante 1.5s.',
        dodge: 'Salta DETRÁS de su espalda con tu Habilidad 3 para seguir dañándolo o espera 1.5s antes de soltar tu 1 cargada.',
      },
      4: {
        visual: 'Salta al cielo y aparece una línea larga brillante en el suelo antes de que aterrice deslizando.',
        dodge: 'Sal de la línea luminosa caminando o con tu Habilidad 3 lateral y prepárale tu 1 cargada donde frena.',
      },
    },
  },
  kayle: {
    movement: {
      wavePosition:
        'Niveles 1 a 4, párate por delante de tus súbditos cuerpo a cuerpo y échala de la experiencia. Desde nivel 5+, respeta su rango en oleadas sin tu 2.',
      footwork:
        'Muévete ligeramente lateral para evitar la ralentización de su espada luminosa (1) y fuerza su invulnerabilidad (4) antes de comprometer tus 3 agujas.',
      mistFootwork:
        'Desde que Kayle gane rango a nivel 5+, activa tu Habilidad 2 al entrar en el borde delantero para ignorar todos sus ataques a distancia mientras te acercas.',
    },
    skills: {
      1: {
        visual: 'Lanza una espada de luz dorada que explota en forma de T o cruz al tocar el primer objetivo.',
        dodge: 'No te pares justo detrás de súbditos a poca vida y muévete hacia un lado.',
      },
      2: {
        visual: 'Destello verde/dorado sobre Kayle que la cura y la acelera mucho.',
        dodge: 'Usa la primera aguja de tu 4 para ralentizarla apenas se acelere.',
      },
      3: {
        visual: 'Su espada arde naranja para un disparo explosivo de rango.',
        dodge: 'Si está fuera de tu Habilidad 2, ese disparo desaparece sin tocarte.',
      },
      4: {
        visual: 'Un halo dorado brillante la vuelve invulnerable 2.5 segundos antes de que caigan espadas en círculo.',
        dodge: 'Deja de gastar cargas de tu 4 mientras brille dorada; camina junto a ella y suelta tu 1 + 4 (2.ª y 3.ª) cuando desaparezca el halo.',
      },
    },
  },
  gragas: {
    movement: {
      wavePosition:
        'Mantente separada de tus súbditos y nunca pelees pegada a la entrada de su torre donde pueda lanzarte hacia adentro con su Tonel (4).',
      footwork:
        'Camina lateralmente cuando Gragas gire la barriga hacia ti (su embestida 3) y nunca te quedes parada sobre un barril fermentando en el suelo.',
      mistFootwork:
        'Guarda tu Habilidad 3 lateral para esquivar su Barrigazo (3), y activa tu Habilidad 2 al iniciar el all-in para evitar que su Tonel (4) te empuje si lo tira desde el borde.',
    },
    skills: {
      1: {
        visual: 'Rueda un barril por el suelo que queda quieto brillando rojo antes de explotar en círculo.',
        dodge: 'Sal del círculo rojo de inmediato o bloquéalo desde fuera con tu Habilidad 2.',
      },
      2: {
        visual: 'Bebe del barril reduciendo daño recibido y sus manos brillan naranjas para un básico fuerte.',
        dodge: 'Espera 1.5s a que termine el trago antes de soltar el daño máximo de tu 1 cargada.',
      },
      3: {
        visual: 'Se lanza rápido hacia adelante con el cuerpo hacia una dirección deteniéndose al primer choque.',
        dodge: 'Ponte detrás de un súbdito o usa tu Habilidad 3 lateralmente en el acto para que siga de largo.',
      },
      4: {
        visual: 'Arroja un barril gigante en arco alto que explota en un círculo grande naranja empujando a todos hacia los bordes.',
        dodge: 'Usa tu Habilidad 3 o Destello para cruzar al lado contrario del centro o activa tu Habilidad 2 si Gragas está fuera del círculo.',
      },
    },
  },
};
