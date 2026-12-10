import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Plus, Trash2, RotateCcw, Search, X, ChevronDown } from 'lucide-react';
import {
  MidMatchup,
  matchesChampionSearch,
  normalizeChampionSearch,
} from '../data/gwenMidData';
import { CHAMPION_MODES, PlayerChampionId } from '../data/championModes';

interface RankedLogEntry {
  id: string;
  playerChampion: PlayerChampionId;
  champion: string;
  result: 'Victoria' | 'Derrota';
  earlyDeaths: number;
  boughtCorrectBoots: boolean;
  note: string;
  createdAt: string;
}

const CHECKLIST_STORAGE_PREFIX = 'niebla_tactica_checklist_v2_';
const LEGACY_CHECKLIST_KEY = 'niebla_tactica_checklist_v1';
const LOGS_STORAGE_KEY = 'niebla_tactica_logs_v1';

interface PreGameProps {
  playerChampion: PlayerChampionId;
  selectedMatchup: MidMatchup;
}

interface LoggerProps {
  playerChampion: PlayerChampionId;
  matchups: MidMatchup[];
  selectedMatchup: MidMatchup;
}

export const PreGameAndWaves: React.FC<PreGameProps> = ({
  playerChampion,
  selectedMatchup,
}) => {
  const champConfig = CHAMPION_MODES[playerChampion];
  const [waveMode, setWaveMode] = useState<'ranged' | 'melee'>(selectedMatchup.waveStyle);
  const [selectedWave, setSelectedWave] = useState<number>(1);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved =
        localStorage.getItem(`${CHECKLIST_STORAGE_PREFIX}${playerChampion}`) ??
        (playerChampion === 'gwen_mid' ? localStorage.getItem(LEGACY_CHECKLIST_KEY) : null);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(`${CHECKLIST_STORAGE_PREFIX}${playerChampion}`) ??
        (playerChampion === 'gwen_mid' ? localStorage.getItem(LEGACY_CHECKLIST_KEY) : null);
      setCheckedIds(saved ? JSON.parse(saved) : []);
    } catch {
      setCheckedIds([]);
    }
  }, [playerChampion]);

  useEffect(() => {
    setWaveMode(selectedMatchup.waveStyle);
  }, [selectedMatchup]);

  useEffect(() => {
    try {
      localStorage.setItem(
        `${CHECKLIST_STORAGE_PREFIX}${playerChampion}`,
        JSON.stringify(checkedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds, playerChampion]);

  const activeWavePlan =
    waveMode === 'ranged' ? champConfig.wavePlanRanged : champConfig.wavePlanMelee;
  const activeWave = activeWavePlan.find((w) => w.wave === selectedWave) ?? activeWavePlan[0];

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      {/* 5 Pre-Game Points Explained Clearly */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
          <div>
            <p className="text-xs font-medium text-teal-400">
              Preparación para {champConfig.displayName} (vs {selectedMatchup.champion})
            </p>
            <h2 className="mt-1 text-xl md:text-2xl font-semibold text-slate-100">
              Los 5 Puntos Clave Antes de Entrar a la Grieta
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono tabular-nums text-xs text-slate-400">
              {checkedIds.length} / {champConfig.checklist.length} listos
            </span>
            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reiniciar</span>
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-slate-800/80">
          {champConfig.checklist.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <div key={item.id} className="py-5 first:pt-4 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className="w-full flex items-start gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-teal-400 bg-teal-400 text-slate-950'
                        : 'border-slate-700 bg-[#0B0F17] text-transparent group-hover:border-slate-500'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex-1 space-y-2.5">
                    <h3
                      className={`text-sm md:text-base font-semibold transition-colors ${
                        checked ? 'text-slate-400 line-through' : 'text-slate-100'
                      }`}
                    >
                      {item.text}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.why}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs leading-relaxed">
                      <div>
                        <span className="font-semibold text-amber-300 block mb-0.5">
                          Si enfrentas Poke / Rango (Mago o Tirador)
                        </span>
                        <span className="text-slate-300">{item.ifPoke}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-teal-300 block mb-0.5">
                          Si enfrentas Luchador / Asesino / Tanque
                        </span>
                        <span className="text-slate-300">{item.ifMelee}</span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Simplified Waves 1-4 Guide */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-6 md:p-7">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-teal-400">
              Primeros 3 Minutos · {champConfig.displayName} · Gestión de Oleadas
            </p>
            <h2 className="mt-1 text-xl md:text-2xl font-semibold text-slate-100">
              Plan de Oleadas 1 a 4 en Wild Rift 7.3g
            </h2>
          </div>

          <div
            className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] p-1 self-start md:self-auto"
            role="tablist"
            aria-label="Tipo de rival en línea"
          >
            <button
              type="button"
              role="tab"
              aria-selected={waveMode === 'ranged'}
              onClick={() => setWaveMode('ranged')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                waveMode === 'ranged'
                  ? 'bg-teal-400 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {champConfig.waveRangedLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={waveMode === 'melee'}
              onClick={() => setWaveMode('melee')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                waveMode === 'melee'
                  ? 'bg-teal-400 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {champConfig.waveMeleeLabel}
            </button>
          </div>
        </div>

        <div
          className="mb-5 grid grid-cols-2 sm:grid-cols-4 gap-2"
          role="tablist"
          aria-label="Oleadas tempranas"
        >
          {activeWavePlan.map((w) => {
            const active = w.wave === selectedWave;
            return (
              <button
                key={w.wave}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedWave(w.wave)}
                className={`rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-teal-400/60 bg-teal-400/10 text-slate-100'
                    : 'border-slate-800 bg-[#0B0F17] text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">Oleada {w.wave}</span>
                  <span className="font-mono tabular-nums text-teal-300">{w.timestamp}</span>
                </div>
                <div className="mt-0.5 text-xs text-slate-400 truncate">{w.hpGoal}</div>
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-800/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono tabular-nums text-xs text-teal-300">
                Minuto {activeWave.timestamp} · {activeWave.minions}
              </span>
              <h3 className="mt-0.5 text-lg font-semibold text-slate-100">
                Objetivo: {activeWave.waveState}
              </h3>
            </div>
            <span className="font-mono tabular-nums text-xs font-semibold text-slate-200">
              {activeWave.hpGoal}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="text-xs font-semibold text-teal-300">Qué debes hacer</h4>
              <p className="mt-1 text-slate-200 leading-relaxed">{activeWave.action}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-rose-300">Qué debes evitar</h4>
              <p className="mt-1 text-slate-300 leading-relaxed">{activeWave.avoid}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const MatchLogger: React.FC<LoggerProps> = ({
  playerChampion,
  matchups,
  selectedMatchup,
}) => {
  const champConfig = CHAMPION_MODES[playerChampion];
  const [logs, setLogs] = useState<RankedLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LOGS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((entry) => ({
        ...entry,
        playerChampion:
          entry.playerChampion === 'darius_top' ||
          entry.playerChampion === 'jax_top' ||
          entry.playerChampion === 'gwen_mid'
            ? entry.playerChampion
            : 'gwen_mid',
        boughtCorrectBoots:
          typeof entry.boughtCorrectBoots === 'boolean'
            ? entry.boughtCorrectBoots
            : Boolean(entry.boughtMercs),
      }));
    } catch {
      return [];
    }
  });

  const [champScopeFilter, setChampScopeFilter] = useState<'actual' | 'todos'>('actual');
  const [logFilter, setLogFilter] = useState<'Todas' | 'Victoria' | 'Derrota'>('Todas');
  const [champion, setChampion] = useState<string>(selectedMatchup.champion);
  const [champInput, setChampInput] = useState<string>(selectedMatchup.champion);
  const [champDropdownOpen, setChampDropdownOpen] = useState<boolean>(false);
  const [champHighlightIndex, setChampHighlightIndex] = useState<number>(0);
  const champBoxRef = useRef<HTMLDivElement>(null);
  const champInputRef = useRef<HTMLInputElement>(null);

  const [result, setResult] = useState<'Victoria' | 'Derrota'>('Victoria');
  const [earlyDeaths, setEarlyDeaths] = useState<number>(0);
  const [boughtCorrectBoots, setBoughtCorrectBoots] = useState<boolean>(true);
  const [note, setNote] = useState<string>('');

  useEffect(() => {
    setChampion(selectedMatchup.champion);
    setChampInput(selectedMatchup.champion);
    setChampDropdownOpen(false);
  }, [selectedMatchup]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (champBoxRef.current && !champBoxRef.current.contains(event.target as Node)) {
        setChampDropdownOpen(false);
        setChampInput((current) => {
          const trimmed = current.trim();
          if (!trimmed) return champion;
          const norm = normalizeChampionSearch(trimmed);
          const exact = matchups.find(
            (m) => normalizeChampionSearch(m.champion) === norm
          );
          if (exact) {
            setChampion(exact.champion);
            return exact.champion;
          }
          const fuzzyMatches = matchups.filter((m) =>
            matchesChampionSearch(m.champion, m.archetype, trimmed)
          );
          if (fuzzyMatches.length === 1) {
            setChampion(fuzzyMatches[0].champion);
            return fuzzyMatches[0].champion;
          }
          return champion;
        });
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [champion, matchups]);

  const filteredRivals = useMemo(() => {
    const trimmed = champInput.trim();
    if (!trimmed || trimmed === champion) {
      return matchups;
    }
    return matchups.filter((m) =>
      matchesChampionSearch(m.champion, m.archetype, trimmed)
    );
  }, [champInput, champion, matchups]);

  const handleSelectRival = (name: string) => {
    setChampion(name);
    setChampInput(name);
    setChampDropdownOpen(false);
    setChampHighlightIndex(0);
  };

  useEffect(() => {
    try {
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // Ignore storage quota errors
    }
  }, [logs]);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = champInput.trim();
    let resolvedChampion = champion;
    if (trimmed) {
      const norm = normalizeChampionSearch(trimmed);
      const exact = matchups.find(
        (m) => normalizeChampionSearch(m.champion) === norm
      );
      if (exact) {
        resolvedChampion = exact.champion;
      } else if (filteredRivals.length === 1 && trimmed !== champion) {
        resolvedChampion = filteredRivals[0].champion;
      } else if (trimmed !== champion) {
        resolvedChampion = trimmed;
      }
    }

    const entry: RankedLogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      playerChampion,
      champion: resolvedChampion,
      result,
      earlyDeaths: Math.max(0, Math.min(15, earlyDeaths)),
      boughtCorrectBoots,
      note: note.trim() || 'Sin nota adicional.',
      createdAt: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
      }),
    };
    setChampion(resolvedChampion);
    setChampInput(resolvedChampion);
    setChampDropdownOpen(false);
    setLogs((prev) => [entry, ...prev]);
    setNote('');
    setEarlyDeaths(0);
  };

  const handleDeleteLog = (id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const scopedLogs = useMemo(() => {
    if (champScopeFilter === 'todos') return logs;
    return logs.filter((l) => l.playerChampion === playerChampion);
  }, [logs, champScopeFilter, playerChampion]);

  const filteredLogs = useMemo(() => {
    if (logFilter === 'Todas') return scopedLogs;
    return scopedLogs.filter((l) => l.result === logFilter);
  }, [scopedLogs, logFilter]);

  const stats = useMemo(() => {
    if (scopedLogs.length === 0) {
      return { winrate: 0, avgEarlyDeaths: '0.0', bootRate: 0 };
    }
    const wins = scopedLogs.filter((l) => l.result === 'Victoria').length;
    const deathsSum = scopedLogs.reduce((acc, l) => acc + l.earlyDeaths, 0);
    const bootCount = scopedLogs.filter((l) => l.boughtCorrectBoots).length;
    return {
      winrate: Math.round((wins / scopedLogs.length) * 100),
      avgEarlyDeaths: (deathsSum / scopedLogs.length).toFixed(1),
      bootRate: Math.round((bootCount / scopedLogs.length) * 100),
    };
  }, [scopedLogs]);

  return (
    <section className="rounded-xl border border-slate-800 bg-[#111827] p-6 md:p-7">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-teal-400">
            {champConfig.loggerSubtitle}
          </p>
          <h2 className="mt-1 text-xl md:text-2xl font-semibold text-slate-100">
            {champConfig.loggerTitle}
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
          <button
            type="button"
            onClick={() => setChampScopeFilter('actual')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              champScopeFilter === 'actual'
                ? 'bg-teal-400 text-slate-950 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Solo {champConfig.displayName}
          </button>
          <button
            type="button"
            onClick={() => setChampScopeFilter('todos')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              champScopeFilter === 'todos'
                ? 'bg-teal-400 text-slate-950 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Todos ({logs.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pb-5 border-b border-slate-800/80">
        <div>
          <span className="text-xs text-slate-400 block">
            Winrate ({champScopeFilter === 'actual' ? champConfig.displayName : 'Global'})
          </span>
          <span className="mt-1 block font-mono tabular-nums text-xl font-bold text-teal-300">
            {stats.winrate}%
          </span>
        </div>
        <div>
          <span className="text-xs text-slate-400 block">Muertes pre-Nv.5</span>
          <span className="mt-1 block font-mono tabular-nums text-xl font-bold text-slate-100">
            {stats.avgEarlyDeaths}
          </span>
        </div>
        <div>
          <span className="text-xs text-slate-400 block">Botas defensivas</span>
          <span className="mt-1 block font-mono tabular-nums text-xl font-bold text-slate-100">
            {stats.bootRate}%
          </span>
        </div>
      </div>

      <form onSubmit={handleAddLog} className="pt-5 pb-6 border-b border-slate-800/80 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div ref={champBoxRef} className="relative">
            <label htmlFor="log-champ" className="block text-xs text-slate-400 mb-1">
              Rival en {champConfig.laneLabel}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
              <input
                ref={champInputRef}
                id="log-champ"
                type="text"
                role="combobox"
                aria-expanded={champDropdownOpen}
                aria-controls="log-champ-listbox"
                aria-autocomplete="list"
                value={champInput}
                onFocus={(e) => {
                  setChampDropdownOpen(true);
                  setChampHighlightIndex(0);
                  e.currentTarget.select();
                }}
                onChange={(e) => {
                  setChampInput(e.target.value);
                  setChampDropdownOpen(true);
                  setChampHighlightIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setChampDropdownOpen(true);
                    const maxIdx = Math.max(0, filteredRivals.length - 1);
                    setChampHighlightIndex((prev) => Math.min(prev + 1, maxIdx));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setChampHighlightIndex((prev) => Math.max(prev - 1, 0));
                  } else if (e.key === 'Enter' && champDropdownOpen) {
                    e.preventDefault();
                    if (filteredRivals[champHighlightIndex]) {
                      handleSelectRival(filteredRivals[champHighlightIndex].champion);
                    } else if (champInput.trim()) {
                      handleSelectRival(champInput.trim());
                    }
                  } else if (e.key === 'Escape') {
                    setChampDropdownOpen(false);
                    setChampInput(champion);
                  }
                }}
                placeholder="Buscar rival..."
                className="w-full rounded-lg border border-slate-800 bg-[#0B0F17] py-2 pl-8 pr-7 text-xs text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
              />
              {champInput ? (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda de rival"
                  onClick={() => {
                    setChampInput('');
                    setChampDropdownOpen(true);
                    setChampHighlightIndex(0);
                    champInputRef.current?.focus();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  aria-label="Mostrar lista de campeones"
                  onClick={() => {
                    setChampDropdownOpen((prev) => !prev);
                    champInputRef.current?.focus();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {champDropdownOpen && (
              <div
                id="log-champ-listbox"
                role="listbox"
                className="absolute left-0 right-0 top-full mt-1 z-30 max-h-56 overflow-y-auto rounded-lg border border-slate-700 bg-[#0B0F17] py-1 shadow-xl"
              >
                {filteredRivals.length === 0 ? (
                  <div className="px-3 py-2 text-xs text-slate-400">
                    <p className="mb-1.5">Sin coincidencia exacta en la lista.</p>
                    {champInput.trim() && (
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleSelectRival(champInput.trim())}
                        className="w-full rounded bg-teal-400/15 px-2.5 py-1.5 text-left text-xs font-medium text-teal-200 hover:bg-teal-400/25 cursor-pointer"
                      >
                        Registrar como "{champInput.trim()}"
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    {filteredRivals.map((m, idx) => {
                      const isSelected = m.champion === champion;
                      const isHighlighted = idx === champHighlightIndex;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseDown={(e) => e.preventDefault()}
                          onMouseEnter={() => setChampHighlightIndex(idx)}
                          onClick={() => handleSelectRival(m.champion)}
                          className={`w-full px-3 py-1.5 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                            isHighlighted || isSelected
                              ? 'bg-teal-400/15 text-teal-200'
                              : 'text-slate-200 hover:bg-slate-800/80'
                          }`}
                        >
                          <span className="font-medium truncate">{m.champion}</span>
                          <span className="text-[11px] text-slate-500 shrink-0">
                            {m.archetype}
                          </span>
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      role="option"
                      aria-selected={champion === champConfig.loggerOtherRivalLabel}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSelectRival(champConfig.loggerOtherRivalLabel)}
                      className="w-full border-t border-slate-800/80 px-3 py-1.5 text-left text-xs text-slate-400 hover:bg-slate-800/80 hover:text-slate-200 cursor-pointer"
                    >
                      {champConfig.loggerOtherRivalLabel}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="log-result" className="block text-xs text-slate-400 mb-1">
              Resultado
            </label>
            <select
              id="log-result"
              value={result}
              onChange={(e) => setResult(e.target.value as 'Victoria' | 'Derrota')}
              className="w-full rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs text-slate-100 focus:border-teal-400 focus:outline-none"
            >
              <option value="Victoria">Victoria</option>
              <option value="Derrota">Derrota</option>
            </select>
          </div>

          <div>
            <label htmlFor="log-deaths" className="block text-xs text-slate-400 mb-1">
              Muertes antes Nv.5
            </label>
            <input
              id="log-deaths"
              type="number"
              min={0}
              max={15}
              value={earlyDeaths}
              onChange={(e) => setEarlyDeaths(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs font-mono tabular-nums text-slate-100 focus:border-teal-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={champConfig.loggerNotePlaceholder}
            aria-label="Nota de partida"
            className="flex-1 rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
          />

          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={boughtCorrectBoots}
              onChange={(e) => setBoughtCorrectBoots(e.target.checked)}
              className="accent-teal-400 rounded"
            />
            <span>Botas adaptadas 1er back</span>
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-teal-400 text-xs font-semibold text-slate-950 hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span>Guardar ({champConfig.shortName})</span>
          </button>
        </div>
      </form>

      <div className="pt-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-medium text-slate-400">
            Historial ({filteredLogs.length})
          </span>
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
            {(['Todas', 'Victoria', 'Derrota'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setLogFilter(tab)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                  logFilter === tab
                    ? 'bg-slate-800 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {filteredLogs.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-slate-200">
              Aún no hay partidas registradas con {champConfig.displayName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Registra tu próxima clasificatoria en {champConfig.laneLabel} para medir tu progreso rumbo a Challenger.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80 max-h-72 overflow-y-auto pr-1">
            {filteredLogs.map((item) => {
              const entryChamp = CHAMPION_MODES[item.playerChampion] ?? CHAMPION_MODES.gwen_mid;
              return (
                <div
                  key={item.id}
                  className="py-3 flex items-start justify-between gap-4 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-teal-300">
                        {entryChamp.displayName}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="font-semibold text-slate-100">
                        vs {item.champion}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span
                        className={`font-medium ${
                          item.result === 'Victoria' ? 'text-teal-300' : 'text-rose-300'
                        }`}
                      >
                        {item.result}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-slate-400">
                        {item.earlyDeaths} muertes pre-5
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-400">
                        {item.boughtCorrectBoots ? 'Botas correctas' : 'Sin botas defensivas'}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-300 leading-relaxed">{item.note}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-slate-500">{item.createdAt}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteLog(item.id)}
                      aria-label={`Eliminar registro contra ${item.champion}`}
                      className="p-1.5 rounded text-slate-500 hover:text-rose-300 hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
