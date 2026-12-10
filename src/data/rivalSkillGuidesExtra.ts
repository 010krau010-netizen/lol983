import type { RivalTacticalGuide } from './rivalSkillGuidesCore';

export const RIVAL_GUIDES_EXTRA: Record<string, RivalTacticalGuide> = {
  aatrox: {
    movement: {
      wavePosition:
        'Párate a distancia media fuera de sus primeros dos cortes (1). En cuanto falle o gaste la 3.ª carga de su 1, camina encima para castigarlo.',
      footwork:
        'El secreto es moverte HACIA ADENTRO (pegándote a su cuerpo) en los cortes 1 y 2 para que no te golpee la punta roja, y lateralmente en el 3.º círculo.',
      mistFootwork:
        'Usa tu Habilidad 3 hacia su pecho para anular las puntas de su 1, y guarda la 2 para ganar Armadura o salir de su cadena (2) si Aatrox está fuera.',
    },
    skills: {
      1: {
        visual: 'Tres tajos gigantes con marcas rojas brillantes en las puntas (1.º rectángulo, 2.º trapecio, 3.º círculo).',
        dodge: 'Entra pegada a su cuerpo con tu Habilidad 3 en el 1.º y 2.º tajo; retrocede o sal lateralmente en el 3.º círculo.',
      },
      2: {
        visual: 'Dispara una cadena infernal recta que dibuja un rectángulo rojo en el piso bajo tus pies.',
        dodge: 'Camina en perpendicular hacia el borde más cercano (siempre a un lado, nunca hacia atrás) para romper la cadena antes de 1.5s.',
      },
      3: {
        visual: 'Deslizamiento corto que usa mientras sostiene la espada en el aire para mover la punta de su 1.',
        dodge: 'Cuando veas que usa su 3 para acercar un tajo, responde al instante con tu Habilidad 3 pegándote a él.',
      },
      4: {
        visual: 'Despliega alas oscuras rojas gigantes, ruge y corre mucho más rápido curándose al pegar.',
        dodge: 'No pelees sin Corta-curas o Ignición; mueve el duelo en círculo alrededor suyo para evitar las puntas mientras lo derrites.',
      },
    },
  },
  ambessa: {
    movement: {
      wavePosition:
        'Pelea cerca de tus súbditos cuerpo a cuerpo y no sueltes tu Habilidad 1 cargada justo después de que use una habilidad (porque hará un dash gratis).',
      footwork:
        'Camina en zigzag lateral constante en rango medio; observa la línea recta en el piso cuando cargue su 4 (Ulti) para salir de lado.',
      mistFootwork:
        'Activa tu Habilidad 2 en el choque cercano para tener Armadura extra y anular el lanzamiento de su 4 si está fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Un tajo curvo en media luna y luego un tajo recto brillante dorado/rojo.',
        dodge: 'Camina en dirección contraria al arco o usa tu Habilidad 3 lateral tras su primer golpe.',
      },
      2: {
        visual: 'Un escudo rojo/dorado la envuelve brevemente y estalla en un anillo alrededor.',
        dodge: 'Espera medio segundo a que pase el estallido del escudo antes de descargar tus 4 cargas de la 1.',
      },
      3: {
        visual: 'Gira con sus armas dibujando un círculo de corte alrededor suyo.',
        dodge: 'Mantén una mínima separación hasta que termine el giro si estás baja de vida.',
      },
      4: {
        visual: 'Se agacha brillando dorado y marca una línea recta en el suelo antes de volar detrás del objetivo.',
        dodge: 'En cuanto veas la línea en el piso, sal lateralmente con tu Habilidad 3 o bloquéala con tu Habilidad 2 estando fuera.',
      },
    },
  },
  amumu: {
    movement: {
      wavePosition:
        'Mantén siempre un súbdito aliado entre Amumu y tú para bloquear sus dos cargas de venda (1).',
      footwork:
        'Si logra fallar una venda lateralmente, camina de frente pegada a tus súbditos para obligarlo a gastar la segunda carga o perder el farm.',
      mistFootwork:
        'Activa tu Habilidad 2 al avanzar en el borde para ignorar sus vendas (1) si está fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Lanza una venda blanca larga en línea recta desde su mano.',
        dodge: 'Escóndete detrás de cualquier súbdito, sal con tu Habilidad 3 lateral o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Un charco azul brillante de lágrimas gira continuamente alrededor de sus pies.',
        dodge: 'No es necesario esquivarlo: tu daño verdadero de la 1 lo mata mucho más rápido de lo que quema su llanto.',
      },
      3: {
        visual: 'Estalla un pequeño círculo gris/azul alrededor suyo cuando lo golpean.',
        dodge: 'El daño físico se reduce, pero tu daño mágico y verdadero de la 1 pasa completo.',
      },
      4: {
        visual: 'Aparecen vendajes y runas verdes enormes en un círculo gigante instantáneo alrededor de Amumu.',
        dodge: 'Sal del círculo si amaga entrar con Destello o aguántalo con Botas de Mercurio + Perseverancia y derrítelo.',
      },
    },
  },
  camille: {
    movement: {
      wavePosition:
        'Aléjate de las paredes laterales de la calle central cuando Camille esté cerca para que no pueda enganchar su 3 rápido.',
      footwork:
        'Camina hacia ADENTRO (pegada a su cuerpo) si carga su barrido (2) de pierna, porque la punta exterior es la que ralentiza y la cura.',
      mistFootwork:
        'Usa tu Habilidad 3 lateral para esquivar su patada desde la pared (3) y activa tu 2 para ganar Armadura cuando choque contigo.',
    },
    skills: {
      1: {
        visual: 'Su pierna brilla naranja/blanco; tras 1.5s vuelve a brillar blanco intenso para dar el golpe de daño verdadero.',
        dodge: 'Retrocede 1 segundo cuando su pierna brille blanco intenso o mitiga el intercambio con tu Habilidad 2.',
      },
      2: {
        visual: 'Dibuja un cono grande delante de ella con el borde exterior brillante antes de barrer.',
        dodge: 'Camina o salta con tu Habilidad 3 HACIA ADENTRO de su cuerpo o hacia atrás fuera del cono.',
      },
      3: {
        visual: 'Dispara ganchos hacia una pared cercana, vuela hacia el muro y luego se lanza recto hacia ti.',
        dodge: 'Apenas se pegue a la pared, usa tu Habilidad 3 en ángulo de 90° para que no te choque.',
      },
      4: {
        visual: 'Salta por el aire y crea una jaula hexagonal azul brillante en el suelo de la que no puedes salir.',
        dodge: 'No gastes tu 3 ni Destello para salir de la jaula: quédate peleando dentro con tu 2 + 1 cargada porque Gwen gana en espacio cerrado.',
      },
    },
  },
  darius: {
    movement: {
      wavePosition:
        'Respeta la zona frontal de la oleada en niveles 1-4 si te intenta agarrar. No pelees trades de 5+ segundos al inicio sin botas.',
      footwork:
        'Apenas veas que Darius levanta el hacha formando un círculo alrededor suyo (su 1), camina o salta HACIA ADENTRO pegada a su pecho: el mango casi no hace daño ni lo cura.',
      mistFootwork:
        'Guarda tu Habilidad 3 para entrar al mango de su hacha (1) o esquivar su gancho (3), y activa la 2 al inicio del choque por la Armadura.',
    },
    skills: {
      1: {
        visual: 'Levanta el hacha girando y aparece un anillo circular grande rojo/negro a su alrededor durante 0.75s.',
        dodge: 'Salta HACIA ADENTRO con tu Habilidad 3 pegándote a su cuerpo (en el centro no te da el filo ni se cura) o sal del anillo.',
      },
      2: {
        visual: 'El filo de su hacha brilla rojo para darte un golpe lento y fuerte.',
        dodge: 'Es básico mejorado: contesta con tu 1 de 4 cargas apenas se acerque.',
      },
      3: {
        visual: 'Da un hachazo en cono corto hacia atrás jalando a todo lo que esté enfrente.',
        dodge: 'Mantente en el borde máximo de ese cono dando pasos cortos atrás/adelante para hacerlo fallar.',
      },
      4: {
        visual: 'Salta al aire y cae con un hachazo vertical de daño verdadero (brilla más fuerte cuantas más marcas de sangrado tengas).',
        dodge: 'Usa Zhonya (Estasis) en el aire si estás con 5 marcas y poca vida, o mátalo antes con tu daño verdadero.',
      },
    },
  },
  drmundo: {
    movement: {
      wavePosition:
        'Mantén siempre un súbdito aliado entre Dr. Mundo y tú para bloquear sus cuchillos (1) desde lejos.',
      footwork:
        'Si cae un frasco de inmunidad gris/morado de su pasiva al suelo, pisa el frasco antes que él si es seguro para negarle curación y cooldown.',
      mistFootwork:
        'Enciende tu Habilidad 2 en el borde para anular sus cuchillos a rango; como casi no tiene CC, tu 1 con 4 cargas lo derrite con Corta-curas.',
    },
    skills: {
      1: {
        visual: 'Lanza una cuchilla giratoria en línea recta que quita porcentaje de vida actual.',
        dodge: 'Quédate detrás de tus súbditos, camina lateral o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Un halo eléctrico azul gira alrededor suyo durante 3s y luego explota curándolo.',
        dodge: 'Aléjate medio segundo de su explosión final o mantenlo cortado con Ignición / Morellonomicón.',
      },
      3: {
        visual: 'Su brazo brilla y pega un cabezazo fuerte que empuja un súbdito en línea recta.',
        dodge: 'No te pares en línea detrás de súbditos con muy poca vida.',
      },
      4: {
        visual: 'Se vuelve gigante con aura verde brillante ganando velocidad y curación masiva por segundo.',
        dodge: 'Tírale Ignición al instante y descarga tu 1 + 4 completas porque tu daño porcentual supera su curación.',
      },
    },
  },
  fiora: {
    movement: {
      wavePosition:
        'Cuando una marca vital (semicírculo dorado) aparezca en tu lado frontal mirando hacia Fiora, camina rápido hacia atrás fuera de pantalla para reiniciar la marca hacia tu espalda.',
      footwork:
        'Al pelear cerca, camina pegando tu lado con marca vital contra una pared o mueve tu ángulo en círculo para que no pueda reventar las 4 marcas de su 4 (Ulti).',
      mistFootwork:
        'NO lances tu 1 de 4 cargas ni tu 4 de golpe cuando Fiora tenga su Réplica (2) lista: amaga un básico para que la gaste al aire y luego suelta tu 1.',
    },
    skills: {
      1: {
        visual: 'Estocada rápida en línea recta apuntando siempre a tu marca vital brillante.',
        dodge: 'Protege el lado donde tengas la marca vital dorada manteniéndolo hacia atrás.',
      },
      2: {
        visual: 'Se queda quieta 0.75s en guardia dorada volviéndose inmune a todo daño y luego dispara una línea recta que ralentiza.',
        dodge: 'Si la ves brillar dorada, deja de lanzar tu 1/4 y da un paso lateral para esquivar el rayo de vuelta.',
      },
      3: {
        visual: 'Su espada brilla para pegar dos golpes rápidos (el 2.º es crítico garantizado).',
        dodge: 'Activa tu Habilidad 2 para ganar Armadura extra y aguantar esos dos golpes.',
      },
      4: {
        visual: 'Aparecen 4 marcas vitales brillantes en los 4 lados de tu campeón durante 8 segundos.',
        dodge: 'Pega el último lado de la marca contra un muro o usa Zhonya (Estasis)/Habilidad 3 para que no complete las 4 curándose.',
      },
    },
  },
  garen: {
    movement: {
      wavePosition:
        'Párate delante de la oleada para golpearlo con básicos o la 1 cada pocos segundos y cortar su regeneración pasiva.',
      footwork:
        'Cuando Garen active su velocidad (1) y corra recto hacia ti con la espada brillando azul/dorada, camina atrás o usa tu Habilidad 3 lateral para que no te silencie cerca de su torre.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando choque contigo girando (3) para ganar Armadura, y guarda tu 1 cargada hasta que se apague su escudo (2).',
    },
    skills: {
      1: {
        visual: 'Se quita ralentizaciones, corre rápido y su espada brilla dorada en alto para silenciarte.',
        dodge: 'Retrocede con tu Habilidad 3 mientras corre hacia ti o espera el golpe teniendo tu 1 ya cargada.',
      },
      2: {
        visual: 'Un escudo blanco/dorado breve lo rodea reduciendo muchísimo daño recibido al inicio.',
        dodge: 'Espera 1.5 segundos a que pase el escudo inicial antes de soltar tu 1 de 4 cargas.',
      },
      3: {
        visual: 'Gira sin parar haciendo un torbellino circular de espada alrededor suyo.',
        dodge: 'Mantente en el borde de tu Habilidad 1 o sal del círculo con tu 3 si estás baja.',
      },
      4: {
        visual: 'Salta corto y cae una espada gigante de luz dorada desde el cielo (daño verdadero por vida faltante).',
        dodge: 'No pelees por debajo del 30% de vida frente a él sin Zhonya (Estasis) o ventaja de daño.',
      },
    },
  },
  gnar: {
    movement: {
      wavePosition:
        'Vigila su barra amarilla/roja de furia: cuando esté cerca de 100%, aléjate inmediatamente de cualquier pared de la calle central.',
      footwork:
        'Contra Mini Gnar, camina perpendicular al regreso de su bumerán (1) y entra con todo apenas vuelva a ser Mini con furia en 0.',
      mistFootwork:
        'Usa tu Habilidad 2 en el borde delantero contra Mini Gnar para bloquear su bumerán y sus básicos a distancia.',
    },
    skills: {
      1: {
        visual: 'Mini: bumerán blanco curvo que va y vuelve recto. Mega: roca gigante lenta en línea.',
        dodge: 'Camina hacia un costado (no hacia atrás en la línea de regreso) o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Mini: aros amarillos bajo tus pies cada 3 golpes. Mega: levanta ambos brazos y azota un rectángulo corto que aturde.',
        dodge: 'Contra Mega Gnar, camina a su espalda con tu Habilidad 3 apenas levante los brazos.',
      },
      3: {
        visual: 'Mini: salto corto rápido que rebota sobre súbditos. Mega: salto pesado en círculo.',
        dodge: 'Espera a que gaste este salto antes de soltar tu 4 (1.ª aguja) para cazarlo.',
      },
      4: {
        visual: 'Mega Gnar ruge y empuja todo en círculo a su alrededor (si chocas contra un muro quedas aturdida).',
        dodge: 'Pelea siempre en el centro abierto de la calle central, lejos de los muros laterales.',
      },
    },
  },
  hecarim: {
    movement: {
      wavePosition:
        'Nunca empujes la línea sin visión en los arbustos laterales: Hecarim entra a máxima velocidad desde el río.',
      footwork:
        'Cuando venga cargando en amarillo/azul con su 3 para patearte hacia atrás, usa tu Habilidad 3 lateral o colócate de modo que no te empuje hacia su torre.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando choque contigo por la Armadura extra y sal del camino de los jinetes fantasmas de su 4 (Ulti) lateralmente.',
    },
    skills: {
      1: {
        visual: 'Giro rápido de alabarda en círculo pequeño a su alrededor.',
        dodge: 'Es parte de su duelo melee; tu daño verdadero y curación ganan trades largos.',
      },
      2: {
        visual: 'Círculo verde brillante en el suelo que lo cura con todo daño recibido cerca.',
        dodge: 'Corta su curación con Ignición y sal de su 2 con tu Habilidad 1 cargada.',
      },
      3: {
        visual: 'Corre con estela dorada ganando velocidad hasta patearte en la dirección que mira.',
        dodge: 'Aléjate de la espalda hacia su torre para que no pueda patearte debajo.',
      },
      4: {
        visual: 'Invoca jinetes espectrales que cabalgan en línea ancha y terminan en un círculo de Miedo.',
        dodge: 'Sal del círculo final lateralmente con tu Habilidad 3 o Destello apenas veas los jinetes.',
      },
    },
  },
  jarvaniv: {
    movement: {
      wavePosition:
        'Quédate a un lado de la línea con visión en un arbusto y guarda siempre tu Habilidad 3 cuando Jarvan esté en tu pantalla.',
      footwork:
        'Apenas veas caer un estandarte brillante en el piso cerca de ti (su 3), camina o salta en ángulo de 90° al instante porque viene su lanza (1) encima.',
      mistFootwork:
        'Reserva tu Habilidad 3 para saltar FUERA del cráter de su 4 (Ulti) y activa tu Habilidad 2 en el choque para tener más Armadura.',
    },
    skills: {
      1: {
        visual: 'Estocada larga recta con su lanza (si toca su estandarte, Jarvan vuela levantándote).',
        dodge: 'Esquiva la línea entre Jarvan y su estandarte dando un paso lateral o con tu Habilidad 3.',
      },
      2: {
        visual: 'Onda circular dorada que ralentiza y le da escudo.',
        dodge: 'Mantente en movimiento hacia su espalda para rematarlo con tu 1.',
      },
      3: {
        visual: 'Clava una bandera dorada del cielo en el punto objetivo.',
        dodge: 'La bandera marca hacia dónde volará: muévete perpendicular al instante.',
      },
      4: {
        visual: 'Salta encima tuyo creando un cráter circular de muros de piedra alrededor.',
        dodge: 'Usa tu Habilidad 3 para cruzar la pared de piedra hacia afuera o quédate dentro peleando con tu 2 + 1 cargada si tiene poca vida.',
      },
    },
  },
  jax: {
    movement: {
      wavePosition:
        'Pelea firme cuando su helicóptero de esquiva (3) esté en enfriamiento; retrocede en cuanto comience a girar el farol sobre su cabeza.',
      footwork:
        'Camina hacia atrás o usa tu Habilidad 3 justo al segundo 1.8 de su giro para quedar fuera del círculo de aturdimiento cuando explote.',
      mistFootwork:
        'Recuerda: aunque su giro (3) esquiva tus básicos, NO esquiva el daño mágico/verdadero de tu Habilidad 1 ni tus agujas de la 4. Activa tu Habilidad 2 para ganar Armadura y RM.',
    },
    skills: {
      1: {
        visual: 'Salta por el aire directo sobre ti o un súbdito.',
        dodge: 'Apenas caiga cerca, prepárate para responder con tu 1 cargada apenas termine su esquiva.',
      },
      2: {
        visual: 'Su farol brilla azul/dorado para pegar un golpe mágico fuerte.',
        dodge: 'Activa tu Habilidad 2 para sumar RM y Armadura contra su daño híbrido.',
      },
      3: {
        visual: 'Gira su farol encima de la cabeza en un círculo brillante durante ~2 segundos antes de aturdir alrededor.',
        dodge: 'No le des básicos mientras gira: camina o usa tu Habilidad 3 para salir del círculo antes de que cierre y pégale con tu 1 + 4.',
      },
      4: {
        visual: 'Onda circular dorada a su alrededor que le da mucha Armadura y Resistencia Mágica.',
        dodge: 'Tu daño verdadero del centro de la Habilidad 1 ignora por completo todas esas resistencias.',
      },
    },
  },
  leesin: {
    movement: {
      wavePosition:
        'Colócate detrás de tus súbditos cuerpo a cuerpo en todo momento para bloquear su Onda Sónica (1).',
      footwork:
        'Si te marca con la 1 (verás el icono sobre tu cabeza), no corras en línea recta hacia tu torre sin cuidado: prepárate para usar tu Habilidad 3 o Destello lateral en su vuelo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde para anular la Onda Sónica (1) desde lejos y nunca pelees dándole la espalda hacia tu propia torre si puede patearte con su 4.',
    },
    skills: {
      1: {
        visual: 'Dispara una onda de energía celeste rápida en línea recta.',
        dodge: 'Tápala con un súbdito, sal de lado o bloquéala con tu Habilidad 2 estando Lee Sin fuera.',
      },
      2: {
        visual: 'Se desliza rápido hacia cualquier punto/súbdito ganando un escudo blanco.',
        dodge: 'No sueltes tu 1 cargada justo cuando esté deslizando; espera a que aterrice.',
      },
      3: {
        visual: 'Golpea el suelo creando un círculo naranja alrededor que revela y ralentiza.',
        dodge: 'Responde en ese rango con tu 1 cargada y básicos.',
      },
      4: {
        visual: 'Patada cuerpo a cuerpo potente que te lanza muy lejos hacia atrás en línea recta.',
        dodge: 'No te pares cerca de su espalda hacia su torre; usa Zhonya (Estasis) si intenta colarse por detrás con Destello.',
      },
    },
  },
  maokai: {
    movement: {
      wavePosition:
        'Aléjate de los arbustos laterales (donde sus retoños hacen más daño y duran más) y juega por el centro limpio de la oleada.',
      footwork:
        'Si lanza su retoño (3) a un arbusto o hacia ti, camina alejándote de los arbustos para que la planta pequeña no te alcance ni explote encima.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando veas venir la pared ancha de raíces de su 4 (Ulti) desde lejos para pasar intacta si Maokai está fuera del borde.',
    },
    skills: {
      1: {
        visual: 'Golpea el suelo lanzando una onda corta frontal de madera verde que empuja.',
        dodge: 'Pelea ligeramente a un costado de su frente con tu 3 y derrítelo con tu 1.',
      },
      2: {
        visual: 'Se convierte en raíces subterráneas viajando directo hacia ti (intocable) e inmovilizando.',
        dodge: 'No gastes tu 1 mientras viaja bajo tierra; suéltasela apenas emerja a tu lado.',
      },
      3: {
        visual: 'Arroja un pequeño brote verde que camina persiguiendo al acercarte y explota.',
        dodge: 'Camina lejos del arbusto o deja que explote sobre un súbdito antes de entrar.',
      },
      4: {
        visual: 'Avanza una pared enorme de raíces lentas por toda la calle central.',
        dodge: 'Sal lateralmente buscando un hueco entre las raíces, usa tu Habilidad 3 o bloquéala con tu Habilidad 2 estando fuera.',
      },
    },
  },
  mordekaiser: {
    movement: {
      wavePosition:
        'Pelea rodeado de tus súbditos para que su mazo (1) pegue daño normal (pega muchísimo más si te golpea completamente aislada).',
      footwork:
        'Camina en círculo pegada a él o usa tu Habilidad 3 lateral apenas levante el mazo (1) o dibuje la mano verde en el suelo (3).',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde para ganar RM contra su pasiva y evitar su garra (3) si está fuera. En su Reino de la Muerte (4), usa Zhonya (Estasis) o tu 1 cargada para ganar dentro.',
    },
    skills: {
      1: {
        visual: 'Levanta la maza y dibuja un rectángulo verde oscuro en el piso frente a él durante ~0.5s.',
        dodge: 'Sal de lado del rectángulo con paso lateral o tu Habilidad 3.',
      },
      2: {
        visual: 'Genera un escudo verde grande que puede volver a presionar para curarse.',
        dodge: 'Tu daño verdadero de la 1 rompe rápido ese escudo; no dejes que te estire el trade sin Corta-curas.',
      },
      3: {
        visual: 'Dibuja un rectángulo alargado verde con una garra en el suelo que jala hacia atrás.',
        dodge: 'Camina perpendicular (de lado) apenas aparezca el rectángulo en el piso.',
      },
      4: {
        visual: 'Te apunta y tras un instante te encierra en un círculo oscuro 1v1 durante 7 segundos.',
        dodge: 'En Wild Rift tu Habilidad 2 no cancela el reino si entra, pero Gwen con 2 + 1 cargada suele ganarle dentro si esquivas su mazo (1).',
      },
    },
  },
  nasus: {
    movement: {
      wavePosition:
        'Desde nivel 1 párate delante de los súbditos moribundos y castiga cada intento de dar el último golpe con tu 1.',
      footwork:
        'Nunca te quedes quieta encima de su círculo negro de fuego espiritual (3) porque te reduce armadura y daña continuo.',
      mistFootwork:
        'Si Nasus te aplica su ralentización fuerte (2) desde lejos estando fuera de tu círculo, tu Habilidad 2 puede bloquearla si la pulsas antes; en el all-in úsala por Armadura/RM.',
    },
    skills: {
      1: {
        visual: 'Su bastón brilla morado/dorado y golpea con un bastonazo pesado.',
        dodge: 'Pelea largo con tus 4 cargas de la 1 y corta su curación con Ignición.',
      },
      2: {
        visual: 'Aparece una maldición morada bajo tus pies que te vuelve cada segundo más lenta.',
        dodge: 'Usa tu Habilidad 3 para recortar distancia o activar tu 2 justo antes si está lejos.',
      },
      3: {
        visual: 'Un círculo morado oscuro grande arde en el suelo bajo tus pies.',
        dodge: 'Mueve el intercambio hacia afuera del círculo morado.',
      },
      4: {
        visual: 'Crece de tamaño con un aura de arena dorada girando alrededor suyo.',
        dodge: 'Tu daño porcentual pasivo y daño verdadero de la 1 ignoran la vida extra y armadura de su 4.',
      },
    },
  },
  nunu: {
    movement: {
      wavePosition:
        'Párate a los lados de la oleada para evitar que te atropelle con la bola gigante (2) mientras limpia los súbditos.',
      footwork:
        'Cuando lo veas venir empujando la bola gigante de nieve (2) por la línea, camina o salta con tu Habilidad 3 en ángulo de 90° justo antes de que choque contigo.',
      mistFootwork:
        'Enciende tu Habilidad 2 en el borde cuando lance la bola de nieve (2) desde fuera o cuando tire sus bolitas (3) para frenar su inmovilización.',
    },
    skills: {
      1: {
        visual: 'Mordida cuerpo a cuerpo de Willump que lo cura muchísimo en súbditos o campeones.',
        dodge: 'Compra Orbe del Olvido si molesta su curación en línea y castígalo tras morder.',
      },
      2: {
        visual: 'Empuja una bola de nieve gigante que crece en línea recta.',
        dodge: 'Sal de la trayectoria con un paso perpendicular o tu Habilidad 3 (la bola no puede girar cerrado).',
      },
      3: {
        visual: 'Dispara ráfagas de bolitas blancas y marca un círculo azul bajo ti que inmoviliza tras ~2s.',
        dodge: 'Usa tu Habilidad 3 para salir de su alcance antes de que cierre el círculo azul.',
      },
      4: {
        visual: 'Aparece un enorme círculo helado alrededor de Nunu que se carga durante ~3 segundos antes de explotar.',
        dodge: 'Sal del círculo gigante caminando o con tu Habilidad 3 antes de que termine la carga.',
      },
    },
  },
  olaf: {
    movement: {
      wavePosition:
        'No pelees cuerpo a cuerpo nivel 1-3 contra Olaf: quédate detrás de tus súbditos y espera a nivel 5 + Punteras de Acero Revestidas o Corta-curas.',
      footwork:
        'Cada vez que tire su hacha (1) al suelo, camina lateralmente para esquivarla y NO te quedes parado al lado del hacha caída (porque si la recoge le reinicia el cooldown).',
      mistFootwork:
        'Activa tu Habilidad 2 para ganar Armadura contra su daño físico o bloquear el hacha desde fuera. Con su 4 (Ulti) activa sigue siendo inmune al CC, no a tu daño verdadero.',
    },
    skills: {
      1: {
        visual: 'Arroja un hacha girando en línea recta que queda clavada brillando en el suelo.',
        dodge: 'Da un paso lateral al lanzamiento y mantén el duelo lejos de donde cayó clavada el hacha.',
      },
      2: {
        visual: 'Ruge ganando escudo blanco y muchísima velocidad de ataque.',
        dodge: 'Usa Ignición para cortar su curación en pelea cuando tenga poca vida.',
      },
      3: {
        visual: 'Cae un rayo rojo del cielo en un golpe corto de daño verdadero.',
        dodge: 'Tu 1 cargada + 4 superan su intercambio si ya compraste Punteras de Acero Revestidas + Corta-curas.',
      },
      4: {
        visual: 'Se vuelve brillante rojo/dorado perdiendo sus resistencias pero volviéndose inmune a cualquier CC.',
        dodge: 'Como Gwen casi no depende de CC, simplemente muévete en círculo y derrítelo aprovechando que pierde Armadura/RM al activar su 4.',
      },
    },
  },
  ornn: {
    movement: {
      wavePosition:
        'Mantente completamente alejada de las paredes y de los pilares de roca que Ornn deja clavados en el suelo.',
      footwork:
        'Cuando Ornn escupa fuego caminando hacia adelante (2), sal a un costado antes de que termine el aliento para que no te aplique el golpe final quebradizo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero si invoca el carnero gigante (4) desde lejos; si Ornn está fuera del círculo, el carnero pasa sin levantarte.',
    },
    skills: {
      1: {
        visual: 'Abre una grieta recta que levanta un pilar de piedra al final.',
        dodge: 'Aléjate de inmediato del pilar de piedra para que no pueda estrellarse contra él con su 3.',
      },
      2: {
        visual: 'Camina lento escupiendo un cono grande de fuego y te deja una marca amarilla brillante.',
        dodge: 'Camina rodeando su espalda con tu Habilidad 3 para evitar la última llama y el golpe.',
      },
      3: {
        visual: 'Embiste en línea recta; si choca con un muro o su pilar levanta en círculo grande.',
        dodge: 'Sal lateralmente con tu Habilidad 3 y nunca te quedes junto a su pilar ni muros.',
      },
      4: {
        visual: 'Suena un cuerno y un carnero gigante de fuego viene lento hacia él, que luego golpea de vuelta hacia ti.',
        dodge: 'Usa tu Habilidad 3 perpendicular al segundo cabezazo o anúlalo con tu Habilidad 2 si Ornn está fuera.',
      },
    },
  },
  poppy: {
    movement: {
      wavePosition:
        '¡Regla #1 contra Poppy!: NUNCA uses tu Habilidad 3 (Salto) cerca de ella cuando tenga su círculo verde/dorado girando alrededor (su 2), porque te corta el salto y te aturde.',
      footwork:
        'Mantente siempre en el centro abierto de la calle central, lejos de cualquier pared donde pueda estrellarte con su placaje (3), y pisa su escudo redondo del suelo si es seguro.',
      mistFootwork:
        'Espera a que gaste su barrera anti-dash (2) antes de usar tu Habilidad 3; acércate caminando dentro de tu Habilidad 2.',
    },
    skills: {
      1: {
        visual: 'Golpea el suelo dejando un rectángulo que explota por segunda vez tras 1 segundo.',
        dodge: 'Camina fuera del rectángulo tras el primer golpe para evitar la segunda explosión fuerte.',
      },
      2: {
        visual: 'Un círculo dorado con alas gira alrededor de Poppy durante 2 segundos.',
        dodge: 'NO uses tu Habilidad 3 dentro de ese círculo: quédate pegando básicos + 1 cargada hasta que desaparezca.',
      },
      3: {
        visual: 'Embiste directo hacia ti empujándote hacia atrás (si chocas contra un muro te aturde).',
        dodge: 'Pelea lejos de las paredes y torres para que solo te empuje sin aturdirte.',
      },
      4: {
        visual: 'Carga el martillo girándolo y golpea el suelo creando una línea de géiseres que mandan volando hacia tu base.',
        dodge: 'Camina lateralmente cuando cargue el martillo o usa tu Habilidad 2 si está fuera del borde.',
      },
    },
  },
  rammus: {
    movement: {
      wavePosition:
        'Presiona la oleada tranquilo: Rammus no puede matarte en 1v1 si no te suicidas pegándole básicos durante su postura defensiva.',
      footwork:
        'Cuando venga rodando muy rápido en bola (1), mantén súbditos delante de ti para frenarlo o usa tu Habilidad 3 lateral cuando salte con su 4.',
      mistFootwork:
        'Durante su caparazón con pinchos (2), deja de dar básicos y castígalo con tu Habilidad 1 de 4 cargas (el daño verdadero ignora sus 300 de Armadura).',
    },
    skills: {
      1: {
        visual: 'Se enrolla en una bola girando muy rápido por la línea.',
        dodge: 'Pon un súbdito delante para que choque contra el súbdito y no te derribe.',
      },
      2: {
        visual: 'Saca pinchos naranjas en la espalda moviéndose lento con armadura enorme.',
        dodge: 'Para de dar básicos rápidos y usa tu 1 cargada de daño verdadero que atraviesa su caparazón.',
      },
      3: {
        visual: 'Te provoca cuerpo a cuerpo obligándote a darle básicos.',
        dodge: 'Activa tu Habilidad 2 justo antes para ganar Armadura/RM y mitigar el rebote de sus pinchos.',
      },
      4: {
        visual: 'Salta por los aires dejando un círculo rojo sísmico donde cae golpeando.',
        dodge: 'Usa tu Habilidad 3 lateralmente en cuanto salte para salir del círculo.',
      },
    },
  },
  renekton: {
    movement: {
      wavePosition:
        'Vigila su barra roja debajo de la vida: cuando supere el 50% (barra roja brillante), retrocede de su rango de doble salto.',
      footwork:
        'Camina hacia los costados para que no pueda usar tus súbditos como trampolín gratis de su 3 (Cortar y Trocear).',
      mistFootwork:
        'Activa tu Habilidad 2 apenas veas que entra sobre ti con su dash para sumar Armadura antes de que conecte su aturdimiento (2).',
    },
    skills: {
      1: {
        visual: 'Gira con la cuchilla en un círculo rojo alrededor suyo curándose según cuántos objetivos golpee.',
        dodge: 'No pelees dentro de tus súbditos cuando tenga furia roja; compra Orbe del Olvido.',
      },
      2: {
        visual: 'Sus armas brillan verdes/rojas y te da 2 o 3 golpes rápidos aturdiéndote.',
        dodge: 'Pre-activa tu Habilidad 2 para tener Armadura extra cuando entre.',
      },
      3: {
        visual: 'Deslizamiento recto rápido (si golpea algo puede hacer un segundo dash).',
        dodge: 'No te pares en línea recta detrás de tus súbditos para no regalarle entrada gratis.',
      },
      4: {
        visual: 'Crece mucho de tamaño rodeado de una tormenta de arena oscura.',
        dodge: 'Tu daño porcentual y verdadero de la 1 superan su vida extra a partir de nivel 5 + 1 ítem.',
      },
    },
  },
  riven: {
    movement: {
      wavePosition:
        'En nivel 1-3 respeta sus 3 saltos de espada (1): si gasta sus 3 saltos para acercarse o limpiar la oleada, tienes 8 segundos libres.',
      footwork:
        'Camina hacia atrás o lateral al ver su tercer salto aéreo para que no te levante, y contesta en cuanto toque el suelo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el choque para ganar Armadura, y guarda tu Habilidad 3 lateral para esquivar el abanico verde de su 4 (Ulti) cuando estés baja de vida.',
    },
    skills: {
      1: {
        visual: 'Tres saltos cortos con cortes en arco (el 3.º salta por el aire levantando en círculo).',
        dodge: 'Usa tu Habilidad 3 hacia atrás/lado en su 3.º salto para evitar el levantamiento.',
      },
      2: {
        visual: 'Estallido instantáneo azul/blanco pequeño alrededor suyo que aturde.',
        dodge: 'Compra Punteras de Acero Revestidas + Perseverancia para salir casi al instante y devolver todo el combo.',
      },
      3: {
        visual: 'Deslizamiento corto que le da un escudo blanco.',
        dodge: 'No sueltes tu 1 cargada contra su escudo; espera 1.5s o pégale básicos primero.',
      },
      4: {
        visual: 'Su espada crece enorme verde brillante y al reactivar lanza 3 ondas de viento en cono.',
        dodge: 'Usa tu Habilidad 3 perpendicular para esquivar la onda ejecutante o bloquéala con tu Habilidad 2 si Riven está fuera.',
      },
    },
  },
  rumble: {
    movement: {
      wavePosition:
        'No pelees de frente cuando su barra de calor esté en rojo (sobrecalentado) ni te quedes parada dentro del rastro de fuego de su 4.',
      footwork:
        'Cuando active su lanzallamas (1), camina hacia su espalda o fuera del cono frontal. Coloca súbditos delante para frenar sus arpones (3).',
      mistFootwork:
        'Enciende tu Habilidad 2 en el borde delantero para bloquear sus arpones (3) y evitar la caída de su 4 (Ulti) si está fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Cono ancho de llamas naranjas/azules delante de su robot durante 3 segundos.',
        dodge: 'Salta por detrás de su espalda con tu Habilidad 3 o sal del cono hasta que se apague.',
      },
      2: {
        visual: 'Escudo rápido y velocidad de movimiento extra.',
        dodge: 'Espera a que se acabe su velocidad antes de soltar tu 1.',
      },
      3: {
        visual: 'Dispara dos arpones eléctricos finos en línea recta que ralentizan mucho.',
        dodge: 'Escóndete detrás de súbditos o anúlalos con tu Habilidad 2.',
      },
      4: {
        visual: 'Lanza una fila larga de cohetes dibujando un camino de fuego ardiente en el suelo.',
        dodge: 'Sal de la alfombra de fuego en perpendicular al instante con tu Habilidad 3.',
      },
    },
  },
  sett: {
    movement: {
      wavePosition:
        '¡Regla clave contra Sett!: Vigila su barra blanca debajo de la vida (Valor). Cuando esté llena y brille amarilla, prepárate para esquivar su puñetazo central.',
      footwork:
        'Nunca pelees de cara justo frente a tus súbditos porque su 3 te aturde si agarra algo a ambos lados. Muévete a su espalda en cuanto cargue su golpe (2).',
      mistFootwork:
        'Guarda tu Habilidad 3 para cruzar DETRÁS de la espalda de Sett justo cuando cargue su golpe grande (2): el centro hace daño verdadero brutal, pero los costados y la espalda casi no pegan.',
    },
    skills: {
      1: {
        visual: 'Corre rápido hacia ti con ambos puños brillando naranja para pegar dos golpes.',
        dodge: 'Contesta con tu 1 de 4 cargas y muévete en círculo alrededor suyo.',
      },
      2: {
        visual: 'Se planta quieto cargando un cono gigante con una línea central brillante amarilla/blanca durante ~0.75s.',
        dodge: 'Salta DETRÁS de su espalda o completamente a un lado de la línea central con tu Habilidad 3.',
      },
      3: {
        visual: 'Atrae hacia sí lo que esté a su izquierda y derecha en dos rectángulos cortos.',
        dodge: 'No quedes alineada con tus súbditos al lado contrario de Sett para no ser aturdida.',
      },
      4: {
        visual: 'Te agarra por el aire y te azota hacia adelante creando un cráter en el piso.',
        dodge: 'Si estás frente a su torre, evita pegarte demasiado para que no te estrelle adentro.',
      },
    },
  },
  shen: {
    movement: {
      wavePosition:
        'Fíjate siempre dónde está su espada flotante brillante en el suelo: no te pares entre la espada y Shen para no darle escudo y daño reforzado.',
      footwork:
        'Si ves que Shen prepara la provocación (3) en línea recta, camina perpendicular o usa tu Habilidad 3 lateral.',
      mistFootwork:
        'Mientras esté dentro de su círculo azul bloqueador de básicos (2), deja de dar básicos y suelta tu Habilidad 1 cargada + 4 (agujas), que sí lo dañan completo.',
    },
    skills: {
      1: {
        visual: 'Atrae su espada brillante por el suelo hacia su mano.',
        dodge: 'Mantente fuera de la línea entre la espada y él para que la espada no te toque.',
      },
      2: {
        visual: 'Crea un círculo azul en el piso alrededor de su espada que bloquea ataques básicos.',
        dodge: 'Tu Habilidad 1 y tu Habilidad 4 atraviesan ese círculo sin problema.',
      },
      3: {
        visual: 'Embiste rápido en línea recta hacia adelante provocando a quien toque.',
        dodge: 'Camina lateralmente cuando se agache para embestir.',
      },
      4: {
        visual: 'Canaliza un escudo morado enorme sobre un aliado lejano durante 3 segundos.',
        dodge: 'No es ataque en 1v1; si ultea delante de ti, mátalo o córtale su torre en segundos.',
      },
    },
  },
  shyvana: {
    movement: {
      wavePosition:
        'Mantén distancia de su forma dragón al nivel 5+ cuando tenga furia llena, y sepárate de los súbditos para que su bola de fuego no estalle sobre ti.',
      footwork:
        'Al pelear contra Shyvana dragón, sal de inmediato del charco ardiente que deja su bola de fuego (3) moviendo el duelo a un costado limpio.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde para anular la bola de fuego (3) a rango o por la Armadura/RM mixta en el choque.',
    },
    skills: {
      1: {
        visual: 'Doble mordisco rápido cuerpo a cuerpo (en dragón pega en cono).',
        dodge: 'Tu 1 cargada + Hacedor de Grietas ganan los intercambios largos.',
      },
      2: {
        visual: 'Anillo de fuego girando alrededor suyo que la acelera mucho.',
        dodge: 'Usa tu 4 (1.ª aguja) para ralentizarla apenas acelere.',
      },
      3: {
        visual: 'Bola de fuego recta (en dragón explota dejando un círculo ardiendo en el suelo).',
        dodge: 'Esquiva la bola de costado o sal del círculo de fuego apenas caiga.',
      },
      4: {
        visual: 'Se transforma en dragón volando en línea recta arrastrando a todo lo que toca.',
        dodge: 'Usa tu Habilidad 3 lateralmente cuando la veas lanzarse en vuelo.',
      },
    },
  },
  singed: {
    movement: {
      wavePosition:
        '¡Regla #1 contra Singed!: Nunca corras detrás de la espalda de Singed persiguiéndolo por su rastro verde de veneno.',
      footwork:
        'Muévete por los costados limpios o espera a que entre hacia ti para soltarle 1 + 4 sin perseguir su estela.',
      mistFootwork:
        'Si te arroja pegamento (2) desde lejos, tu Habilidad 2 lo anula si está fuera; en melee activa tu 2 por la RM contra su veneno.',
    },
    skills: {
      1: {
        visual: 'Deja una nube continua de humo verde venenoso por donde camina.',
        dodge: 'Nunca persigas su espalda por el humo; pégale por los costados o corta la línea.',
      },
      2: {
        visual: 'Arroja un charco pegajoso gris/verde en el suelo que ralentiza e impide usar saltos.',
        dodge: 'Sal caminando del charco antes de intentar usar tu Habilidad 3.',
      },
      3: {
        visual: 'Te agarra cuerpo a cuerpo y te lanza por encima de su hombro hacia atrás.',
        dodge: 'No te pegues al borde de su torre para que no pueda tirarte bajo disparos.',
      },
      4: {
        visual: 'Bebe una poción verde brillando con humo ganando estadísticas y velocidad.',
        dodge: 'Corta su curación con Ignición y derrítelo con tu daño verdadero.',
      },
    },
  },
  sion: {
    movement: {
      wavePosition:
        'Juega pegada o en ángulo lateral constante: Sion se queda completamente quieto cada vez que carga su hachazo grande (1).',
      footwork:
        'Cuando dibuje el rectángulo gigante rojo de su hacha en el suelo, camina rápido hacia su espalda o salta lateralmente con tu Habilidad 3 antes de que cargue el golpe rojo.',
      mistFootwork:
        'Tu Habilidad 2 bloquea el grito de súbdito lanzado (3) desde fuera. Para su carrera imparable (4), sal lateralmente con tu 3 cuando escuches el cuerno.',
    },
    skills: {
      1: {
        visual: 'Se detiene y llena poco a poco un rectángulo largo rojo/naranja frente a él.',
        dodge: 'Camina hacia su espalda o sal por el costado del rectángulo antes de que la carga llegue al punto rojo de levantamiento.',
      },
      2: {
        visual: 'Escudo blanco grande que tras 3 segundos explota en círculo rojo.',
        dodge: 'Rómpele el escudo rápido con tu 1 de daño verdadero antes de que pueda explotarlo.',
      },
      3: {
        visual: 'Grito corto que patea un súbdito en línea recta muy larga ralentizando.',
        dodge: 'No te pares en línea detrás de tus propios súbditos.',
      },
      4: {
        visual: 'Suena un cuerno fuerte y Sion corre imparable en línea con giro muy abierto.',
        dodge: 'Salta lateralmente con tu Habilidad 3 perpendicular a su carrera.',
      },
    },
  },
  tryndamere: {
    movement: {
      wavePosition:
        'Niveles 1-4 no pelees si su barra de furia roja está llena al 100%, porque te pega varios críticos seguidos gratis.',
      footwork:
        'Cuando Tryndamere lance su grito de burla (2), míralo brevemente de frente si no quieres quedar ralentizada al correr hacia atrás.',
      mistFootwork:
        'En cuanto active su 4 (Ulti inmortal de 5 segundos), enciende tu Habilidad 2 para aguantar con Armadura extra + usa tu Habilidad 3 y Zhonya (Estasis) para hacer tiempo hasta que muera al acabar el segundo 5.',
    },
    skills: {
      1: {
        visual: 'Destello rojo cuando consume toda su barra de furia para curarse.',
        dodge: 'Pelea justo después de que gaste su furia porque pierde su probabilidad de crítico.',
      },
      2: {
        visual: 'Grita generando un icono rojo sobre tu cabeza (solo ralentiza si estás dándole la espalda).',
        dodge: 'Si ya te persigue, alterna un paso lateral o responde cuando expire.',
      },
      3: {
        visual: 'Gira rápido en línea recta atravesando muros y unidades.',
        dodge: 'Guarda tu Habilidad 3 y la 1.ª aguja de tu 4 para mantener distancia cuando use su giro.',
      },
      4: {
        visual: 'Ruge brillando en llamas rojas intensas y su vida no baja de 1 durante 5 segundos.',
        dodge: 'Deja de gastar todo al instante: usa tu 3 para alejarte, Zhonya (Estasis) 2.5s y suelta tu última aguja o Ignición cuando se apaguen las llamas.',
      },
    },
  },
  urgot: {
    movement: {
      wavePosition:
        '¡Truco clave contra Urgot!: Cada una de sus 6 patas tiene una luz naranja de escopeta; si ya explotó la pata de un lado, quédate bailando de ese mismo lado apagado.',
      footwork:
        'Cuando Urgot agache el cuerpo brillando verde para lanzarse en voltereta (3), sal hacia un lado con tu Habilidad 3 para que pase de largo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde cuando dispare su taladro ejecutor (4) desde lejos para anular la marca por completo.',
    },
    skills: {
      1: {
        visual: 'Dispara una carga corrosiva dibujando un círculo verde/naranja rápido en el suelo.',
        dodge: 'Camina saliendo del círculo apenas caiga.',
      },
      2: {
        visual: 'Dispara ametralladora continua caminando lento hacia el objetivo marcado.',
        dodge: 'Mantente en el lado donde sus patas ya están apagadas mientras lo derrites con tu 1.',
      },
      3: {
        visual: 'Se agacha brillando verde/amarillo y embiste corto levantando hacia atrás.',
        dodge: 'Salta lateralmente con tu Habilidad 3 en cuanto se agache.',
      },
      4: {
        visual: 'Dispara un taladro largo verde en línea recta; si te baja del 25% de vida te jala con cadenas.',
        dodge: 'Esquiva la línea recta con tu Habilidad 3 o bloquéala en el aire con tu Habilidad 2.',
      },
    },
  },
  vi: {
    movement: {
      wavePosition:
        'Mantén visión en río y no te pares pegada a rango corto cuando Vi cargue los guantes hacia atrás (su 1).',
      footwork:
        'Cuando Vi se frene cargando su puño (1), camina en zigzag lateral y usa tu Habilidad 3 perpendicular para que atraviese el aire sin aturdirte.',
      mistFootwork:
        'Tu Habilidad 2 no evita que te agarre si entra dentro con su 4 (Ulti), pero sí te da Armadura extra vital y evita que te lance el puño desde fuera.',
    },
    skills: {
      1: {
        visual: 'Carga ambos guantes gigantes caminando lento antes de salir volando en línea recta.',
        dodge: 'Sal de la línea recta con tu Habilidad 3 apenas suelte el puño.',
      },
      2: {
        visual: 'Escudo azul brillante alrededor suyo al activar sus cargas.',
        dodge: 'Rompe el escudo con tu 1 de daño verdadero.',
      },
      3: {
        visual: 'Su puño brilla naranja y lanza una onda expansiva cónica detrás del objetivo que golpea.',
        dodge: 'No te pares en línea detrás de tus súbditos.',
      },
      4: {
        visual: 'Te apunta imparable corriendo directo hacia ti para levantarte y azotarte en el piso.',
        dodge: 'Usa Zhonya (Estasis) justo antes de que te levante, o activa tu Habilidad 2 + contesta con todo al aterrizar.',
      },
    },
  },
  viego: {
    movement: {
      wavePosition:
        'Pelea detrás de tus súbditos cuerpo a cuerpo para frenar el disparo aturdidor de su 2, y no entres a ciegas en su niebla negra (3).',
      footwork:
        'Cuando Viego cargue la garra oscura (2), mueve el cuerpo lateralmente detrás de un súbdito. Al nivel 5+, cuida estar con buena vida para no darle reset.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando choque contigo por la Armadura extra y anula su disparo de garra (2) si está fuera del borde.',
    },
    skills: {
      1: {
        visual: 'Estocada rápida frontal con su espada verde oscura dejando marca.',
        dodge: 'Contesta ese rango corto con tu 1 de 4 cargas.',
      },
      2: {
        visual: 'Carga bruma verde en su mano caminando lento y luego salta disparando una garra recta que aturde.',
        dodge: 'Tápalo con un súbdito, usa tu Habilidad 3 lateral o bloquéalo con tu Habilidad 2.',
      },
      3: {
        visual: 'Expande una niebla verde oscura por los muros donde se vuelve camuflado y muy rápido.',
        dodge: 'Aléjate de los muros llenos de bruma verde hasta que salga o tengas visión.',
      },
      4: {
        visual: 'Salta por el aire dejando un círculo verde indicador en el piso antes de caer ejecutando.',
        dodge: 'Usa tu Habilidad 3 para salir del círculo antes de que caiga el espadazo.',
      },
    },
  },
  volibear: {
    movement: {
      wavePosition:
        'En nivel 1-3 no pelees largo si ya te marcó con la mordida roja (2) encima de tu cabeza, porque la segunda mordida lo cura muchísimo.',
      footwork:
        'Apenas veas un círculo azul eléctrico dibujarse en el suelo (su rayo 3), sal del círculo caminando en diagonal para negarle el daño y el escudo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el choque cercano para sumar Armadura/RM y usa tu Habilidad 3 lateral cuando salte con su 4 (Ulti) para que no te caiga encima.',
    },
    skills: {
      1: {
        visual: 'Corre a cuatro patas brillando azul muy rápido hacia ti para aturdirte.',
        dodge: 'Mantén distancia corta con tu Habilidad 3 o prepárate para contestar con tu 1 cargada.',
      },
      2: {
        visual: 'Mordida que deja una garra roja sangrante sobre tu cabeza durante unos segundos.',
        dodge: 'Aléjate antes de que pasen 5s si estás baja para que no muerda por segunda vez curándose.',
      },
      3: {
        visual: 'Aparece un círculo azul brillante eléctrico en el suelo durante ~2s antes de caer un rayo.',
        dodge: 'Sal del círculo eléctrico antes de los 2 segundos para no comer daño ni darle escudo.',
      },
      4: {
        visual: 'Salta enorme por el aire con círculo indicador en el piso (apaga torres cercanas).',
        dodge: 'Sal del círculo de impacto con tu Habilidad 3 y no te quedes bajo torre a poca vida.',
      },
    },
  },
  warwick: {
    movement: {
      wavePosition:
        'Nunca pelees contra Warwick si estás por debajo del 50% de vida sin Corta-curas o Ignición, porque su velocidad de ataque y curación se disparan.',
      footwork:
        'Cuando lo veas rodeado de un aura naranja/roja (reducción de daño de su 3), espera 2s a que aúlle con Miedo antes de soltar tu 1 cargada.',
      mistFootwork:
        'Guarda tu Habilidad 3 lateral o Destello para esquivar su salto largo de 4 (Ulti); también puedes activar tu 2 al borde si salta desde lejos, aunque si entra al círculo te sujeta.',
    },
    skills: {
      1: {
        visual: 'Mordida cuerpo a cuerpo (si la mantiene pulsada atraviesa apareciendo detrás de tu espalda).',
        dodge: 'Corta su curación con Orbe del Olvido o Ignición.',
      },
      2: {
        visual: 'Marca roja de rastro de sangre sobre tu cabeza y estela roja en el suelo.',
        dodge: 'Significa que estás bajo 50% de vida y viene corriendo rápido; vuelve a base si es necesario.',
      },
      3: {
        visual: 'Se encoge reduciendo daño recibido durante 2.5s y luego explota un anillo amarillo de Miedo.',
        dodge: 'Aléjate justo antes del aullido final y suéltale tu 1 cargada cuando baje su reducción.',
      },
      4: {
        visual: 'Salta volando muy rápido en línea recta desde lejos suprimiendo al primer campeón que choca.',
        dodge: 'Sal de la línea recta con tu Habilidad 3 lateral o párate detrás de un tanque aliado en peleas.',
      },
    },
  },
  wukong: {
    movement: {
      wavePosition:
        'Fíjate en la animación de su bastón: cuando Wukong se quede repentinamente quieto sin animaciones, es su clon invisible (2).',
      footwork:
        'Cuando entre con su salto (3), no gastes tu 1 de 4 cargas de inmediato si aún no ha tirado su clon (2): pega básicos primero y suelta la 1 cuando veas el clon real.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando empiece el torbellino de su 4 (Ulti) para ganar Armadura extra y reducir su daño continuo.',
    },
    skills: {
      1: {
        visual: 'Golpe largo con su bastón dorado brillante que reduce tu Armadura.',
        dodge: 'Contesta de inmediato con tu 1 de daño verdadero.',
      },
      2: {
        visual: 'Se vuelve invisible 1 segundo dejando un clon idéntico quieto que copia golpes.',
        dodge: 'No gastes tu 1 ni tu 4 sobre el clon quieto; camina hacia atrás o sigue el ángulo hacia donde desapareció.',
      },
      3: {
        visual: 'Vuela acompañado de dos copias en línea directa hacia ti.',
        dodge: 'Pelea firme con tu Habilidad 2 activa porque Gwen escala mucho más.',
      },
      4: {
        visual: 'Gira rápidamente con el bastón extendido levantando por el aire (puede lanzarlo 2 veces).',
        dodge: 'Sal del radio con tu Habilidad 3 si estás baja o usa Zhonya (Estasis) en el primer levantamiento.',
      },
    },
  },
  xinzhao: {
    movement: {
      wavePosition:
        'Mantén distancia en niveles 1-3 para no recibir sus 3 golpes con levantamiento en la oleada inicial.',
      footwork:
        'Esquiva el disparo largo de su lanza (2) caminando lateralmente para que no te marque y no pueda saltarte desde tan lejos.',
      mistFootwork:
        '¡Regla clave contra Xin Zhao!: Su Habilidad 4 (Ulti) crea un anillo que bloquea TODO daño que viene desde FUERA del anillo. Entra dentro de su anillo con tu 3 y pelea pegada a él con tu 2 encendida.',
    },
    skills: {
      1: {
        visual: 'Sus 3 siguientes básicos brillan amarillo y el 3.º te levanta por el aire.',
        dodge: 'Activa tu Habilidad 2 para Armadura extra y contesta cuando termine el levantamiento.',
      },
      2: {
        visual: 'Corte amplio delante seguido de una estocada recta muy larga con su lanza.',
        dodge: 'Camina lateralmente para esquivar la estocada larga o anúlala con tu Habilidad 2.',
      },
      3: {
        visual: 'Embestida rápida hacia ti rodeado de aire.',
        dodge: 'Si bloqueas su 2 desde lejos, reduces muchísimo su alcance de entrada.',
      },
      4: {
        visual: 'Barre alrededor con un círculo grande blanco/dorado que te empuja si no estabas marcada y bloquea ataques desde fuera.',
        dodge: 'Salta DENTRO de su anillo con tu Habilidad 3 para pegarle tu 1 + 4 completas sin que el círculo las bloquee.',
      },
    },
  },

  // --- TIRADORES EN MID ---
  ashe: {
    movement: {
      wavePosition:
        'Párate detrás de tus súbditos cuerpo a cuerpo vivos en todo momento para que tapen su abanico de flechas (2).',
      footwork:
        'Si Ashe dispara su flecha gigante de hielo (4) desde lejos, salta en ángulo de 90° con tu Habilidad 3 apenas aparezca en pantalla.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para bloquear sus flechas, básicos ralentizadores y su Ulti (4) por completo mientras entras a matarla.',
    },
    skills: {
      1: {
        visual: 'Sus flechas brillan azul intenso disparando una ráfaga rapidísima.',
        dodge: 'Activa tu Habilidad 2 dejando a Ashe fuera para volverla 100% inofensiva durante 4s.',
      },
      2: {
        visual: 'Dispara un cono ancho de muchas flechas azules al mismo tiempo.',
        dodge: 'Escóndete detrás de súbditos o párate dentro de tu Habilidad 2.',
      },
      3: {
        visual: 'Lanza un halcón brillante azul que vuela por el mapa revelando visión.',
        dodge: 'No hace daño; solo cuida si revela al jungla aliado.',
      },
      4: {
        visual: 'Flecha gigante de cristal azul brillante que vuela largo en línea recta (en Wild Rift puede girar ligeramente).',
        dodge: 'Bloquéala por completo activando tu Habilidad 2 estando Ashe fuera, o sal lateral con tu Habilidad 3.',
      },
    },
  },
  caitlyn: {
    movement: {
      wavePosition:
        'Cede la oleada 1-3 sin regalar disparos a rango máximo. Nunca pises sus trampas redondas en el piso (2) ni te pares pegada a ellas.',
      footwork:
        'Cuando Caitlyn tire su red de retroceso (3) al lanzarte encima, esquívala hacia un lado con tu Habilidad 3 o bloquéala con tu 2.',
      mistFootwork:
        'Tu Habilidad 2 anula sus básicos largos, su disparo recto (1), su red (3) y la bala de su Ulti (4) mientras Caitlyn permanezca fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Se agacha apuntando un segundo y dispara un proyectil grueso en línea recta.',
        dodge: 'Camina perpendicular apenas veas que se agacha con el rifle o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Coloca cepos metálicos redondos visibles en el suelo (brillan naranja/rojo).',
        dodge: 'Rodéalos con cuidado y nunca saltes con tu 3 encima de una trampa.',
      },
      3: {
        visual: 'Dispara una red azul hacia adelante impulsándose a sí misma hacia atrás.',
        dodge: 'Usa tu Habilidad 2 para que la red no te marque ni ralentice al perseguirla.',
      },
      4: {
        visual: 'Aparece un puntero láser rojo fijo sobre tu cuerpo durante 1.5s antes del disparo letal.',
        dodge: 'Activa tu Habilidad 2 antes de que dispare estando fuera o escóndete detrás de un tanque aliado.',
      },
    },
  },
  draven: {
    movement: {
      wavePosition:
        'Cede nivel 1-4 sin buscar peleas: sus hachas giratorias pegan muchísimo temprano. ¡Fíjate en el círculo en el suelo donde caen sus hachas!',
      footwork:
        'Cuando entres con 4 + 3 al nivel 5, apunta tu Habilidad 1 cargada al círculo brillante del suelo donde Draven está obligado a caminar para recoger su hacha.',
      mistFootwork:
        'Enciende tu Habilidad 2 al lanzarte en el borde para anular su empuje lateral (3), sus hachas a rango y el regreso de su Ulti (4).',
    },
    skills: {
      1: {
        visual: 'Sus hachas giran y dejan un círculo brillante en el piso indicando dónde rebotarán.',
        dodge: 'Aprovecha ese círculo predecible para acertarle siempre el centro de tu 1 o las agujas de tu 4.',
      },
      2: {
        visual: 'Destello amarillo que le da velocidad de movimiento y ataque cada vez que atrapa un hacha.',
        dodge: 'Aplica tu 4 (1.ª aguja) para ralentizarlo apenas intente correr.',
      },
      3: {
        visual: 'Arroja dos hachas girando en línea ancha que apartan a un lado y ralentizan.',
        dodge: 'Esquívala lateralmente con tu Habilidad 3 o bloquéala con tu Habilidad 2 desde fuera.',
      },
      4: {
        visual: 'Dos hachas gigantes girando recorren el mapa en línea recta y luego vuelven hacia Draven.',
        dodge: 'Camina perpendicular al primer viaje y al regreso, o enciende tu Habilidad 2 estando fuera.',
      },
    },
  },
  ezreal: {
    movement: {
      wavePosition:
        'Juega constantemente detrás de tus súbditos vivos para tapar el 100% de sus disparos místicos (1).',
      footwork:
        'No gastes tu 1 de 4 cargas hasta que Ezreal haya gastado su parpadeo arcano (3): primero acierta tu 4 (1.ª aguja) o camina para forzar su parpadeo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para ignorar todo su combo (1, 2 y la onda gigante 4) mientras avanzas.',
    },
    skills: {
      1: {
        visual: 'Disparo fino amarillo/azul rápido en línea recta.',
        dodge: 'Quédate detrás de súbditos o da pasos laterales cortos.',
      },
      2: {
        visual: 'Orbe amarillo que atraviesa súbditos y se queda pegado en un círculo sobre ti.',
        dodge: 'Si te lo pega, retrocede 3s para que no lo detone con su básico o bloquea el disparo con tu Habilidad 2.',
      },
      3: {
        visual: 'Parpadea instantáneamente a otro punto dejando una descarga amarilla.',
        dodge: 'Guarda tu Habilidad 3 y tu 1 cargada para después de que gaste este parpadeo.',
      },
      4: {
        visual: 'Levanta el brazo brillando dorado 1 segundo y dispara una medialuna gigante amarilla por todo el mapa.',
        dodge: 'Sal de la línea con tu Habilidad 3 o bloquéala por completo con tu Habilidad 2 estando Ezreal fuera.',
      },
    },
  },
  graves: {
    movement: {
      wavePosition:
        'Párate detrás de los súbditos cuerpo a cuerpo porque sus disparos básicos chocan contra el primer objetivo en el camino.',
      footwork:
        'No pelees pegada a ninguna pared porque su pólvora recta (1) rebota al instante al tocar un muro y explota rapidísimo.',
      mistFootwork:
        'Activa tu Habilidad 2 para anular su pantalla de humo (2) y su disparo explosivo (4) si Graves está fuera, además de ganar Armadura contra sus perdigones.',
    },
    skills: {
      1: {
        visual: 'Dispara en línea recta dejando una estela de pólvora en T en el suelo que explota tras 1s (instantáneo si choca con pared).',
        dodge: 'Sal lateralmente de la línea en T antes de la segunda explosión y aléjate de los muros.',
      },
      2: {
        visual: 'Granada que deja un círculo de humo negro que te quita toda la visión fuera del círculo.',
        dodge: 'Sal inmediatamente del círculo de humo con tu Habilidad 3 o activa tu 2 antes.',
      },
      3: {
        visual: 'Deslizamiento corto recargando una bala y ganando armadura.',
        dodge: 'Tu daño verdadero de la 1 ignora por completo toda la armadura extra que acumula.',
      },
      4: {
        visual: 'Dispara un cartucho enorme recto que explota en cono hacia atrás.',
        dodge: 'Sal lateralmente con tu Habilidad 3 o bloquéalo con tu Habilidad 2 si está fuera.',
      },
    },
  },
  jhin: {
    movement: {
      wavePosition:
        'Mira las 4 balas bajo su barra de vida: cuando quede solo la 4.ª bala roja/blanca, mantente atrás de su rango porque pega crítico + velocidad.',
      footwork:
        'Cada vez que una habilidad o básico de Jhin te dé, prepárate para caminar perpendicular porque te intentará clavar el rayo largo (2) para inmovilizarte.',
      mistFootwork:
        'Activa tu Habilidad 2 al entrar en el borde para anular su inmovilización (2), sus trampas y las 4 balas largas de su 4 (Ulti) si está fuera.',
    },
    skills: {
      1: {
        visual: 'Granada pequeña que rebota entre 4 objetivos cercanos.',
        dodge: 'Aléjate de súbditos a poca vida para que no te golpee el 4.º rebote potenciado.',
      },
      2: {
        visual: 'Aparece una línea fina blanca/roja muy larga en el suelo durante ~0.75s antes del disparo.',
        dodge: 'Camina en perpendicular apenas veas la línea roja en el piso o bloquéala con tu Habilidad 2.',
      },
      3: {
        visual: 'Flor de loto brillante en el suelo que se abre ralentizando antes de explotar.',
        dodge: 'Sal del círculo de la flor caminando rápido antes de que detone.',
      },
      4: {
        visual: 'Abre un cono gigante de alcance y dispara 4 balas largas que ralentizan.',
        dodge: 'Muévete en zigzag o activa tu Habilidad 2 en el borde; una vez dentro de rango, cae en 2 segundos.',
      },
    },
  },
  jinx: {
    movement: {
      wavePosition:
        'Juega detrás de súbditos para tapar su disparo eléctrico (2) y no te pares pegada a tus súbditos cuando dispare con el lanzacohetes rojo (explosión en área).',
      footwork:
        'Apenas veas que arroja 3 granadas rojas en línea en el suelo (sus chompitas 3), rodéalas por un costado en lugar de caminar por encima.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero al lanzarte encima para anular sus básicos, su rayo (2) y su cohete gigante (4) mientras ella siga fuera.',
    },
    skills: {
      1: {
        visual: 'Alterna entre ametralladora rápida y lanzacohetes rojo de explosión en área.',
        dodge: 'En cuanto te acerques en el borde de tu Habilidad 2, no tiene movilidad para escapar.',
      },
      2: {
        visual: 'Apunta una línea fina morada/eléctrica por el suelo y dispara un rayo recto.',
        dodge: 'Camina en diagonal detrás de un súbdito apenas veas la línea de mira.',
      },
      3: {
        visual: 'Lanza 3 minas rojas con dientes en fila que brillan 0.5s antes de activarse e inmovilizar.',
        dodge: 'Camina rodeando los costados o salta por encima con tu Habilidad 3 antes de que se armen.',
      },
      4: {
        visual: 'Dispara un cohete gigante rojo/azul que cruza todo el mapa acelerando.',
        dodge: 'Sal lateralmente con tu Habilidad 3 o activa tu Habilidad 2 estando Jinx fuera.',
      },
    },
  },
  kaisa: {
    movement: {
      wavePosition:
        'Pelea pegada a tus súbditos vivos para que los misiles de su 1 se repartan entre todos (si estás aislada te pegan todos a ti) y para tapar su disparo largo (2).',
      footwork:
        'Cuando Kai\'Sa use su invisibilidad/velocidad (3), guarda tu 1 cargada un segundo hasta que reaparezca para no fallar el centro.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde para anular sus misiles (1), su rayo largo (2) y básicos a distancia mientras entras.',
    },
    skills: {
      1: {
        visual: 'Dispara una lluvia de 6 a 12 misiles morados teledirigidos a los objetivos cercanos.',
        dodge: 'Quédate junto a tus súbditos para dividirlos o bloquéalos por completo activando tu Habilidad 2.',
      },
      2: {
        visual: 'Dispara un rayo morado largo y grueso que deja 2-3 marcas de plasma.',
        dodge: 'Escóndete detrás de súbditos, da un paso lateral o anúlalo con tu Habilidad 2.',
      },
      3: {
        visual: 'Se envuelve en aura morada acelerándose e invisibilizándose 0.5s si está evolucionada.',
        dodge: 'Espera ese medio segundo antes de soltar tu 1 de 4 cargas.',
      },
      4: {
        visual: 'Vuela instantáneamente a cualquier punto alrededor tuyo ganando un escudo blanco grande.',
        dodge: 'Tu daño verdadero de la 1 rompe rápido su escudo; mantente pegada.',
      },
    },
  },
  kalista: {
    movement: {
      wavePosition:
        'No pelees a nivel 1-4 en intercambios largos porque salta después de cada lanza y acumula decenas de lanzas en tu espalda.',
      footwork:
        'Usa la 1.ª aguja de tu 4 (Ulti) para ralentizarla al nivel 5+: la ralentización reduce drásticamente la velocidad de los saltos de Kalista.',
      mistFootwork:
        'Enciende tu Habilidad 2 en el borde delantero al entrar para que no pueda clavarte lanzas ni detonar su 3 mientras siga fuera.',
    },
    skills: {
      1: {
        visual: 'Arroja una lanza verde brillante en línea recta que atraviesa si mata al objetivo.',
        dodge: 'Camina lateralmente lejos de súbditos a poca vida o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Envía un espectro azul lento a patrullar el río.',
        dodge: 'No hace daño; solo otorga visión.',
      },
      3: {
        visual: 'Arranca todas las lanzas clavadas en tu espalda ralentizándote y dañando.',
        dodge: 'Si ya tiene muchas lanzas clavadas, aléjate o mátala rápido dentro de tu Habilidad 2 antes de que siga sumando.',
      },
      4: {
        visual: 'Atrae a su aliado jurado para lanzarlo como proyectil derribador.',
        dodge: 'Sal del círculo de impacto lateralmente con tu Habilidad 3.',
      },
    },
  },
  kindred: {
    movement: {
      wavePosition:
        'Cede el poke temprano y no intentes intercambiar al nivel 2 dentro de su círculo de Lobo (2) donde da saltos cada 2 segundos.',
      footwork:
        'Cuando Kindred coloque su círculo sagrado inmortal (4 - Respiro de Cordera), deja de gastar tu 4 dentro mientras brille el borde; prepara 4 cargas de tu 1 justo para el segundo en que expire.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde para anular sus flechas y ralentización (3) mientras entras al combate.',
    },
    skills: {
      1: {
        visual: 'Salto corto disparando 3 flechas alrededor.',
        dodge: 'No gastes tu 1 cargada hasta que use su salto.',
      },
      2: {
        visual: 'Un círculo grande verde/morado aparece en el suelo con un espíritu de lobo mordiendo.',
        dodge: 'Mueve el duelo fuera de su círculo para que su salto (1) vuelva a tener enfriamiento largo.',
      },
      3: {
        visual: 'Marca de lobo bajo tus pies que explota tras 3 flechas haciendo daño crítico.',
        dodge: 'Activa tu Habilidad 2 dejando a Kindred fuera para anular los 3 disparos.',
      },
      4: {
        visual: 'Círculo dorado brillante en el piso que impide morir a todos dentro durante 4s y al final cura un poco.',
        dodge: 'Carga tus 4 tijeretazos en los últimos segundos y suelta 1 + 4 (2.ª y 3.ª) justo en el instante en que se apague el círculo.',
      },
    },
  },
  kogmaw: {
    movement: {
      wavePosition:
        'Juega paciente hasta el nivel 5. Cuando su cuerpo brille verde con rango aumentado (2), mantén distancia hasta que se apague (8s sin daño).',
      footwork:
        'Camina en zigzag constante cuando lance proyectiles morados desde el cielo (4), y sal corriendo en dirección contraria cuando muera porque su cadáver explota.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para bloquear todo su rango de ácido, baba (3) y artillería (4) mientras te acercas.',
    },
    skills: {
      1: {
        visual: 'Dispara una bola verde rápida que reduce tu Armadura y RM.',
        dodge: 'Tápala detrás de súbditos o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Le crecen placas brillantes aumentando muchísimo su alcance durante 8 segundos.',
        dodge: 'Espera afuera hasta que se acabe o enciende tu Habilidad 2 para ignorarlo 4 segundos.',
      },
      3: {
        visual: 'Escupe una alfombra recta larga de baba verde que ralentiza.',
        dodge: 'Sal de la alfombra lateralmente con paso rápido o tu Habilidad 3.',
      },
      4: {
        visual: 'Círculos morados pequeños en el suelo que tardan ~0.6s en caer.',
        dodge: 'Sigue moviéndote sin volver atrás sobre tus pasos.',
      },
    },
  },
  missfortune: {
    movement: {
      wavePosition:
        '¡Regla clave!: NUNCA te pares detrás de un súbdito a poca vida en línea con Miss Fortune, porque si su disparo (1) mata al súbdito, el rebote detrás pega crítico brutal.',
      footwork:
        'Muévete fuera del cono de lluvia de balas (4) hacia los lados con tu Habilidad 3, o entra directo con tu Habilidad 2 activa si queda fuera.',
      mistFootwork:
        'Guarda tu Habilidad 2 para anular el cono completo de su 4 (Ulti) desde fuera mientras caminas hacia ella para matarla.',
    },
    skills: {
      1: {
        visual: 'Disparo corto que rebota en cono detrás del primer objetivo (brilla dorado si lo mata).',
        dodge: 'Párate a un lado de tus súbditos bajos de vida, nunca detrás en línea recta.',
      },
      2: {
        visual: 'Destello amarillo que aumenta mucho su velocidad de movimiento y ataque.',
        dodge: 'Corta su velocidad pasiva pegándole con tu 4 (1.ª aguja).',
      },
      3: {
        visual: 'Círculo gris/azul amplio de balas cayendo del cielo que ralentizan continuo.',
        dodge: 'Sal del círculo lateralmente con tu Habilidad 3.',
      },
      4: {
        visual: 'Se planta quieta canalizando un cono gigante de ráfagas de balas durante 3 segundos.',
        dodge: 'Sal del cono hacia un lado con tu Habilidad 3 o activa tu Habilidad 2 estando MF fuera para caminar directo hacia ella sin daño.',
      },
    },
  },
  nilah: {
    movement: {
      wavePosition:
        'Castígala desde nivel 1 con la punta de tu Habilidad 1 cargada porque su rango es muy corto y necesita acercarse a los súbditos.',
      footwork:
        'Cuando Nilah active su velo acuático que esquiva básicos (2), no gastes básicos al aire: suelta tu Habilidad 1 cargada y las agujas de tu 4, que sí la dañan.',
      mistFootwork:
        'Activa tu Habilidad 2 en el choque cercano para sumar Armadura y guarda tu Habilidad 3 para salir de su remolino de agua (4) si estás baja.',
    },
    skills: {
      1: {
        visual: 'Lanza un látigo de agua recto frente a ella que potencia sus básicos en cono.',
        dodge: 'Esquívalo lateralmente en rango corto o responde con tu 1.',
      },
      2: {
        visual: 'Una burbuja brillante de agua la envuelve durante ~2.25s esquivando ataques básicos.',
        dodge: 'Suelta tu Habilidad 1 y 4 mientras brilla la burbuja porque las habilidades mágicas sí le hacen daño.',
      },
      3: {
        visual: 'Deslizamiento acuático directo a través de súbditos o campeones.',
        dodge: 'Mantente fuera de súbditos bajos y pelea en espacio abierto.',
      },
      4: {
        visual: 'Gira su látigo formando un círculo gigante de agua que jala a todos al centro y la cura.',
        dodge: 'Usa tu Habilidad 3 o Zhonya (Estasis) para salir o cortar su daño si estás baja; Ignición corta su curación.',
      },
    },
  },
  samira: {
    movement: {
      wavePosition:
        'Juega detrás de súbditos para bloquear su disparo recto (1) y mantén distancia corta cuando suba su letra de estilo cerca de la S.',
      footwork:
        '¡Secreto contra Samira!: Su giro de espada (2) destruye proyectiles (tu 4 Ulti), pero NO bloquea tu Habilidad 1. Fuerza su giro primero antes de lanzar tu 4.',
      mistFootwork:
        'Activa tu Habilidad 2 al iniciar el choque para ganar Armadura; si gira con su 4 (Ulti) estando fuera de tu Niebla, eres intocable.',
    },
    skills: {
      1: {
        visual: 'Disparo rápido recto a distancia o tajo ancho en cono cuerpo a cuerpo.',
        dodge: 'Tápalo detrás de tus súbditos a distancia.',
      },
      2: {
        visual: 'Un círculo giratorio brillante de espada blanca alrededor suyo durante 0.75s.',
        dodge: 'NO lances las agujas de tu 4 mientras gira ese círculo; pégale con tu Habilidad 1 cargada que sí atraviesa.',
      },
      3: {
        visual: 'Dash rápido en línea recta a través de un enemigo.',
        dodge: 'Espera a que use este dash para responder con tu 1 + 4.',
      },
      4: {
        visual: 'Solo disponible en rango S: gira disparando una lluvia circular de balas mientras camina.',
        dodge: 'Sal del círculo rojo con tu Habilidad 3 o mantén a Samira fuera de tu Habilidad 2; Ignición reduce su robo de vida.',
      },
    },
  },
  senna: {
    movement: {
      wavePosition:
        'Nunca te pares en línea detrás de un súbdito bajo de vida ni de tu aliado, porque su rayo de luz (1) atraviesa y te pega muy lejos.',
      footwork:
        'Cuando te pegue con su bola oscura de raíz (2), aléjate de tus compañeros o usa tu Habilidad 3 para salir antes del segundo 1 mientras estalla.',
      mistFootwork:
        'Tu Habilidad 2 en el borde anula por completo su rayo (1), su inmovilización (2), sus básicos largos y el rayo gigante de su 4 (Ulti) si Senna sigue fuera.',
    },
    skills: {
      1: {
        visual: 'Dispara una línea blanca/verde recta larga que cura aliados y daña enemigos.',
        dodge: 'Sepárate de la línea de los súbditos o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Proyectil de niebla negra en línea recta que deja un círculo creciente durante 1s antes de inmovilizar.',
        dodge: 'Esquiva el proyectil detrás de súbditos o bloquéalo con tu Habilidad 2.',
      },
      3: {
        visual: 'Se convierte en una nube fantasmal verde/negra camuflada ganando velocidad.',
        dodge: 'Acércate con tu 4 (1.ª aguja) en área para ralentizarla y revelarla.',
      },
      4: {
        visual: 'Canaliza brevemente y dispara un rayo gigantesco por todo el mapa (daño en el centro, escudo ancho a aliados).',
        dodge: 'Sal del centro estrecho con tu Habilidad 3 lateral o enciende tu Habilidad 2 si Senna está fuera.',
      },
    },
  },
  sivir: {
    movement: {
      wavePosition:
        'Aléjate de los costados de tus súbditos para que sus bumeranes rebotadores (2) no salten encima tuyo gratis mientras empuja.',
      footwork:
        'Finge entrar para forzar su Escudo de Hechizos (3) con una habilidad barata (como la 1.ª aguja de tu 4 o una 1 corta) antes de soltar tu 1 de 4 cargas.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para bloquear su cuchilla ida y vuelta (1) desde fuera mientras cierras distancia.',
    },
    skills: {
      1: {
        visual: 'Arroja su cuchilla en cruz gigante en línea recta que vuelve hacia ella.',
        dodge: 'Camina perpendicular tanto a la ida como al regreso, o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Sus básicos brillan naranja rebotando entre varios súbditos.',
        dodge: 'Sepárate de la oleada cuando veas las cuchillas rebotando.',
      },
      3: {
        visual: 'Una burbuja morada brillante la cubre bloqueando la siguiente habilidad y curándola.',
        dodge: 'Rómpele la burbuja con tu 4 (1.ª aguja) o un básico/1 corta antes de gastar tu 1 de 4 cargas.',
      },
      4: {
        visual: 'Aura dorada circular que acelera muchísimo a Sivir y su equipo.',
        dodge: 'Guarda Cintomisil Hextech o tu Habilidad 3 para alcanzarla.',
      },
    },
  },
  twitch: {
    movement: {
      wavePosition:
        'Nunca empujes lejos de tu torre sin centinela de control o visión cuando Twitch esté desaparecido del mapa (puede aparecer invisible detrás tuyo).',
      footwork:
        'Cuando aparezca de la invisibilidad con su 4 (Ulti) disparando flechas largas que atraviesan en línea recta, camina perpendicular o usa tu Habilidad 3 hacia un lado.',
      mistFootwork:
        'Activa tu Habilidad 2 apenas aparezca Twitch desde fuera: sus flechas largas (4) y su veneno desaparecen en el aire durante 4 segundos.',
    },
    skills: {
      1: {
        visual: 'Se vuelve invisible y reaparece ganando muchísima velocidad de ataque.',
        dodge: 'Reacciona al instante encendiendo tu Habilidad 2 y saltándole con tu 3 encima.',
      },
      2: {
        visual: 'Arroja un frasco verde que deja un charco de veneno ralentizador en el piso.',
        dodge: 'Sal del charco lateralmente para no acumular cargas de veneno.',
      },
      3: {
        visual: 'Estallido de veneno verde según las calaveras acumuladas sobre tu cabeza.',
        dodge: 'Mátalo dentro de tu Habilidad 2 antes de que acumule 6 cargas.',
      },
      4: {
        visual: 'Sus disparos se vuelven flechas largas penetrantes de gran alcance durante 6s.',
        dodge: 'Camina perpendicular a las flechas o bloquéalas 4 segundos dentro de tu Habilidad 2.',
      },
    },
  },
  varus: {
    movement: {
      wavePosition:
        'Pelea pegada detrás de tus súbditos para tapar o ver la dirección de su flecha cargada (1), y sal de la lluvia de flechas (3).',
      footwork:
        'Cuando Varus se quede quieto cargando el arco (su 1), empieza a caminar en zigzag perpendicular (no hacia atrás en línea recta).',
      mistFootwork:
        'Guarda tu Habilidad 2 para anular su cadena de corrupción (4) o su flecha perforante (1) desde fuera mientras entras a matarlo.',
    },
    skills: {
      1: {
        visual: 'Se agacha cargando una flecha brillante blanca/morada que gana alcance y dispara muy rápido.',
        dodge: 'Camina perpendicular en cuanto tense el arco o anúlala con tu Habilidad 2.',
      },
      2: {
        visual: 'Tres esferas moradas girando alrededor tuyo por cada básico que te dé.',
        dodge: 'Usa tu Habilidad 2 para bloquear la flecha que detona esas marcas.',
      },
      3: {
        visual: 'Círculo morado en el suelo donde caen flechas que ralentizan y cortan curación.',
        dodge: 'Sal del círculo morado caminando rápido hacia él o hacia un costado.',
      },
      4: {
        visual: 'Lanza zarcillos morados en línea recta que inmovilizan y se expanden en un círculo contagioso.',
        dodge: 'Usa tu Habilidad 3 lateralmente o bloquéalos por completo activando tu Habilidad 2.',
      },
    },
  },
  vayne: {
    movement: {
      wavePosition:
        '¡Regla clave contra Vayne!: NUNCA te pares con una pared o torre detrás de tu espalda (ni el borde de la línea) porque su flecha pesada (3) te clava al muro y te aturde.',
      footwork:
        'Juega en el centro abierto de la calle central. Al nivel 5+, espera a que use su voltereta (1) antes de soltar tu 1 de 4 cargas.',
      mistFootwork:
        'Enciende tu Habilidad 2 al entrar en el borde para anular sus básicos de plata (2) y su flecha de empuje (3) mientras Vayne quede fuera.',
    },
    skills: {
      1: {
        visual: 'Da una voltereta corta potenciando su próximo disparo (si tiene Ulti activa, se vuelve invisible 1 segundo en cada voltereta).',
        dodge: 'Usa la 1.ª aguja de tu 4 para ver hacia dónde rueda y suelta tu 1 tras su voltereta.',
      },
      2: {
        visual: 'Aros plateados alrededor de tus pies; al 3.º disparo explota haciendo daño verdadero porcentual.',
        dodge: 'No intercambies largo sin tener tu Habilidad 2 lista para bloquear sus disparos desde fuera.',
      },
      3: {
        visual: 'Dispara un virote grande plateado que te empuja hacia atrás.',
        dodge: 'Pelea lejos de paredes y mantén a Vayne fuera de tu Habilidad 2.',
      },
      4: {
        visual: 'Aura oscura morada y se vuelve invisible tras cada voltereta (1).',
        dodge: 'Gana el duelo dentro de tu Habilidad 2 si entra a rango corto y sigue su dirección con tus agujas.',
      },
    },
  },
  zeri: {
    movement: {
      wavePosition:
        'Juega detrás de tus súbditos cuerpo a cuerpo porque sus ráfagas de básicos/1 chocan contra el primer súbdito delante de ella.',
      footwork:
        'Aléjate de los muros rectos largos para que su láser atravesando paredes (2) no te sorprenda con un rayo ancho inesperado.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para bloquear todas sus descargas y su láser (2) mientras ella siga fuera, y guarda tu 3 para seguir su salto sobre muros.',
    },
    skills: {
      1: {
        visual: 'Ráfagas continuas de balas eléctricas verdes en línea recta.',
        dodge: 'Tápate con tus súbditos o anúlalas con tu Habilidad 2.',
      },
      2: {
        visual: 'Traza una línea eléctrica fina que si toca una pared se ensancha en un láser enorme.',
        dodge: 'Sal perpendicular de la línea luminosa antes de que dispare.',
      },
      3: {
        visual: 'Se desliza rápido e incluso patina por encima de muros largos.',
        dodge: 'No la persigas a través de paredes si no tienes ventaja o Destello.',
      },
      4: {
        visual: 'Estalla un anillo eléctrico circular alrededor suyo sobrecargando su velocidad.',
        dodge: 'Sal del estallido inicial si estás baja o bórrala rápido con tu 1 + 4 antes de que acumule velocidad.',
      },
    },
  },

  // --- ASESINOS DE JUNGLA / FLEX ---
  evelynn: {
    movement: {
      wavePosition:
        'Coloca Centinelas de Control (rosas) en el arbusto de río porque los normales no la ven después de nivel 5.',
      footwork:
        'Cuando aparezca un corazón rosa llenándose sobre tu cabeza (su 2), retrocede de inmediato hacia tu torre mirando la flecha pequeña que aparece al llenarse: esa flecha apunta desde qué dirección viene Evelynn.',
      mistFootwork:
        'Cuando salte sobre ti, activa tu Habilidad 2 para ganar RM extra y usa Zhonya (Estasis) o tu 3 para esquivar el salto hacia atrás de su 4 (Ulti).',
    },
    skills: {
      1: {
        visual: 'Lanza un látigo morado recto seguido de 3 hileras de pinchos por el suelo.',
        dodge: 'Sal lateralmente con tu Habilidad 3 o bloquéalo desde fuera con tu Habilidad 2.',
      },
      2: {
        visual: 'Un corazón rosa se va llenando sobre tu cabeza durante 2.5s; al completarse señala la dirección de Evelynn.',
        dodge: 'Camina hacia tu torre por el lado opuesto a la flecha de dirección.',
      },
      3: {
        visual: 'Salto corto de látigos cuerpo a cuerpo que la acelera.',
        dodge: 'Activa tu Habilidad 2 para mitigar su burst con RM extra.',
      },
      4: {
        visual: 'Corta en medialuna ancha frente a ella volviéndose intocable y saltando lejos hacia atrás.',
        dodge: 'Usa Zhonya (Estasis) si estás baja de vida cuando la veas aparecer detrás.',
      },
    },
  },
  kayn: {
    movement: {
      wavePosition:
        'Juega en el centro de la línea lejos de las paredes cuando Kayn esté cerca (verás un punto negro/azul en el borde del muro por donde camina).',
      footwork:
        'Cuando veas la marca rectangular larga de su guadaña (2) en el suelo, sal de costado rápido con tu Habilidad 3 (especialmente contra Kayn Rojo porque levanta).',
      mistFootwork:
        'Activa tu Habilidad 2 por la Armadura extra en pelea y guarda tu 1 de 4 cargas hasta que salga de su Ulti (4) dentro de tu cuerpo.',
    },
    skills: {
      1: {
        visual: 'Embiste corto y gira con la guadaña en círculo alrededor suyo.',
        dodge: 'Sal del segundo giro si estás muy baja o contesta con básicos + 1.',
      },
      2: {
        visual: 'Dibuja un rectángulo alargado delante suyo que tarda ~0.5s antes de azotar.',
        dodge: 'Camina perpendicular o usa tu Habilidad 3 lateral.',
      },
      3: {
        visual: 'Camina por dentro de las paredes dejando un indicador brillante sobre el borde del muro.',
        dodge: 'Aléjate del muro marcado hacia el lado opuesto de la línea.',
      },
      4: {
        visual: 'Se mete dentro de tu campeón por hasta 2.5s mostrando una flecha de salida alrededor tuyo.',
        dodge: 'Camina hacia tu torre mientras está adentro y prepárale tu 1 cargada apenas emerja.',
      },
    },
  },
  khazix: {
    movement: {
      wavePosition:
        '¡Regla #1 contra Kha\'Zix!: NUNCA pelees completamente aislada lejos de tus súbditos o aliados; quédate pegada a un súbdito vivo para anular el daño aislado de su 1.',
      footwork:
        'Mantén visión en los arbustos laterales para evitar que reinicie el daño pasivo al entrar y salir de la hierba.',
      mistFootwork:
        'Activa tu Habilidad 2 en el duelo por la Armadura extra y apunta tu 1 cargada justo al punto donde aterrice tras su salto (3).',
    },
    skills: {
      1: {
        visual: 'Cuchillada rápida cuerpo a cuerpo (aparece un anillo morado bajo tus pies cuando estás aislada).',
        dodge: 'Párate junto a tus súbditos vivos para apagar el anillo morado de aislamiento.',
      },
      2: {
        visual: 'Dispara 1 o 3 pinchos en cono que explotan ralentizando.',
        dodge: 'Bloquéalos detrás de tus súbditos o con tu Habilidad 2 desde fuera.',
      },
      3: {
        visual: 'Salto largo aéreo en arco hacia tu posición.',
        dodge: 'Usa tu Habilidad 3 lateral o contéstale en el punto de aterrizaje con tu 1.',
      },
      4: {
        visual: 'Se vuelve invisible 1.25s (hasta 2-3 veces) ganando velocidad.',
        dodge: 'Activa tu Habilidad 2 para ganar Armadura y usa Zhonya (Estasis) si intenta rematarte a poca vida.',
      },
    },
  },
  masteryi: {
    movement: {
      wavePosition:
        'No regales empuje sin visión en nivel 5+. En 1v1 cerrado, no gastes tu 1 de 4 cargas hasta que Maestro Yi termine de desaparecer con su Golpe Fulgurante (1).',
      footwork:
        'Apenas reaparezca de su 1 (siempre al lado tuyo), suelta tu 1 de 4 cargas + 4 completas en su cara sin retroceder.',
      mistFootwork:
        'Activa tu Habilidad 2 apenas te salte encima por la Armadura extra; recuerda que mientras medita (2) reduciendo daño, el daño verdadero de tu 1 lo derrite igual.',
    },
    skills: {
      1: {
        visual: 'Desaparece volviéndose intocable golpeando rápido hasta 4 objetivos.',
        dodge: 'Guarda tu Habilidad 1 cargada y tu 4 hasta el instante en que reaparezca.',
      },
      2: {
        visual: 'Se arrodilla quieto brillando verde curándose y reduciendo muchísimo daño recibido.',
        dodge: 'Suelta el centro de tu Habilidad 1 cargada porque su daño verdadero ignora la reducción de Meditar.',
      },
      3: {
        visual: 'Su espada brilla blanca/naranja haciendo daño verdadero extra en básicos.',
        dodge: 'Mátalo más rápido con tu propio combo completo + Ignición.',
      },
      4: {
        visual: 'Gana aura amarilla corriendo muy rápido e inmune a ralentizaciones.',
        dodge: 'No confíes en ralentizarlo con tu 4; usa tu Habilidad 3 + Zhonya (Estasis) para ganar segundos y matarlo.',
      },
    },
  },
  nocturne: {
    movement: {
      wavePosition:
        'Cuando se oscurezca toda la pantalla con la Ulti de Nocturne (4), camina pegada hacia tu torre o aliados sin quedarte sola.',
      footwork:
        '¡Truco clave contra su Escudo de Hechizos (2)!: Antes de soltar tu 1 cargada o tu 4, gasta su burbuja blanca con la 1.ª aguja o un toque corto y sal del enlace de Miedo (3) con tu 3.',
      mistFootwork:
        'Activa tu Habilidad 2 al recibir el impacto por la Armadura extra y usa tu Habilidad 3 para romper la cadena negra de Miedo antes de los 2 segundos.',
    },
    skills: {
      1: {
        visual: 'Dispara una garra oscura recta dejando una alfombra negra por el suelo que lo acelera.',
        dodge: 'Sal lateralmente de la alfombra oscura o bloquéala desde fuera con tu Habilidad 2.',
      },
      2: {
        visual: 'Escudo blanco circular que bloquea 1 habilidad tuya.',
        dodge: 'Rómpelo con tu 4 (1.ª aguja) antes de soltar tu 1 de 4 cargas.',
      },
      3: {
        visual: 'Conecta una cuerda negra entre Nocturne y tú durante ~2s que al completarse aplica Miedo.',
        dodge: 'Salta lejos con tu Habilidad 3 o Destello para romper la cuerda antes del segundo 2.',
      },
      4: {
        visual: 'Oscurece todo el mapa y vuela imparable directo sobre ti.',
        dodge: 'Ponte bajo torre o junto a tu equipo con Zhonya (Estasis) listo.',
      },
    },
  },
  pyke: {
    movement: {
      wavePosition:
        'Párate detrás de tus súbditos cuerpo a cuerpo cuando veas o escuches a Pyke cargar su arpón (1).',
      footwork:
        'Si Pyke te lanza su sombra fantasma de aturdimiento (3), camina perpendicular al instante para que la sombra que regresa tras 1s no te atraviese.',
      mistFootwork:
        'Activa tu Habilidad 2 para bloquear su arpón (1) desde fuera y guarda tu Habilidad 3 lateral o Zhonya (Estasis) para esquivar la X roja de su 4 (Ulti) en el suelo.',
    },
    skills: {
      1: {
        visual: 'Gira el arpón caminando lento antes de dispararlo en línea recta para jalarte.',
        dodge: 'Tápalo detrás de un súbdito, usa tu Habilidad 3 lateral o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Se sumerge en agua volviéndose camuflado y aparecen tiburones bajo tus pies si estás baja.',
        dodge: 'Retrocede a torre si estás por debajo de la línea roja de ejecución.',
      },
      3: {
        visual: 'Se desliza dejando un fantasma amarillo/verde atrás que tras 1s vuela hacia Pyke aturdiendo todo en línea.',
        dodge: 'Camina en ángulo de 90° respecto a la línea entre el fantasma y Pyke.',
      },
      4: {
        visual: 'Dibuja una X brillante roja/verde gigante en el piso durante ~0.5s que ejecuta por debajo de cierto umbral.',
        dodge: 'Usa tu Habilidad 3 o Zhonya (Estasis) para salir de la X al instante (así tampoco reinicia su Ulti).',
      },
    },
  },
  rengar: {
    movement: {
      wavePosition:
        'Aléjate por completo de los arbustos de río y las orillas con maleza: Rengar salta desde cualquier arbusto sin necesidad de habilidades.',
      footwork:
        'Si aparece el símbolo de ojos amarillos sobre tu cabeza (su Ulti 4), acércate a tu torre o aliados y prepara tu Habilidad 2 + Zhonya (Estasis).',
      mistFootwork:
        'Activa tu Habilidad 2 en el salto para ganar Armadura contra su combo doble y guarda tu 1 cargada para cuando caiga junto a ti.',
    },
    skills: {
      1: {
        visual: 'Salto o doble cuchillada rápida cuerpo a cuerpo.',
        dodge: 'Pelea lejos de arbustos y activa tu Habilidad 2 por la Armadura.',
      },
      2: {
        visual: 'Rugido blanco/amarillo en área que lo cura mucho del daño recién recibido.',
        dodge: 'Corta su curación con Ignición y espera a que gaste su furia morada.',
      },
      3: {
        visual: 'Lanza unas boleadoras blancas en línea recta que ralentizan o inmovilizan.',
        dodge: 'Escóndete detrás de súbditos o anúlalas con tu Habilidad 2 desde fuera.',
      },
      4: {
        visual: 'Aparece un indicador de alerta de ojos sobre tu cabeza mientras corre camuflado.',
        dodge: 'Pégate a tu torre o equipo y usa Zhonya (Estasis) justo al recibir su primer salto.',
      },
    },
  },

  // --- SOPORTES Y MAGOS FLEX ---
  alistar: {
    movement: {
      wavePosition:
        'Mantén distancia corta en línea para no darle rango limpio de cabezazo + derribo bajo su torre.',
      footwork:
        'No pelees cerca de su torre cuando tenga su combo 2 + 1 listo; tu daño porcentual y verdadero derrite su 4 (Ulti) mucho más fácil que cualquier mago.',
      mistFootwork:
        'Usa tu Habilidad 2 para ganar resistencias en escaramuzas y guarda tu 1 de 4 cargas para después de que termine su reducción (4) o igual aplícala por el daño verdadero.',
    },
    skills: {
      1: {
        visual: 'Golpea el suelo levantando en un círculo alrededor suyo.',
        dodge: 'Sal del rango con tu Habilidad 3 si amaga entrar.',
      },
      2: {
        visual: 'Embiste directo hacia ti para empujarte.',
        dodge: 'Mantente lejos de su torre para no ser empujada adentro.',
      },
      3: {
        visual: 'Pisotones eléctricos alrededor cargando 5 marcas para aturdir con el siguiente básico.',
        dodge: 'Camina en el límite exterior antes de que complete los 5 pisotones.',
      },
      4: {
        visual: 'Ruge brillando rojo/naranja limpiando todo CC y reduciendo 55-75% de daño normal.',
        dodge: 'El centro de tu Habilidad 1 hace daño verdadero que ignora su 4.',
      },
    },
  },
  bard: {
    movement: {
      wavePosition:
        '¡Regla clave contra Bardo!: NUNCA te pares alineada justo delante de un súbdito o de una pared detrás tuyo, porque su disparo (1) atraviesa y te aturde.',
      footwork:
        'Cuando veas un círculo dorado brillante crecer en el piso (su 4 - Ulti), sal del círculo con tu Habilidad 3 antes de quedar en estasis.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para bloquear sus básicos con meeps, su amarre (1) y su Ulti (4) mientras Bardo esté fuera.',
    },
    skills: {
      1: {
        visual: 'Dispara una onda dorada corta en línea recta; si golpea algo detrás (muro o súbdito) aturde.',
        dodge: 'Sepárate de tus súbditos y de las paredes, o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Deja un altar brillante en el suelo que cura al pisarlo.',
        dodge: 'Pisa el altar enemigo si está adelante sin riesgo para destruirlo.',
      },
      3: {
        visual: 'Abre un túnel brillante azul a través de una pared.',
        dodge: 'Nunca lo persigas por el túnel sin visión porque te espera con su 1 en la salida.',
      },
      4: {
        visual: 'Lanza un proyectil dorado lento que dibuja un círculo grande y congela a todos dentro 2.5s.',
        dodge: 'Camina fuera del círculo dorado o usa tu Habilidad 3 / 2 estando Bardo fuera.',
      },
    },
  },
  blitzcrank: {
    movement: {
      wavePosition:
        'Párate SIEMPRE detrás de al menos un súbdito aliado vivo. Si no tienes súbditos delante, retrocede hasta que llegue la siguiente oleada.',
      footwork:
        'Cuando Blitzcrank corra rápido hacia ti (su 2) rodeando la oleada para buscar ángulo de gancho, muévete por el lado opuesto de los súbditos.',
      mistFootwork:
        'Si te quedas sin súbditos delante, ten el dedo en tu Habilidad 2 para anular el gancho (1) en el aire si Blitzcrank está fuera del borde.',
    },
    skills: {
      1: {
        visual: 'Dispara su mano derecha amarilla/eléctrica muy rápido en línea recta.',
        dodge: 'Súbditos delante, Habilidad 3 lateral o Habilidad 2 si está fuera.',
      },
      2: {
        visual: 'Chispas azules que lo aceleran mucho brevemente (y luego lo ralentizan).',
        dodge: 'Apenas expire su velocidad queda muy lento: castígalo ahí.',
      },
      3: {
        visual: 'Su puño brilla naranja para levantarte al siguiente golpe.',
        dodge: 'Solo te alcanza si fallas en evitar el gancho.',
      },
      4: {
        visual: 'Estalla un círculo grande eléctrico azul alrededor suyo que rompe escudos y silencia.',
        dodge: 'Pelea después de que la gaste porque no tiene más daño sostenido.',
      },
    },
  },
  braum: {
    movement: {
      wavePosition:
        'Mantente detrás de súbditos para bloquear su disparo helado (1) y evita recibir 4 golpes seguidos (pasiva de aturdimiento).',
      footwork:
        'Cuando Braum levante su escudo azul hacia una dirección (su 3), camina o salta con tu Habilidad 3 por el otro costado para no perder el daño de tu 4.',
      mistFootwork:
        'Activa tu Habilidad 2 para anular su disparo helado (1) y la grieta glaciar de su 4 (Ulti) si Braum está fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Dispara un proyectil ancho de hielo azul desde su escudo que ralentiza.',
        dodge: 'Tápalo detrás de súbditos o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Salta directo hacia un aliado o súbdito dándose armadura y RM.',
        dodge: 'No cambia tu duelo: tu 1 hace daño verdadero.',
      },
      3: {
        visual: 'Pone un muro gigante de escudo azul mirando a un lado que destruye el primer proyectil.',
        dodge: 'Rodea hacia su espalda con tu Habilidad 3 antes de lanzar las agujas de tu 4.',
      },
      4: {
        visual: 'Golpea el piso creando una línea recta larga de grietas y pinchos de hielo.',
        dodge: 'Sal de la línea recta con tu Habilidad 3 lateral o bloquéala con tu Habilidad 2.',
      },
    },
  },
  fiddlesticks: {
    movement: {
      wavePosition:
        '¡Regla clave!: Mantén siempre los arbustos laterales con visión (centinelas). Si no lo ves en pantalla, no empujes solo bajo su torre porque puede saltar por encima de los muros con su 4.',
      footwork:
        'Cuando canalice su drenado de vida (2), guarda tu daño fuerte o corta con distancia, y aléjate de tus súbditos para que su cuervo silenciador (1/3) no rebote.',
      mistFootwork:
        'Activa tu Habilidad 2 al recibirlo por la RM extra y usa Zhonya (Estasis) o tu 3 para salir de su tormenta de cuervos (4).',
    },
    skills: {
      1: {
        visual: 'Apunta rápido con un cuervo oscuro que aplica Miedo (si sale de niebla sin visión, todas sus habilidades asustan).',
        dodge: 'Pon visión en muros y arbustos para anular su emboscada.',
      },
      2: {
        visual: 'Cuerdas verdes lo conectan con todo alrededor chupando vida mientras se queda quieto.',
        dodge: 'Aprovecha que está inmóvil para clavarle tu 1 de 4 cargas + Ignición.',
      },
      3: {
        visual: 'Corta en medialuna a distancia silenciando exactamente en el centro del corte.',
        dodge: 'Sal del centro de la medialuna caminando lateral o bloquéala con tu Habilidad 2.',
      },
      4: {
        visual: 'Tras canalizar 1.5s fuera de vista, parpadea rodeado de un círculo enorme de cuervos.',
        dodge: 'Usa Zhonya (Estasis) o sal del círculo de cuervos con tu Habilidad 3 al instante.',
      },
    },
  },
  janna: {
    movement: {
      wavePosition:
        'Juega por los costados lejos de tornados cargándose en línea recta detrás de los súbditos.',
      footwork:
        'Observa la dirección hacia donde apunta el remolino de viento en el piso (su 1) para caminar perpendicular al tornado.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero al entrar para que su tornado (1) ni su pájaro (2) ni el empujón de su 4 (si está fuera) puedan frenarte.',
    },
    skills: {
      1: {
        visual: 'Un remolino en el suelo se carga y luego vuela un tornado blanco largo en línea recta.',
        dodge: 'Camina en ángulo de 90° respecto a donde veas cargar el remolino, o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Proyectil de viento azul teledirigido que ralentiza.',
        dodge: 'Bloquéalo con tu Habilidad 2 estando Janna fuera.',
      },
      3: {
        visual: 'Escudo blanco grande sobre sí misma o su torre.',
        dodge: 'Tu daño sostenido lo rompe en 1 segundo.',
      },
      4: {
        visual: 'Anillo verde brillante gigante de viento que empuja lejos y cura en área.',
        dodge: 'Entra con tu Habilidad 3 / Cintomisil Hextech después de que gaste el empujón o anúlalo desde el borde de tu 2.',
      },
    },
  },
  kennen: {
    movement: {
      wavePosition:
        'Juega detrás de tus súbditos cuerpo a cuerpo para bloquear su shuriken eléctrico (1), y respeta si su básico brilla amarillo (5.º básico deja marca).',
      footwork:
        'Cuando acumules 2 marcas eléctricas sobre tu cuerpo (bolitas azules orbitando), retrocede 3 segundos para que no te aturda con la 3.ª marca.',
      mistFootwork:
        'Activa tu Habilidad 2 al entrar para ganar RM y anular sus shurikens (1) desde fuera. Si activa su tormenta eléctrica (4), sal del círculo con tu 3 o usa Zhonya (Estasis).',
    },
    skills: {
      1: {
        visual: 'Shuriken eléctrico azul muy rápido en línea recta.',
        dodge: 'Quédate detrás de súbditos o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Cada 5 básicos dispara uno eléctrico; al activar electrocuta a quienes ya tenían marca.',
        dodge: 'No te quedes a rango cuando tengas 2 marcas eléctricas en tu cuerpo.',
      },
      3: {
        visual: 'Se convierte en una bola de rayo azul muy rápida atravesando todo.',
        dodge: 'Guarda tu 4 (1.ª aguja) para ralentizarlo apenas termine la bola eléctrica.',
      },
      4: {
        visual: 'Invoca un círculo grande de tormenta eléctrica alrededor suyo que cae con rayos rápidos.',
        dodge: 'Sal del círculo eléctrico con tu Habilidad 3 o usa Zhonya (Estasis) 2.5s mientras dura.',
      },
    },
  },
  leona: {
    movement: {
      wavePosition:
        'Juega en rango medio lejos de su alcance cuando no tengas tu Habilidad 2 lista; recuerda que su espada (3) SÍ atraviesa súbditos.',
      footwork:
        'Apenas veas que apunta la espada dorada hacia ti (su 3) o marca un círculo de sol amarillo en el suelo (su 4), sal perpendicular con tu Habilidad 3.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando te vaya a lanzar su espada (3) o su rayo solar (4) desde fuera para anularlos por completo, y usa tu 1 de daño verdadero contra su escudo.',
    },
    skills: {
      1: {
        visual: 'Su escudo brilla amarillo para aturdirte en el siguiente golpe.',
        dodge: 'Contesta largo con tu 1 de 4 cargas porque no tiene daño sostenido.',
      },
      2: {
        visual: 'Un escudo dorado brillante la rodea aumentando muchísimo su armadura y RM antes de explotar.',
        dodge: 'El centro de tu Habilidad 1 hace daño verdadero que ignora su escudo.',
      },
      3: {
        visual: 'Dispara una espada de luz recta larga que atraviesa súbditos y la jala encima del último campeón.',
        dodge: 'Camina lateralmente o bloquéala con tu Habilidad 2 estando Leona fuera.',
      },
      4: {
        visual: 'Dibuja un círculo amarillo solar brillante en el suelo durante ~0.6s antes de caer un rayo aturdidor en el centro.',
        dodge: 'Sal del círculo con tu Habilidad 3 lateral o bloquéalo con tu Habilidad 2 si está fuera.',
      },
    },
  },
  lillia: {
    movement: {
      wavePosition:
        'Camina hacia ADENTRO pegada a su cuerpo o sal completamente afuera cuando gire su rama (1): el anillo exterior hace daño verdadero.',
      footwork:
        'Apenas veas que empieza a trotar lento girando o que lanza una semilla rodante (3), muévete lateralmente detrás de un súbdito.',
      mistFootwork:
        '¡Truco clave contra Lillia!: Si ya tienes polvo de sueño y Lillia lanza su Ulti (4) para dormirte, activa tu Habilidad 2 si está fuera del círculo para anular el proyectil de sueño.',
    },
    skills: {
      1: {
        visual: 'Gira su rama creando un círculo con un anillo exterior brillante azul/morado.',
        dodge: 'Pégate completamente al centro de su cuerpo con tu Habilidad 3 o sal fuera del anillo.',
      },
      2: {
        visual: 'Salta corto con su rama marcando un círculo pequeño en el suelo donde golpea fortísimo.',
        dodge: 'Sal del centro del círculo pequeño dando un paso lateral.',
      },
      3: {
        visual: 'Rueda una semilla brillante por el suelo en línea recta sin fin hasta chocar.',
        dodge: 'Bloquéala detrás de súbditos, camina de lado o usa tu Habilidad 2.',
      },
      4: {
        visual: 'Dispara un proyectil dormilón sobre quienes tengan polvo brillante (aparece un reloj circular de sueño de 1.5s antes de dormir).',
        dodge: 'Activa tu Habilidad 2 estando Lillia fuera o usa Zhonya (Estasis) justo al completarse la somnolencia.',
      },
    },
  },
  lulu: {
    movement: {
      wavePosition:
        'Sepárate de tus súbditos para que no use a Pix sobre un súbdito para disparar rayos lentos (1) desde ángulos raros.',
      footwork:
        'Cuando entres al nivel 5+, fuerza primero su transformación de ardilla (2 - Polimorfia) o su Ulti de vida extra (4) antes de gastar todas las cargas de tu 1.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero cuando te lances encima para bloquear su Polimorfia (2) y sus rayos (1) si Lulu queda fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Dos rayos morados en paralelo disparados desde Lulu y desde su hada Pix.',
        dodge: 'Camina en diagonal o anúlalos en el borde de tu Habilidad 2.',
      },
      2: {
        visual: 'Disparo pequeño que te transforma en ardilla impidiendo atacar ni usar habilidades 1.5s.',
        dodge: 'Activa tu Habilidad 2 justo en el borde mientras entras para que el proyectil de polimorfia desaparezca.',
      },
      3: {
        visual: 'Pix se pega a ella (escudo) o sobre ti.',
        dodge: 'Mantente en movimiento para que el doble rayo no te acierte.',
      },
      4: {
        visual: 'Destello verde gigante que agranda al objetivo dándole vida extra y levantando alrededor.',
        dodge: 'Salta con tu 3 apenas pase el levantamiento y derrite la vida extra con tu 1 + 4.',
      },
    },
  },
  milio: {
    movement: {
      wavePosition:
        'Párate por un costado de tus súbditos para que la bola de fuego pateada (1) no rebote detrás de un súbdito y explote encima tuyo.',
      footwork:
        'Cuando Milio patee la bola hacia ti, camina perpendicular de inmediato antes de que toque el piso.',
      mistFootwork:
        'Enciende tu Habilidad 2 al entrar en el borde delantero para ignorar su patada empujadora (1) mientras te acercas a matarlo.',
    },
    skills: {
      1: {
        visual: 'Patea una bola de fuego naranja en línea recta que empuja y rebota creando un círculo explosivo.',
        dodge: 'Aléjate de súbditos en línea, camina de lado o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Círculo de fogata naranja en el suelo que cura continuo y da alcance a aliados.',
        dodge: 'Sáltale encima dentro de tu Habilidad 2 porque no tiene movilidad.',
      },
      3: {
        visual: 'Escudo naranja con velocidad de movimiento.',
        dodge: 'Persíguelo con la 1.ª aguja de tu 4 para cancelar su velocidad.',
      },
      4: {
        visual: 'Onda cálida circular naranja que limpia todo CC de sus aliados y cura.',
        dodge: 'Como Gwen no depende de CC, simplemente ignora la limpieza y bórralo con tu daño.',
      },
    },
  },
  nami: {
    movement: {
      wavePosition:
        'Mantente en rango seguro fuera de su ola curativa/daño (2) y no camines en línea recta cuando prepare su burbuja.',
      footwork:
        'Apenas veas que dibuja un círculo pequeño azul de burbuja en el piso (su 1), sal caminando o con tu Habilidad 3 lateral sin perder tiempo.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero para bloquear su burbuja (1), su ola (2) y todo el maremoto gigante de su 4 (Ulti) si Nami está fuera.',
    },
    skills: {
      1: {
        visual: 'Lanza una pompa lenta en arco alto marcando un círculo azul en el piso antes de caer.',
        dodge: 'Es muy lenta: camina lateralmente apenas veas el círculo o anúlala con tu Habilidad 2.',
      },
      2: {
        visual: 'Chorros de agua que rebotan entre campeones curando aliados y dañando enemigos.',
        dodge: 'Activa tu Habilidad 2 si está fuera para cortar su rebote.',
      },
      3: {
        visual: 'Tres burbujas azules girando alrededor de Nami para ralentizar en sus básicos.',
        dodge: 'Enciende tu Habilidad 2 en el borde mientras entras.',
      },
      4: {
        visual: 'Invoca una ola marina enorme y ancha avanzando por la línea.',
        dodge: 'Sal lateralmente con tu Habilidad 3 o bloquéala por completo activando tu Habilidad 2 estando Nami fuera.',
      },
    },
  },
  nautilus: {
    movement: {
      wavePosition:
        'Juega siempre detrás de súbditos vivos para bloquear su ancla (1) y mantente alejada de las paredes para que no la use de impulso.',
      footwork:
        'Si te marca con la carga de profundidad (4 - círculo amarillo creciente bajo tus pies), usa tu Habilidad 3 hacia tu torre para no quedar vendida en mitad de línea.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando dispare el ancla (1) o su 4 (Ulti) desde fuera; en pelea cercana, tu 1 de daño verdadero derrite su escudo gigante.',
    },
    skills: {
      1: {
        visual: 'Arroja un ancla metálica ancha y larga en línea recta.',
        dodge: 'Quédate detrás de súbditos o anúlala en el aire con tu Habilidad 2.',
      },
      2: {
        visual: 'Escudo azul grueso alrededor suyo.',
        dodge: 'Tu daño verdadero de la 1 y tu pasiva porcentual lo destruyen rapidísimo.',
      },
      3: {
        visual: 'Tres anillos de olas explosivas que se expanden en círculo desde sus pies.',
        dodge: 'Mueve el trade cerca y derrítelo.',
      },
      4: {
        visual: 'Onda subterránea amarilla teledirigida que te persigue por el suelo y levanta al alcanzarte.',
        dodge: 'Activa tu Habilidad 2 si Nautilus está lejos y fuera del círculo cuando explote, o recíbela cerca de tu torre con Zhonya (Estasis).',
      },
    },
  },
  rakan: {
    movement: {
      wavePosition:
        'Juega separada de tus aliados/súbditos cuando amague saltar y no persigas si está cerca de un compañero al que pueda saltar con su 3.',
      footwork:
        'Apenas veas que aparece un círculo dorado en el piso bajo tus pies (su Entrada 2), sal inmediatamente hacia un costado con tu Habilidad 3 antes del segundo 0.5.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando choque por las resistencias extra y apunta tu 1 cargada justo al círculo donde caerá si decide entrar.',
    },
    skills: {
      1: {
        visual: 'Dispara una pluma verde brillante recta a rango corto.',
        dodge: 'Párate detrás de súbditos o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Salta hacia un punto dejando un círculo dorado visible en el suelo antes de levantar.',
        dodge: 'Usa tu Habilidad 3 para salir del círculo dorado al instante.',
      },
      3: {
        visual: 'Vuela rápido hacia un aliado dejándole un escudo.',
        dodge: 'Guarda la 1.ª aguja de tu 4 para seguirlo o evitar que escape.',
      },
      4: {
        visual: 'Se envuelve en brillo dorado/rosa corriendo rapidísimo encantando a todo lo que toca.',
        dodge: 'Sal de su trayectoria con tu Habilidad 3 o usa Zhonya (Estasis).',
      },
    },
  },
  sona: {
    movement: {
      wavePosition:
        'Mantén distancia de su rango en niveles 1-4 si tiene el aura verde o morada cargada. A nivel 5 la borras de un combo.',
      footwork:
        'Al entrar en nivel 5+, camina ligeramente en diagonal o ten el dedo en la 2 para que su onda amarilla (4 - Crescendo) no te aturda.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero al saltar con tu 3 encima para ignorar por completo su Crescendo (4) desde fuera.',
    },
    skills: {
      1: {
        visual: 'Dos rayos azules teledirigidos a los dos objetivos cercanos.',
        dodge: 'Bloquéalos en el borde de tu Habilidad 2 mientras avanzas.',
      },
      2: {
        visual: 'Aura circular verde que cura y da escudo.',
        dodge: 'Corta su curación con Ignición y remátala al instante.',
      },
      3: {
        visual: 'Aura morada que la acelera (su básico potenciado morado ralentiza).',
        dodge: 'Ralentízala con tu 4 (1.ª aguja) para alcanzarla.',
      },
      4: {
        visual: 'Onda musical rectangular brillante amarilla en línea recta que aturde bailando.',
        dodge: 'Sal lateralmente con tu Habilidad 3 o bloquéala por completo con tu Habilidad 2 estando fuera.',
      },
    },
  },
  soraka: {
    movement: {
      wavePosition:
        '¡Regla clave!: Nunca te quedes parada dentro de su círculo morado de silencio (3) porque al cerrarse te inmoviliza y apaga todas tus habilidades.',
      footwork:
        'Camina de lado apenas veas brillar una estrella verde cayendo del cielo (su 1) para que no se cure ni gane velocidad.',
      mistFootwork:
        'Activa tu Habilidad 2 cuando entres al borde para anular su estrella (1) y su silencio (3) si Soraka queda fuera del círculo.',
    },
    skills: {
      1: {
        visual: 'Cae una estrella verde lenta formando un círculo pequeño en el piso.',
        dodge: 'Sal del círculo al instante caminando lateralmente.',
      },
      2: {
        visual: 'Rayo verde hacia un aliado curándolo.',
        dodge: 'No aplica en 1v1; compra Orbe del Olvido en peleas de equipo.',
      },
      3: {
        visual: 'Zona circular morada estrellada en el piso que silencia dentro e inmoviliza tras 1.5s.',
        dodge: 'Sal del círculo morado caminando hacia un costado o con tu Habilidad 3 (si Soraka está fuera de tu 2, tampoco te silencia).',
      },
      4: {
        visual: 'Rayos verdes caen del cielo curando a todo el equipo rival.',
        dodge: 'Aplica Ignición en el all-in para que no alcance a salvarse.',
      },
    },
  },
  teemo: {
    movement: {
      wavePosition:
        'Cede la oleada 1-3 con Fuerzas Renovadas + Sobre la Marcha y compra Botas de Mercurio + Lente Revelador rojo apenas vuelvas a base.',
      footwork:
        '¡Truco clave contra el Cegamiento (1) de Teemo!: Su dardo cegador hace que falles tus básicos, pero NO hace fallar tu Habilidad 1 cargada ni tu Habilidad 4. Cuando entres, suelta habilidades.',
      mistFootwork:
        'Activa tu Habilidad 2 al entrar en el borde delantero para bloquear sus dardos cegadores (1) y sus básicos venenosos desde fuera; usa Lente Revelador para caminar sin pisar hongos (4).',
    },
    skills: {
      1: {
        visual: 'Dispara una cerbatana morada rápida que te ciega (tus básicos dicen "Fallido").',
        dodge: 'Bloquéala activando tu Habilidad 2 estando fuera; si ya te cegó, usa tu Habilidad 1 y 4 que sí golpean.',
      },
      2: {
        visual: 'Voltereta corta hacia adelante aumentando su velocidad de movimiento.',
        dodge: 'Usa tu 4 (1.ª aguja) para ralentizarlo al instante.',
      },
      3: {
        visual: 'Sus básicos dejan veneno morado y puede camuflarse quieto o en arbustos.',
        dodge: 'Tira el centro de tu Habilidad 1 y tu 4 hacia donde se volvió invisible en el arbusto.',
      },
      4: {
        visual: 'Arroja setas/hongos verdes explosivos invisibles que dejan nubes venenosas.',
        dodge: 'Cambia al Lente Revelador rojo para verlos y limpia el camino antes de lanzarte encima.',
      },
    },
  },
  thresh: {
    movement: {
      wavePosition:
        'Juega detrás de súbditos cuerpo a cuerpo para bloquear su Sentencia de Muerte (1) y no te pares pegada a su linterna si viene su jungla.',
      footwork:
        'Observa que Thresh gira la cadena medio segundo antes de lanzar el gancho (1): camina perpendicular o usa tu Habilidad 3 en cuanto empiece a girar la cadena.',
      mistFootwork:
        'Activa tu Habilidad 2 para anular su gancho (1) en el aire desde fuera y las paredes de su caja (4) si Thresh está fuera del borde.',
    },
    skills: {
      1: {
        visual: 'Gira la guadaña durante 0.5s y lanza una cadena verde larga en línea recta.',
        dodge: 'Ponte detrás de súbditos, da un paso perpendicular o bloquéala con tu Habilidad 2.',
      },
      2: {
        visual: 'Arroja una linterna verde brillante al suelo que da escudo y sirve de taxi a aliados.',
        dodge: 'Atento al río si tira la linterna atrás: suele significar que viene un gank.',
      },
      3: {
        visual: 'Barre en rectángulo corto hacia adelante o atrás cortando saltos.',
        dodge: 'Espera a que gaste este barrido si vas a saltar con tu Habilidad 3.',
      },
      4: {
        visual: 'Levanta un pentágono de 5 muros verdes fantasmales a su alrededor.',
        dodge: 'No rompas las paredes caminando sobre ellas; pelea en el centro con tu 1 de daño verdadero.',
      },
    },
  },
  velkoz: {
    movement: {
      wavePosition:
        'NUNCA te pares en línea recta detrás de un súbdito ni retrocedas en línea recta en rango medio, para evitar su geometría en T (1) y su grieta doble (2).',
      footwork:
        '¡Secreto para esquivar la 1 de Vel\'Koz!: Cuando dispare su rayo hacia ti y explote dividiéndose en 90°, camina EN DIAGONAL HACIA ÉL (entre el rayo central y los rayos divididos).',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero al entrar para anular sus rayos (1), su levantamiento (3) y TODO su rayo desintegrador (4) mientras Vel\'Koz siga fuera.',
    },
    skills: {
      1: {
        visual: 'Orbe morado que avanza y se divide exactamente en dos rayos perpendiculares formando una T.',
        dodge: 'Camina en diagonal hacia adelante acercándote a Vel\'Koz o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Abre una grieta recta brillante en el suelo que explota al instante y por segunda vez tras ~0.75s.',
        dodge: 'Sal lateralmente de la grieta antes de la segunda explosión.',
      },
      3: {
        visual: 'Círculo morado pequeño en el piso que explota tras ~0.75s levantando hacia atrás.',
        dodge: 'Camina fuera del círculo o usa tu Habilidad 3 lateral.',
      },
      4: {
        visual: 'Se queda totalmente quieto canalizando un rayo láser gigante morado que gira lento.',
        dodge: 'Activa tu Habilidad 2 estando fuera, o salta hacia su espalda con tu Habilidad 3 porque gira lento.',
      },
    },
  },
  yuumi: {
    movement: {
      wavePosition:
        'Presiona desde nivel 1 si está sola en Mid, o compra Corta-curas temprano si va acompañada en peleas.',
      footwork:
        'Camina hacia los costados cuando lance su proyectil guiado (1) o colócate detrás de tus súbditos para que explote en ellos.',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde cuando dispare las ondas de su 4 (Ulti) desde lejos para ignorar toda la ralentización y daño.',
    },
    skills: {
      1: {
        visual: 'Proyectil brillante morado/dorado teledirigido que gira suave en arco.',
        dodge: 'Ponte detrás de un súbdito o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Se pega a un campeón aliado volviéndose intocable.',
        dodge: 'Mata primero al campeón que la lleva y luego remata a Yuumi al instante.',
      },
      3: {
        visual: 'Escudo verde con velocidad de movimiento.',
        dodge: 'Usa la 1.ª aguja de tu 4 para ralentizar.',
      },
      4: {
        visual: 'Dispara 5 ondas doradas anchas sucesivas en cono.',
        dodge: 'Sal del cono con tu Habilidad 3 lateral o bloquéalas con tu Habilidad 2.',
      },
    },
  },
  zilean: {
    movement: {
      wavePosition:
        '¡Regla clave!: Si una bomba azul (1) se te pega encima, NO te acerques a tus súbditos ni aliados, y sal de su rango para que no te pegue la segunda bomba de stun.',
      footwork:
        'Cuando entres al nivel 5+, fuerza su reloj de resurrección (4) con 4 (1.ª) + 1 cargada, y prepara 4 cargas nuevas de tu 1 justo encima del cuerpo dorado mientras revive.',
      mistFootwork:
        'Activa tu Habilidad 2 al entrar en el borde para evitar que sus bombas (1) se te peguen en el cuerpo mientras Zilean esté fuera.',
    },
    skills: {
      1: {
        visual: 'Arroja un reloj bomba azul en arco con cuenta regresiva circular; 2 bombas juntas aturden en área.',
        dodge: 'Sal del círculo con tu Habilidad 3 o activa tu Habilidad 2 para que la bomba desaparezca si está fuera.',
      },
      2: {
        visual: 'Destello azul que reinicia el enfriamiento de sus bombas.',
        dodge: 'Respeta que casi siempre lanza doble bomba seguida: guarda tu 3 para esquivar la segunda.',
      },
      3: {
        visual: 'Ralentiza mucho al enemigo o acelera muchísimo a sí mismo.',
        dodge: 'Usa tu Habilidad 2 si te ralentiza desde fuera o alcanza con Cintomisil Hextech.',
      },
      4: {
        visual: 'Un reloj de arena dorado gira sobre el campeón; si muere en los próximos segundos revive con mucha vida.',
        dodge: 'Pega hasta forzar la muerte dorada, cuenta 2 segundos al lado del cuerpo y suelta tu 1 + 4 (2.ª y 3.ª) justo al levantarse.',
      },
    },
  },
  zyra: {
    movement: {
      wavePosition:
        'Sepárate de tus súbditos y pisa las semillas moradas del piso cuando Zyra no esté en rango para evitar que broten plantas.',
      footwork:
        'Camina perpendicular cuando lance sus raíces en línea recta (3) y aléjate de la zona enredada si ves crecer el zarzal gigante de su 4 (Ulti).',
      mistFootwork:
        'Activa tu Habilidad 2 en el borde delantero al entrar: mientras Zyra y sus plantas queden fuera del círculo, anulas sus raíces (3), sus espinas (1) y los disparos de todas sus plantas.',
    },
    skills: {
      1: {
        visual: 'Un rectángulo ancho de espinas moradas en el suelo que brota tras ~0.6s.',
        dodge: 'Camina fuera del rectángulo apenas aparezca o bloquéalo con tu Habilidad 2.',
      },
      2: {
        visual: 'Planta semillas moradas en el suelo que crecen como plantas escupidoras si les cae una habilidad.',
        dodge: 'Limpia las plantas con un básico rápido o ignóralas 4 segundos dentro de tu Habilidad 2.',
      },
      3: {
        visual: 'Dispara raíces enredaderas rectas por el suelo que atraviesan súbditos e inmovilizan.',
        dodge: 'Camina perpendicular con paso rápido o bloquéalas en el aire con tu Habilidad 2.',
      },
      4: {
        visual: 'Un círculo gigante de espinas moradas crece rápido bajo tus pies levantando por el aire tras ~2s.',
        dodge: 'Sal del círculo gigante con tu Habilidad 3 lateral apenas empiece a crecer el zarzal.',
      },
    },
  },
};
