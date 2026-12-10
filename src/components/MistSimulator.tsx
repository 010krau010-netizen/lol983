import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, AlertTriangle, Crosshair, RotateCcw, MoveRight } from 'lucide-react';
import { MIST_SCENARIOS, MistScenario } from '../data/gwenMidData';

const W_RADIUS = 16;

export const MistSimulator: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(MIST_SCENARIOS[0].id);
  const [gwenX, setGwenX] = useState<number>(MIST_SCENARIOS[0].gwenX);
  const [mageX, setMageX] = useState<number>(MIST_SCENARIOS[0].mageX);
  const [wActive, setWActive] = useState<boolean>(MIST_SCENARIOS[0].wActive);
  const [wCenterX, setWCenterX] = useState<number>(MIST_SCENARIOS[0].wCenterX);
  const [wDraggedOnce, setWDraggedOnce] = useState<boolean>(false);
  const [usedE, setUsedE] = useState<boolean>(MIST_SCENARIOS[0].usedE);
  const [projectileState, setProjectileState] = useState<'idle' | 'flying' | 'blocked' | 'hit'>('idle');
  const [projectileX, setProjectileX] = useState<number>(MIST_SCENARIOS[0].mageX);
  const [lastOutcome, setLastOutcome] = useState<string>(
    'Activa tu Habilidad 2 colocándote en el borde delantero y prueba la habilidad del rival.'
  );

  const animRef = useRef<number | null>(null);

  const currentScenario: MistScenario =
    MIST_SCENARIOS.find((s) => s.id === activeScenarioId) ?? MIST_SCENARIOS[0];

  const isGwenInsideW = wActive && Math.abs(gwenX - wCenterX) <= W_RADIUS;
  const isMageOutsideW = !wActive || Math.abs(mageX - wCenterX) > W_RADIUS;
  const isGwenUntouchable = wActive && isGwenInsideW && isMageOutsideW;
  const isOptimalEdge = isGwenUntouchable && gwenX - wCenterX >= 6;
  const distanceUnits = Math.round(Math.abs(mageX - gwenX) * 10);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const loadScenario = (scenario: MistScenario) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setActiveScenarioId(scenario.id);
    setGwenX(scenario.gwenX);
    setMageX(scenario.mageX);
    setWActive(scenario.wActive);
    setWCenterX(scenario.wCenterX);
    setWDraggedOnce(false);
    setUsedE(scenario.usedE);
    setProjectileState('idle');
    setProjectileX(scenario.mageX);
    setLastOutcome(scenario.summary);
  };

  const handleMoveGwen = (newX: number) => {
    const clamped = Math.max(18, Math.min(88, newX));
    setGwenX(clamped);
    setProjectileState('idle');

    if (wActive && !wDraggedOnce && Math.abs(clamped - wCenterX) > W_RADIUS) {
      setWCenterX(clamped);
      setWDraggedOnce(true);
      setLastOutcome(
        'Saliste del borde de tu Habilidad 2: la Niebla se reubicó contigo una vez. Ya no volverá a moverse hasta el próximo enfriamiento.'
      );
    }
  };

  const handleToggleW = () => {
    setProjectileState('idle');
    if (wActive) {
      setWActive(false);
      setWDraggedOnce(false);
      setLastOutcome('Niebla Consagrada (2) desactivada. Tienes 18s de enfriamiento: juega atrás.');
    } else {
      setWActive(true);
      setWCenterX(Math.max(18, gwenX - 8));
      setWDraggedOnce(false);
      setLastOutcome(
        'Habilidad 2 activada colocando a Gwen en el borde delantero para ganar alcance sin exponer el círculo.'
      );
    }
  };

  const handleCastE = () => {
    setProjectileState('idle');
    const nextGwenX = Math.min(mageX - 6, gwenX + 14);
    setUsedE(true);
    setGwenX(nextGwenX);

    if (wActive && !wDraggedOnce && Math.abs(nextGwenX - wCenterX) > W_RADIUS) {
      setWCenterX(nextGwenX - 4);
      setWDraggedOnce(true);
      setLastOutcome(
        'Combo Habilidad 2 + Habilidad 3 ejecutado: saltaste hacia adelante y arrastraste la Niebla contigo. Sigues intocable.'
      );
    } else if (wActive) {
      setLastOutcome(
        'Habilidad 3 hacia adelante dentro del borde de la Niebla (2). Recortaste distancia para conectar la 1 con 4 cargas.'
      );
    } else {
      setLastOutcome('Usaste tu Habilidad 3 hacia adelante sin la 2 activa: cuida el control enemigo.');
    }
  };

  const handleFirePoke = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setProjectileState('flying');
    setProjectileX(mageX);

    const startX = mageX;
    const mistEdgeRight = wCenterX + W_RADIUS;
    const willBlock = isGwenUntouchable && startX > mistEdgeRight;
    const targetX = willBlock ? mistEdgeRight : gwenX;
    const startTime = performance.now();
    const duration = 380;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const current = startX + (targetX - startX) * t;
      setProjectileX(current);

      if (t < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else if (willBlock) {
        setProjectileState('blocked');
        setLastOutcome(
          'Habilidad bloqueada en el borde de la Niebla (2): 0 de daño recibido y el rival gastó su enfriamiento.'
        );
      } else {
        setProjectileState('hit');
        if (!wActive) {
          setLastOutcome(
            'Impacto recibido (~240 daño): tu Habilidad 2 estaba apagada. Retrocede hasta recuperar el enfriamiento.'
          );
        } else if (!isMageOutsideW) {
          setLastOutcome(
            'Impacto recibido: el rival entró dentro del círculo de tu Habilidad 2. Aunque te golpee, sigues teniendo Armadura y RM extra.'
          );
        } else {
          setLastOutcome(
            'Impacto recibido: Gwen quedó fuera del círculo de la Habilidad 2. Recoloca tu posición dentro del borde.'
          );
        }
      }
    };

    animRef.current = requestAnimationFrame(tick);
  };

  return (
    <section aria-label="Simulador de Habilidad 2">
      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-teal-400">
            Mecánica Central · Control de Borde (Habilidad 2)
          </p>
          <h2 className="mt-1 text-xl md:text-2xl font-semibold tracking-tight text-slate-100 text-balance">
            Simulador Táctico de Niebla Consagrada (2)
          </h2>
        </div>
        <p className="max-w-lg text-xs text-slate-400">
          La clave para ganar con Gwen en Wild Rift está en pararte en el borde delantero de tu Habilidad 2, nunca en el centro.
        </p>
      </div>

      {/* Scenario Selector Tabs */}
      <div
        className="mb-6 flex flex-wrap gap-1.5 rounded-lg bg-[#111827] p-1.5 border border-slate-800"
        role="tablist"
        aria-label="Escenarios de simulador Habilidad 2"
      >
        {MIST_SCENARIOS.map((sc) => {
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

      {/* Two-Zone Sandbox Layout: 62% Stage / 38% Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Left Zone: Interactive Mid Lane Stage */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h3 className="text-base font-semibold text-slate-100">{currentScenario.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Rival: {currentScenario.rivalName} · Distancia:{' '}
                <span className="font-mono tabular-nums text-slate-200">{distanceUnits} u</span>
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium">
              {isGwenUntouchable ? (
                <span className="inline-flex items-center gap-1.5 text-teal-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Intocable desde fuera</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>Expuesta (dentro de rango)</span>
                </span>
              )}
            </div>
          </div>

          {/* Interactive SVG Mid Lane Canvas */}
          <div className="my-5 overflow-hidden rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
            <svg
              viewBox="0 0 800 280"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Diagrama interactivo de la calle central entre Gwen y un campeón rival"
            >
              <defs>
                <radialGradient id="mistFill" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.06" />
                  <stop offset="75%" stopColor="#2DD4BF" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.32" />
                </radialGradient>
                <pattern id="laneGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="0.7"
                    strokeOpacity="0.55"
                  />
                </pattern>
              </defs>

              {/* Background grid & lane floor */}
              <rect x="0" y="0" width="800" height="280" fill="url(#laneGrid)" />
              <rect x="0" y="92" width="800" height="96" fill="#131B2B" fillOpacity="0.7" />
              <line x1="0" y1="92" x2="800" y2="92" stroke="#283548" strokeWidth="1" />
              <line x1="0" y1="188" x2="800" y2="188" stroke="#283548" strokeWidth="1" />

              {/* Ally turret marker (Left) */}
              <rect x="16" y="114" width="26" height="52" rx="4" fill="#1E293B" stroke="#334155" />
              <text x="29" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans">
                Tu Torre
              </text>

              {/* Enemy turret marker (Right) */}
              <rect x="758" y="114" width="26" height="52" rx="4" fill="#1E293B" stroke="#334155" />
              <text x="771" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans">
                Torre Rival
              </text>

              {/* Center Cannon Minion */}
              <g transform="translate(460, 140)">
                <polygon points="0,-12 12,0 0,12 -12,0" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
                <text x="0" y="29" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="Plus Jakarta Sans">
                  Súbdito Cañón
                </text>
              </g>

              {/* Gwen Hallowed Mist (2) Circle */}
              {wActive && (
                <g transform={`translate(${wCenterX * 8}, 140)`}>
                  <circle
                    r={W_RADIUS * 8}
                    fill="url(#mistFill)"
                    stroke="#2DD4BF"
                    strokeWidth="2"
                    strokeDasharray={wDraggedOnce ? '6 4' : 'none'}
                  />
                  <path
                    d={`M ${(W_RADIUS * 8) * 0.45} -${(W_RADIUS * 8) * 0.88} A ${W_RADIUS * 8} ${W_RADIUS * 8} 0 0 1 ${(W_RADIUS * 8) * 0.45} ${(W_RADIUS * 8) * 0.88}`}
                    fill="none"
                    stroke="#5EEAD4"
                    strokeWidth="4"
                    strokeOpacity="0.65"
                  />
                  <text
                    x="0"
                    y={-(W_RADIUS * 8) - 10}
                    textAnchor="middle"
                    fill="#5EEAD4"
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                  >
                    Habilidad 2: Niebla Consagrada {wDraggedOnce ? '(Reubicada)' : ''}
                  </text>
                </g>
              )}

              {/* Gwen Marker */}
              <g transform={`translate(${gwenX * 8}, 140)`}>
                <circle r="18" fill="#0F172A" stroke="#2DD4BF" strokeWidth="2.5" />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#2DD4BF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Outfit"
                >
                  GW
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
                  Gwen
                </text>
                {usedE && (
                  <text
                    x="0"
                    y="-26"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="JetBrains Mono"
                  >
                    Hab. 3 + Rango
                  </text>
                )}
              </g>

              {/* Enemy Rival Marker */}
              <g transform={`translate(${mageX * 8}, 140)`}>
                <circle
                  r="18"
                  fill="#1F1612"
                  stroke={isMageOutsideW ? '#F59E0B' : '#EF4444'}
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
                  Rival Mid
                </text>
              </g>

              {/* Enemy Projectile */}
              {projectileState !== 'idle' && (
                <g transform={`translate(${projectileX * 8}, 140)`}>
                  <circle
                    r="8"
                    fill={projectileState === 'blocked' ? '#2DD4BF' : '#F59E0B'}
                    fillOpacity={projectileState === 'blocked' ? 0.35 : 0.9}
                    stroke={projectileState === 'blocked' ? '#99F6E4' : '#FDE68A'}
                    strokeWidth="2"
                  />
                  {projectileState === 'blocked' && (
                    <text
                      x="0"
                      y="-16"
                      textAnchor="middle"
                      fill="#5EEAD4"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans"
                    >
                      Anulado
                    </text>
                  )}
                  {projectileState === 'hit' && (
                    <text
                      x="0"
                      y="-16"
                      textAnchor="middle"
                      fill="#FCA5A5"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans"
                    >
                      -240 HP
                    </text>
                  )}
                </g>
              )}

              <line x1="80" y1="252" x2="720" y2="252" stroke="#1E293B" strokeWidth="1" />
              <text x="80" y="268" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Zona segura
              </text>
              <text x="400" y="268" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Centro de Mid (Wild Rift)
              </text>
              <text x="720" y="268" textAnchor="end" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">
                Zona rival
              </text>
            </svg>
          </div>

          {/* Live Tactical Readout */}
          <div className="pt-4 border-t border-slate-800/80 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="text-xs font-medium text-slate-400">Resultado táctico en vivo</span>
              <span className="font-mono tabular-nums text-xs text-teal-300">
                {isOptimalEdge
                  ? 'Borde óptimo · +Armadura/RM activa'
                  : isGwenUntouchable
                    ? 'Protegida (acércate al borde frontal)'
                    : 'Sin inmunidad al poke'}
              </span>
            </div>
            <p className="text-slate-200 leading-relaxed">{lastOutcome}</p>
          </div>
        </div>

        {/* Right Zone: Controls & Concept Deck */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="gwen-pos-slider" className="text-xs font-medium text-slate-300">
                  Posición de Gwen en línea
                </label>
                <span className="font-mono tabular-nums text-xs text-teal-300">
                  {Math.round(gwenX * 10)} u
                </span>
              </div>
              <input
                id="gwen-pos-slider"
                type="range"
                min={18}
                max={86}
                value={gwenX}
                onChange={(e) => handleMoveGwen(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="mage-pos-slider" className="text-xs font-medium text-slate-300">
                  Posición del Rival en línea
                </label>
                <span className="font-mono tabular-nums text-xs text-amber-300">
                  {Math.round(mageX * 10)} u
                </span>
              </div>
              <input
                id="mage-pos-slider"
                type="range"
                min={35}
                max={90}
                value={mageX}
                onChange={(e) => {
                  setProjectileState('idle');
                  setMageX(Number(e.target.value));
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleToggleW}
                className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  wActive
                    ? 'bg-teal-400/15 border-teal-400/50 text-teal-200 hover:bg-teal-400/25'
                    : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {wActive ? 'Apagar Hab. 2 (Niebla)' : 'Activar Hab. 2 (Niebla)'}
              </button>

              <button
                type="button"
                onClick={handleCastE}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-slate-800/80 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MoveRight className="h-3.5 w-3.5 shrink-0" />
                <span>Saltar con Hab. 3</span>
              </button>

              <button
                type="button"
                onClick={handleFirePoke}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-teal-400 text-slate-950 hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Crosshair className="h-4 w-4 shrink-0" />
                <span>Probar habilidad del rival</span>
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
                <span className="text-slate-400 block">Vida ahorrada</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-teal-300">
                  +{currentScenario.hpSaved} HP
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Enfriamiento Hab. 2</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-slate-100">
                  18s → 12s
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
