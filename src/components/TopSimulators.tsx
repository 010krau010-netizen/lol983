import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  Crosshair,
  RotateCcw,
  MoveRight,
  Swords,
} from 'lucide-react';
import { DARIUS_SCENARIOS, JAX_SCENARIOS, TopSimulatorScenario } from '../data/championModes';

const OUTER_MIN = 12;
const OUTER_MAX = 23;
const HOOK_RANGE = 24;

export const DariusBladeSimulator: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(DARIUS_SCENARIOS[0].id);
  const [dariusX, setDariusX] = useState<number>(DARIUS_SCENARIOS[0].playerX);
  const [rivalX, setRivalX] = useState<number>(DARIUS_SCENARIOS[0].rivalX);
  const [stacks, setStacks] = useState<number>(DARIUS_SCENARIOS[0].stacks ?? 1);
  const [bladeActive, setBladeActive] = useState<boolean>(
    Boolean(DARIUS_SCENARIOS[0].activeEffect)
  );
  const [lastOutcome, setLastOutcome] = useState<string>(DARIUS_SCENARIOS[0].summary);

  const currentScenario: TopSimulatorScenario =
    DARIUS_SCENARIOS.find((s) => s.id === activeScenarioId) ?? DARIUS_SCENARIOS[0];

  const distance = Math.abs(rivalX - dariusX);
  const distanceUnits = Math.round(distance * 10);
  const inOuterSweetSpot = distance >= OUTER_MIN && distance <= OUTER_MAX;
  const inInnerHandle = distance < OUTER_MIN;
  const inHookRange = distance <= HOOK_RANGE;
  const noxianMight = stacks >= 5;

  const loadScenario = (sc: TopSimulatorScenario) => {
    setActiveScenarioId(sc.id);
    setDariusX(sc.playerX);
    setRivalX(sc.rivalX);
    setStacks(sc.stacks ?? 0);
    setBladeActive(Boolean(sc.activeEffect));
    setLastOutcome(sc.summary);
  };

  const handleCastQ = () => {
    setBladeActive(true);
    if (inOuterSweetSpot) {
      const nextStacks = Math.min(5, stacks + 1);
      setStacks(nextStacks);
      setLastOutcome(
        `¡Filo exterior de Diezmar (1) acertado! Curaste +15% de vida faltante y aplicaste sangrado (${nextStacks}/5 marcas${
          nextStacks === 5 ? ' · Poderío Noxiano ACTIVO' : ''
        }).`
      );
    } else if (inInnerHandle) {
      setLastOutcome(
        'Error de distancia: golpeaste con el mango interior (35% de daño, 0 curación y 0 marcas de Hemorragia). Da un paso atrás o usa Gancho (3) + 2.'
      );
    } else {
      setLastOutcome(
        'El rival quedó fuera del anillo de Diezmar (1). Acércate con Fantasmal o jálalo con Aprehender (3).'
      );
    }
  };

  const handleCastHook = () => {
    setBladeActive(false);
    if (!inHookRange) {
      setLastOutcome(
        'Aprehender (3) fallado: el rival está a más de 240 u. No gastes el gancho a ciegas; camina desde el arbusto o usa Fantasmal.'
      );
      return;
    }
    const direction = rivalX >= dariusX ? 1 : -1;
    const pulledRivalX = Math.max(20, Math.min(86, dariusX + direction * 17));
    setRivalX(pulledRivalX);
    const nextStacks = Math.min(5, stacks + 1);
    setStacks(nextStacks);
    setLastOutcome(
      `Gancho (3) conectado + Básico/2: el rival quedó ralentizado exactamente a 170 u en el filo exterior de tu Habilidad 1 (${nextStacks}/5 marcas).`
    );
  };

  const handleCastUlt = () => {
    const trueDmg = 180 + stacks * 95;
    if (noxianMight) {
      setLastOutcome(
        `¡Guillotina Noxiana (4) con 5 marcas! Infligiste ~${trueDmg} de daño verdadero puro. Al ejecutar al rival se reinicia el enfriamiento.`
      );
    } else {
      setLastOutcome(
        `Guillotina Noxiana (4) lanzada con ${stacks} marca(s): ~${trueDmg} daño verdadero. Conviene juntar 5 marcas antes para duplicar el remate.`
      );
    }
  };

  return (
    <section aria-label="Simulador de Darius Top">
      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-teal-400">
            Mecánica Central · Filo Exterior (1) y 5 Marcas de Hemorragia
          </p>
          <h2 className="mt-1 text-xl md:text-2xl font-semibold tracking-tight text-slate-100 text-balance">
            Simulador Táctico de Darius en Baron Lane
          </h2>
        </div>
        <p className="max-w-lg text-xs text-slate-400">
          La diferencia entre perder o hacer 1v2 con Darius en Top está en golpear siempre con el anillo rojo exterior de la 1 y llegar a 5 marcas.
        </p>
      </div>

      <div
        className="mb-6 flex flex-wrap gap-1.5 rounded-lg bg-[#111827] p-1.5 border border-slate-800"
        role="tablist"
        aria-label="Escenarios de simulador Darius"
      >
        {DARIUS_SCENARIOS.map((sc) => {
          const active = sc.id === activeScenarioId;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => loadScenario(sc)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-teal-400 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h3 className="text-base font-semibold text-slate-100">{currentScenario.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Rival: {currentScenario.rivalName} · Distancia:{' '}
                <span className="font-mono tabular-nums text-slate-200">{distanceUnits} u</span>
                <span aria-hidden="true"> · </span>
                Hemorragia:{' '}
                <span className="font-mono tabular-nums text-rose-300">{stacks}/5</span>
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium">
              {inOuterSweetSpot ? (
                <span className="inline-flex items-center gap-1.5 text-teal-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>En filo exterior (Cura + Marca)</span>
                </span>
              ) : inInnerHandle ? (
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>En mango interior (Sin cura)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>Fuera de alcance de 1</span>
                </span>
              )}
            </div>
          </div>

          <div className="my-5 overflow-hidden rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
            <svg
              viewBox="0 0 800 280"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Diagrama interactivo de la línea superior entre Darius y un rival"
            >
              <defs>
                <pattern id="topLaneGridDarius" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="0.7"
                    strokeOpacity="0.55"
                  />
                </pattern>
              </defs>

              <rect x="0" y="0" width="800" height="280" fill="url(#topLaneGridDarius)" />
              <rect x="0" y="92" width="800" height="96" fill="#131B2B" fillOpacity="0.7" />
              <line x1="0" y1="92" x2="800" y2="92" stroke="#283548" strokeWidth="1" />
              <line x1="0" y1="188" x2="800" y2="188" stroke="#283548" strokeWidth="1" />

              {/* Top bushes */}
              <rect x="230" y="64" width="90" height="24" rx="4" fill="#0F2922" stroke="#1E4E42" />
              <text x="275" y="80" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Plus Jakarta Sans">
                Arbusto Top
              </text>
              <rect x="460" y="64" width="90" height="24" rx="4" fill="#0F2922" stroke="#1E4E42" />
              <text x="505" y="80" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Plus Jakarta Sans">
                Arbusto Centro
              </text>

              {/* Turrets */}
              <rect x="16" y="114" width="26" height="52" rx="4" fill="#1E293B" stroke="#334155" />
              <text x="29" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans">
                Tu Torre
              </text>
              <rect x="758" y="114" width="26" height="52" rx="4" fill="#1E293B" stroke="#334155" />
              <text x="771" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans">
                Torre Rival
              </text>

              {/* Darius Diezmar (1) rings */}
              <g transform={`translate(${dariusX * 8}, 140)`}>
                {/* Outer blade sweet spot ring */}
                <circle
                  r={OUTER_MAX * 8}
                  fill={bladeActive ? 'rgba(244, 63, 94, 0.14)' : 'rgba(244, 63, 94, 0.05)'}
                  stroke="#F43F5E"
                  strokeWidth={bladeActive ? '2.5' : '1.5'}
                  strokeDasharray={bladeActive ? 'none' : '5 4'}
                />
                {/* Inner handle dead zone */}
                <circle
                  r={OUTER_MIN * 8}
                  fill="#0B0F17"
                  fillOpacity="0.55"
                  stroke="#64748B"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <text
                  x="0"
                  y={-(OUTER_MAX * 8) - 8}
                  textAnchor="middle"
                  fill="#FDA4AF"
                  fontSize="11"
                  fontFamily="JetBrains Mono"
                >
                  Anillo Filo Exterior (Hab. 1 · Diezmar)
                </text>
              </g>

              {/* Darius marker */}
              <g transform={`translate(${dariusX * 8}, 140)`}>
                <circle
                  r="18"
                  fill="#1F1215"
                  stroke={noxianMight ? '#F43F5E' : '#FB7185'}
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#FDA4AF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Outfit"
                >
                  DR
                </text>
                <text
                  x="0"
                  y="34"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans"
                >
                  Darius
                </text>
              </g>

              {/* Rival Top marker */}
              <g transform={`translate(${rivalX * 8}, 140)`}>
                <circle
                  r="18"
                  fill="#171E2E"
                  stroke={inOuterSweetSpot ? '#2DD4BF' : '#F59E0B'}
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#FBBF24"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Outfit"
                >
                  RV
                </text>
                <text
                  x="0"
                  y="34"
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans"
                >
                  Rival Top ({stacks}/5)
                </text>
              </g>

              <line x1="80" y1="252" x2="720" y2="252" stroke="#1E293B" strokeWidth="1" />
              <text x="80" y="268" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Zona de congelamiento
              </text>
              <text x="400" y="268" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Baron Lane (Top)
              </text>
              <text x="720" y="268" textAnchor="end" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Línea larga rival
              </text>
            </svg>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="text-xs font-medium text-slate-400">Resultado táctico en vivo</span>
              <span className="font-mono tabular-nums text-xs text-teal-300">
                {noxianMight
                  ? 'Poderío Noxiano (5/5) · +AD masivo'
                  : `${stacks}/5 marcas de Hemorragia`}
              </span>
            </div>
            <p className="text-slate-200 leading-relaxed">{lastOutcome}</p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="darius-pos-slider" className="text-xs font-medium text-slate-300">
                  Posición de Darius en Top
                </label>
                <span className="font-mono tabular-nums text-xs text-rose-300">
                  {Math.round(dariusX * 10)} u
                </span>
              </div>
              <input
                id="darius-pos-slider"
                type="range"
                min={20}
                max={82}
                value={dariusX}
                onChange={(e) => {
                  setBladeActive(false);
                  setDariusX(Number(e.target.value));
                }}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="darius-rival-slider" className="text-xs font-medium text-slate-300">
                  Posición del Rival Top
                </label>
                <span className="font-mono tabular-nums text-xs text-amber-300">
                  {Math.round(rivalX * 10)} u
                </span>
              </div>
              <input
                id="darius-rival-slider"
                type="range"
                min={24}
                max={88}
                value={rivalX}
                onChange={(e) => {
                  setBladeActive(false);
                  setRivalX(Number(e.target.value));
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCastQ}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-rose-400/15 border border-rose-400/50 text-rose-200 hover:bg-rose-400/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Swords className="h-3.5 w-3.5 shrink-0" />
                <span>Girar Diezmar (1)</span>
              </button>

              <button
                type="button"
                onClick={handleCastHook}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-slate-800/80 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MoveRight className="h-3.5 w-3.5 shrink-0" />
                <span>Gancho (3) + Slow (2)</span>
              </button>

              <button
                type="button"
                onClick={handleCastUlt}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-teal-400 text-slate-950 hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Crosshair className="h-4 w-4 shrink-0" />
                <span>Ejecutar con Guillotina Noxiana (4)</span>
              </button>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Nota de Challenger</span>
              <button
                type="button"
                onClick={() => loadScenario(currentScenario)}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reiniciar escenario</span>
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{currentScenario.tacticalNote}</p>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-800/70 text-xs">
              <div>
                <span className="text-slate-400 block">Valor de la jugada</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-teal-300">
                  {currentScenario.metricValue}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Rango óptimo de Filo (1)</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-slate-100">
                  120 u – 230 u
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const JaxCounterSimulator: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(JAX_SCENARIOS[0].id);
  const [jaxX, setJaxX] = useState<number>(JAX_SCENARIOS[0].playerX);
  const [rivalX, setRivalX] = useState<number>(JAX_SCENARIOS[0].rivalX);
  const [eActive, setEActive] = useState<boolean>(Boolean(JAX_SCENARIOS[0].activeEffect));
  const [dodgedCount, setDodgedCount] = useState<number>(JAX_SCENARIOS[0].stacks ?? 0);
  const [lastOutcome, setLastOutcome] = useState<string>(JAX_SCENARIOS[0].summary);

  const currentScenario: TopSimulatorScenario =
    JAX_SCENARIOS.find((s) => s.id === activeScenarioId) ?? JAX_SCENARIOS[0];

  const distance = Math.abs(rivalX - jaxX);
  const distanceUnits = Math.round(distance * 10);
  const inStunRange = distance <= 16;

  const loadScenario = (sc: TopSimulatorScenario) => {
    setActiveScenarioId(sc.id);
    setJaxX(sc.playerX);
    setRivalX(sc.rivalX);
    setEActive(Boolean(sc.activeEffect));
    setDodgedCount(sc.stacks ?? 0);
    setLastOutcome(sc.summary);
  };

  const handleToggleE = () => {
    if (eActive) {
      setEActive(false);
      if (inStunRange) {
        const bonus = dodgedCount * 20;
        setLastOutcome(
          `¡Aturdimiento de Contraataque (3) conectado! Rival aturdido 1 segundo (+${bonus}% de daño extra por ${dodgedCount} golpes esquivados).`
        );
      } else {
        setLastOutcome(
          'Detonaste Contraataque (3) fuera de rango del rival: fallaste el stun. Pre-carga la 3 y acércate con Salto (1) antes de soltarlo.'
        );
      }
      setDodgedCount(0);
    } else {
      setEActive(true);
      setLastOutcome(
        'Contraataque (3) girando: durante 2 segundos esquivas el 100% de ataques básicos y reduces daño en área.'
      );
    }
  };

  const handleLeapQ = () => {
    const nextX = rivalX >= jaxX ? Math.max(20, rivalX - 9) : Math.min(86, rivalX + 9);
    setJaxX(nextX);
    setLastOutcome(
      eActive
        ? 'Salto Golpe (1) + Potenciación (2) con Contraataque (3) activo: caíste directo encima listo para aturdir al instante.'
        : 'Salto Golpe (1) + Potenciación (2) conectado. Recuerda guardar una ruta de regreso a un súbdito aliado si tu 3 está en enfriamiento.'
    );
  };

  const handleEnemyAttack = () => {
    if (eActive) {
      const next = Math.min(5, dodgedCount + 1);
      setDodgedCount(next);
      setLastOutcome(
        `Ataque básico rival ESQUIVADO (0 de daño recibido). Contraataque (3) cargó +1 golpe esquivado (${next} acumulado/s) para potenciar el aturdimiento.`
      );
    } else {
      setLastOutcome(
        'Impacto recibido (~180 daño): Contraataque (3) estaba apagado. Usa Salto (1) hacia un súbdito atrás o juega en el arbusto hasta recuperarlo.'
      );
    }
  };

  return (
    <section aria-label="Simulador de Jax Top">
      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-teal-400">
            Mecánica Central · Contraataque (3) y Salto Golpe (1)
          </p>
          <h2 className="mt-1 text-xl md:text-2xl font-semibold tracking-tight text-slate-100 text-balance">
            Simulador Táctico de Jax en Baron Lane
          </h2>
        </div>
        <p className="max-w-lg text-xs text-slate-400">
          Domina cuándo pre-cargar Contraataque (3) antes de saltar con la 1 y cuándo guardar el Salto (1) para escapar tras el aturdimiento.
        </p>
      </div>

      <div
        className="mb-6 flex flex-wrap gap-1.5 rounded-lg bg-[#111827] p-1.5 border border-slate-800"
        role="tablist"
        aria-label="Escenarios de simulador Jax"
      >
        {JAX_SCENARIOS.map((sc) => {
          const active = sc.id === activeScenarioId;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => loadScenario(sc)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-teal-400 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h3 className="text-base font-semibold text-slate-100">{currentScenario.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Rival: {currentScenario.rivalName} · Distancia:{' '}
                <span className="font-mono tabular-nums text-slate-200">{distanceUnits} u</span>
                <span aria-hidden="true"> · </span>
                Esquivados:{' '}
                <span className="font-mono tabular-nums text-amber-300">{dodgedCount}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium">
              {eActive ? (
                <span className="inline-flex items-center gap-1.5 text-teal-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Contraataque activo (Esquiva 100%)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>Sin giro (3) · Cuida básicos</span>
                </span>
              )}
            </div>
          </div>

          <div className="my-5 overflow-hidden rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
            <svg
              viewBox="0 0 800 280"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Diagrama interactivo de la línea superior entre Jax y un rival"
            >
              <defs>
                <pattern id="topLaneGridJax" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="0.7"
                    strokeOpacity="0.55"
                  />
                </pattern>
              </defs>

              <rect x="0" y="0" width="800" height="280" fill="url(#topLaneGridJax)" />
              <rect x="0" y="92" width="800" height="96" fill="#131B2B" fillOpacity="0.7" />
              <line x1="0" y1="92" x2="800" y2="92" stroke="#283548" strokeWidth="1" />
              <line x1="0" y1="188" x2="800" y2="188" stroke="#283548" strokeWidth="1" />

              {/* Ally minion behind Jax for Q escape */}
              <g transform="translate(210, 140)">
                <polygon points="0,-11 11,0 0,11 -11,0" fill="#1E293B" stroke="#2DD4BF" strokeWidth="1.5" />
                <text x="0" y="28" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="Plus Jakarta Sans">
                  Súbdito Aliado (Salida 1)
                </text>
              </g>

              {/* Turrets */}
              <rect x="16" y="114" width="26" height="52" rx="4" fill="#1E293B" stroke="#334155" />
              <text x="29" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans">
                Tu Torre
              </text>
              <rect x="758" y="114" width="26" height="52" rx="4" fill="#1E293B" stroke="#334155" />
              <text x="771" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans">
                Torre Rival
              </text>

              {/* Jax Counter Strike (3) Aura */}
              {eActive && (
                <g transform={`translate(${jaxX * 8}, 140)`}>
                  <circle
                    r={16 * 8}
                    fill="rgba(251, 191, 36, 0.12)"
                    stroke="#FBBF24"
                    strokeWidth="2.2"
                    strokeDasharray="8 4"
                  />
                  <text
                    x="0"
                    y={-(16 * 8) - 8}
                    textAnchor="middle"
                    fill="#FDE68A"
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                  >
                    Habilidad 3: Contraataque (Radio de Stun)
                  </text>
                </g>
              )}

              {/* Jax marker */}
              <g transform={`translate(${jaxX * 8}, 140)`}>
                <circle r="18" fill="#1C1917" stroke="#FBBF24" strokeWidth="2.5" />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#FBBF24"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Outfit"
                >
                  JX
                </text>
                <text
                  x="0"
                  y="34"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans"
                >
                  Jax
                </text>
              </g>

              {/* Rival marker */}
              <g transform={`translate(${rivalX * 8}, 140)`}>
                <circle
                  r="18"
                  fill="#171E2E"
                  stroke={eActive && inStunRange ? '#2DD4BF' : '#F43F5E'}
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#FDA4AF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Outfit"
                >
                  RV
                </text>
                <text
                  x="0"
                  y="34"
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans"
                >
                  Rival Top
                </text>
              </g>

              <line x1="80" y1="252" x2="720" y2="252" stroke="#1E293B" strokeWidth="1" />
              <text x="80" y="268" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Ruta de escape (1)
              </text>
              <text x="400" y="268" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Baron Lane (Top)
              </text>
              <text x="720" y="268" textAnchor="end" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Zona de presión
              </text>
            </svg>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="text-xs font-medium text-slate-400">Resultado táctico en vivo</span>
              <span className="font-mono tabular-nums text-xs text-teal-300">
                {eActive && inStunRange
                  ? 'Rival dentro del radio de Stun (3)'
                  : eActive
                    ? 'Acércate con Salto (1) antes de soltar el Stun'
                    : 'Ventana sin Contraataque: juega con precaución'}
              </span>
            </div>
            <p className="text-slate-200 leading-relaxed">{lastOutcome}</p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="jax-pos-slider" className="text-xs font-medium text-slate-300">
                  Posición de Jax en Top
                </label>
                <span className="font-mono tabular-nums text-xs text-amber-300">
                  {Math.round(jaxX * 10)} u
                </span>
              </div>
              <input
                id="jax-pos-slider"
                type="range"
                min={20}
                max={84}
                value={jaxX}
                onChange={(e) => setJaxX(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="jax-rival-slider" className="text-xs font-medium text-slate-300">
                  Posición del Rival Top
                </label>
                <span className="font-mono tabular-nums text-xs text-rose-300">
                  {Math.round(rivalX * 10)} u
                </span>
              </div>
              <input
                id="jax-rival-slider"
                type="range"
                min={32}
                max={88}
                value={rivalX}
                onChange={(e) => setRivalX(Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleToggleE}
                className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  eActive
                    ? 'bg-amber-400/15 border-amber-400/50 text-amber-200 hover:bg-amber-400/25'
                    : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {eActive ? 'Soltar Stun Hab. 3' : 'Activar Contraataque (3)'}
              </button>

              <button
                type="button"
                onClick={handleLeapQ}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-slate-800/80 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MoveRight className="h-3.5 w-3.5 shrink-0" />
                <span>Salto (1) + Hab. 2</span>
              </button>

              <button
                type="button"
                onClick={handleEnemyAttack}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-teal-400 text-slate-950 hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Crosshair className="h-4 w-4 shrink-0" />
                <span>Probar ataque básico del rival</span>
              </button>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Nota de Challenger</span>
              <button
                type="button"
                onClick={() => loadScenario(currentScenario)}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reiniciar escenario</span>
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{currentScenario.tacticalNote}</p>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-800/70 text-xs">
              <div>
                <span className="text-slate-400 block">Resultado esperado</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-teal-300">
                  {currentScenario.metricValue}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Duración de Esquive (3)</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-slate-100">
                  2.0s + 1.0s Stun
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
