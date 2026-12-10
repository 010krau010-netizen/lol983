import React, { useMemo, useState } from 'react';
import {
  Search,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  Eye,
  MoveRight,
  ShieldCheck,
} from 'lucide-react';
import {
  DifficultyLevel,
  MidArchetype,
  MidMatchup,
  matchesChampionSearch,
} from '../data/gwenMidData';
import { CHAMPION_MODES, PlayerChampionId } from '../data/championModes';
import { getPlayerTacticalGuide } from '../data/topMatchupsData';

type FilterTab = 'Habituales' | 'Todos' | MidArchetype;
type DetailTab = 'habilidades' | 'movimiento' | 'runas';

const ARCHETYPE_FILTERS: FilterTab[] = [
  'Habituales',
  'Magos de Poke',
  'Asesinos',
  'Control y Escala',
  'Luchadores / Tiradores',
  'Tanques y Flex',
  'Todos',
];

interface MatchupInspectorProps {
  playerChampion: PlayerChampionId;
  matchups: MidMatchup[];
  selectedId: string;
  onSelectId: (id: string) => void;
}

const RUNE_CATEGORIES: Array<{
  name: string;
  category:
    | 'Runa Clave'
    | 'Precisión · Fila 1'
    | 'Precisión · Fila 2'
    | 'Precisión · Fila 3'
    | 'Valor · Fila 1'
    | 'Valor · Fila 2'
    | 'Valor · Fila 3'
    | 'Brujería · Fila 2'
    | 'Brujería · Fila 3'
    | 'Dominación · Fila 1';
  colorClass: string;
}> = [
  { name: 'Conquistador', category: 'Runa Clave', colorClass: 'text-amber-300/85' },
  { name: 'Sobre la Marcha', category: 'Runa Clave', colorClass: 'text-amber-300/85' },
  { name: 'Cadencia Letal', category: 'Runa Clave', colorClass: 'text-amber-300/85' },
  { name: 'Fase Veloz', category: 'Runa Clave', colorClass: 'text-sky-300/85' },
  { name: 'Brutal', category: 'Precisión · Fila 1', colorClass: 'text-amber-400/85' },
  { name: 'Triunfo', category: 'Precisión · Fila 1', colorClass: 'text-amber-400/85' },
  { name: 'Último Esfuerzo', category: 'Precisión · Fila 2', colorClass: 'text-amber-400/85' },
  { name: 'Corte', category: 'Precisión · Fila 2', colorClass: 'text-amber-400/85' },
  { name: 'Golpe de Gracia', category: 'Precisión · Fila 2', colorClass: 'text-amber-400/85' },
  { name: 'Leyenda: Celeridad', category: 'Precisión · Fila 3', colorClass: 'text-amber-400/85' },
  { name: 'Leyenda: Linaje', category: 'Precisión · Fila 3', colorClass: 'text-amber-400/85' },
  { name: 'Leyenda: Aceleración', category: 'Precisión · Fila 3', colorClass: 'text-amber-400/85' },
  { name: 'Fuente de Vida', category: 'Valor · Fila 1', colorClass: 'text-emerald-400/85' },
  { name: 'Demoler', category: 'Valor · Fila 1', colorClass: 'text-emerald-400/85' },
  { name: 'Coraje del Coloso', category: 'Valor · Fila 1', colorClass: 'text-emerald-400/85' },
  { name: 'Inquebrantable', category: 'Valor · Fila 1', colorClass: 'text-emerald-400/85' },
  { name: 'Fuerzas Renovadas', category: 'Valor · Fila 2', colorClass: 'text-emerald-400/85' },
  { name: 'Revestimiento de Huesos', category: 'Valor · Fila 2', colorClass: 'text-emerald-400/85' },
  { name: 'Orbe de Anulación', category: 'Valor · Fila 2', colorClass: 'text-emerald-400/85' },
  { name: 'Crecimiento Excesivo', category: 'Valor · Fila 3', colorClass: 'text-emerald-400/85' },
  { name: 'Perseverancia', category: 'Valor · Fila 3', colorClass: 'text-emerald-400/85' },
  { name: 'Revitalizar', category: 'Valor · Fila 3', colorClass: 'text-emerald-400/85' },
  { name: 'Trascendencia', category: 'Brujería · Fila 2', colorClass: 'text-sky-400/85' },
  { name: 'Concentración Absoluta', category: 'Brujería · Fila 2', colorClass: 'text-sky-400/85' },
  { name: 'Celeridad', category: 'Brujería · Fila 2', colorClass: 'text-sky-400/85' },
  { name: 'Capa del Nimbo', category: 'Brujería · Fila 3', colorClass: 'text-sky-400/85' },
  { name: 'Tormenta Creciente', category: 'Brujería · Fila 3', colorClass: 'text-sky-400/85' },
  { name: 'Piroláser', category: 'Brujería · Fila 3', colorClass: 'text-sky-400/85' },
  { name: 'Camino de Agua', category: 'Brujería · Fila 3', colorClass: 'text-sky-400/85' },
  { name: 'Impacto Súbito', category: 'Dominación · Fila 1', colorClass: 'text-rose-400/85' },
  { name: 'Golpe Bajo', category: 'Dominación · Fila 1', colorClass: 'text-rose-400/85' },
  { name: 'Ataque Potenciado', category: 'Dominación · Fila 1', colorClass: 'text-rose-400/85' },
];

const RUNE_PATTERN = new RegExp(
  `(${RUNE_CATEGORIES.map((r) => r.name).join('|')})`,
  'g'
);

function renderRuneWithCategory(rawText: string): React.ReactNode {
  const cleaned = rawText.replace(/\s*\(o\s+([^)]+)\)/g, ' · o $1');
  const parts = cleaned.split(RUNE_PATTERN);

  return parts.map((part, idx) => {
    const match = RUNE_CATEGORIES.find((r) => r.name === part);
    if (!match) {
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    }
    return (
      <span key={idx} className="inline-flex items-baseline gap-1">
        <span>{match.name}</span>
        <span className={`text-[10px] font-normal ${match.colorClass}`}>
          ({match.category})
        </span>
      </span>
    );
  });
}

export const MatchupInspector: React.FC<MatchupInspectorProps> = ({
  playerChampion,
  matchups,
  selectedId,
  onSelectId,
}) => {
  const [search, setSearch] = useState('');
  const [archetypeFilter, setArchetypeFilter] = useState<FilterTab>('Habituales');
  const [detailTab, setDetailTab] = useState<DetailTab>('habilidades');

  const champConfig = CHAMPION_MODES[playerChampion];

  const filteredMatchups = useMemo(() => {
    if (search.trim()) {
      return matchups.filter((m) =>
        matchesChampionSearch(m.champion, m.archetype, search)
      );
    }

    return matchups.filter((m) => {
      if (archetypeFilter === 'Todos') return true;
      if (archetypeFilter === 'Habituales') return Boolean(m.isCoreMid);
      return m.archetype === archetypeFilter;
    });
  }, [matchups, search, archetypeFilter]);

  const selectedMatchup: MidMatchup =
    matchups.find((m) => m.id === selectedId) ?? matchups[0];

  const guide = useMemo(
    () => getPlayerTacticalGuide(playerChampion, selectedMatchup),
    [playerChampion, selectedMatchup]
  );

  const renderDifficultyText = (diff: DifficultyLevel) => {
    if (diff === 'Extrema') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-300">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
          <span>Dificultad Extrema</span>
        </span>
      );
    }
    if (diff === 'Alta') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>Dificultad Alta</span>
        </span>
      );
    }
    if (diff === 'Favorable') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>Matchup Favorable</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-300">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>Dificultad Media</span>
      </span>
    );
  };

  const skillRows = [
    {
      num: '1',
      label: 'Habilidad 1',
      summary: selectedMatchup.rivalSkills.skill1,
      visual: guide.skills[1].visual,
      dodge: guide.skills[1].dodge,
      isUlti: false,
    },
    {
      num: '2',
      label: 'Habilidad 2',
      summary: selectedMatchup.rivalSkills.skill2,
      visual: guide.skills[2].visual,
      dodge: guide.skills[2].dodge,
      isUlti: false,
    },
    {
      num: '3',
      label: 'Habilidad 3',
      summary: selectedMatchup.rivalSkills.skill3,
      visual: guide.skills[3].visual,
      dodge: guide.skills[3].dodge,
      isUlti: false,
    },
    {
      num: '4',
      label: 'Habilidad 4 (Ulti)',
      summary: selectedMatchup.rivalSkills.skill4,
      visual: guide.skills[4].visual,
      dodge: guide.skills[4].dodge,
      isUlti: true,
    },
  ];

  return (
    <section aria-label="Selector de campeón rival">
      {/* Compact Search & Filter Bar */}
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              playerChampion === 'gwen_mid'
                ? "Escribe rival (Cho'Gath, Ahri, Zed, Lux)..."
                : 'Escribe rival (Gwen, Garen, Sett, Fiora)...'
            }
            aria-label="Buscar campeón rival de Wild Rift"
            className="w-full rounded-lg border border-slate-700 bg-[#111827] py-2.5 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-1 rounded-lg border border-slate-800 bg-[#111827] p-1"
          role="tablist"
          aria-label="Filtrar por tipo de campeón"
        >
          {ARCHETYPE_FILTERS.map((arch) => {
            const active = !search.trim() && archetypeFilter === arch;
            const label =
              arch === 'Habituales'
                ? champConfig.pickerFilterLabel
                : arch === 'Todos'
                  ? `Todos (${matchups.length})`
                  : arch;
            return (
              <button
                key={arch}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSearch('');
                  setArchetypeFilter(arch);
                }}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-teal-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Quick Picker */}
      <div className="mb-6 rounded-xl border border-slate-800 bg-[#111827] p-3">
        {filteredMatchups.length === 0 ? (
          <div className="py-4 text-center">
            <p className="text-sm font-medium text-slate-200">
              No encontramos a "{search}"
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setArchetypeFilter('Todos');
              }}
              className="mt-2.5 px-3.5 py-1.5 rounded-lg bg-slate-800 text-xs font-medium text-slate-200 hover:bg-slate-700 cursor-pointer"
            >
              Ver todos los campeones ({matchups.length})
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
            {filteredMatchups.map((m) => {
              const active = m.id === selectedMatchup.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectId(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-teal-400/15 border-teal-400 text-teal-200 font-semibold'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {m.champion}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Clean Single-Elevation Rival Card */}
      <div className="rounded-xl border border-slate-800 bg-[#111827] p-6 md:p-7 space-y-6">
        {/* Rival Header + Instant Summary Row */}
        <div className="pb-5 border-b border-slate-800/80 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>{champConfig.displayName}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedMatchup.archetype}</span>
                <span aria-hidden="true">·</span>
                {renderDifficultyText(selectedMatchup.difficulty)}
                <span aria-hidden="true">·</span>
                <span>{selectedMatchup.levelAdvantage}</span>
              </div>
              <h2 className="mt-1.5 text-2xl md:text-3xl font-bold text-slate-100">
                {champConfig.shortName} vs {selectedMatchup.champion}
              </h2>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-slate-400 block">Ventana tras fallar habilidad rival</span>
              <span className="font-mono tabular-nums text-base font-semibold text-teal-300">
                {selectedMatchup.cdWindowSec}s para castigar
              </span>
            </div>
          </div>

          {/* At-a-glance quick strip (no nested boxes, hairline dividers) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/70 text-xs">
            <div>
              <span className="text-slate-400 block">
                Subir con {champConfig.shortName} (1 al 4)
              </span>
              <span className="mt-0.5 block font-mono font-semibold text-teal-300">
                {selectedMatchup.skillMaxOrder}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Primer Back (Prioridad)</span>
              <span className="mt-0.5 block font-mono font-semibold text-slate-100">
                {selectedMatchup.items.firstBack}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Runa Clave recomendada</span>
              <span className="mt-0.5 block font-semibold text-slate-100">
                {renderRuneWithCategory(selectedMatchup.runes.keystone)}{' '}
                <span className="text-slate-500">·</span>{' '}
                {renderRuneWithCategory(selectedMatchup.runes.resolve[1] ?? selectedMatchup.runes.resolve[0])}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Focused Detail Tabs (replaces giant vertical wall) */}
        <div
          className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#0B0F17] p-1"
          role="tablist"
          aria-label="Secciones de la guía del rival"
        >
          <button
            type="button"
            role="tab"
            aria-selected={detailTab === 'habilidades'}
            onClick={() => setDetailTab('habilidades')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              detailTab === 'habilidades'
                ? 'bg-teal-400 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            Habilidades (1–4): Cómo se ven y Cómo responder
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={detailTab === 'movimiento'}
            onClick={() => setDetailTab('movimiento')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              detailTab === 'movimiento'
                ? 'bg-teal-400 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            Cómo Moverte y Ganar la Línea
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={detailTab === 'runas'}
            onClick={() => setDetailTab('runas')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              detailTab === 'runas'
                ? 'bg-teal-400 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            Runas, Botas e Ítems (7.3g)
          </button>
        </div>

        {/* TAB 1: Habilidades 1 al 4 con Visual + Esquive */}
        {detailTab === 'habilidades' && (
          <div className="space-y-5">
            <div className="pb-4 border-b border-slate-800/80">
              <span className="font-mono text-xs font-semibold text-slate-400 block">
                Pasiva de {selectedMatchup.champion}
              </span>
              <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                {selectedMatchup.rivalSkills.passive}
              </p>
            </div>

            <div className="divide-y divide-slate-800/80">
              {skillRows.map((row) => (
                <div key={row.num} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        row.isUlti ? 'text-amber-300' : 'text-teal-300'
                      }`}
                    >
                      {row.label}
                    </span>
                    <span className="text-sm font-medium text-slate-100">
                      {row.summary}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <Eye className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>Cómo se ve en pantalla</span>
                      </span>
                      <p className="mt-1 text-slate-300 leading-relaxed">{row.visual}</p>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-300">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>Cómo responder con {champConfig.shortName} (1 al 4)</span>
                      </span>
                      <p className="mt-1 text-slate-200 leading-relaxed">{row.dodge}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-semibold text-teal-300 mb-1.5">
                  {playerChampion === 'gwen_mid'
                    ? 'Qué bloquea tu Niebla Consagrada (Habilidad 2)'
                    : playerChampion === 'darius_top'
                      ? 'Cómo asegurar Filo (1) y Gancho (3) en este duelo'
                      : 'Qué bloqueas con Contraataque (Habilidad 3)'}
                </h3>
                <ul className="space-y-1.5 text-slate-200 leading-relaxed">
                  {selectedMatchup.blockWithMist2.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-amber-300 mb-1.5">
                  {playerChampion === 'gwen_mid'
                    ? 'Regla clave de Habilidad 2 en este duelo'
                    : playerChampion === 'darius_top'
                      ? 'Regla clave de 5 marcas y Guillotina (4)'
                      : 'Regla clave de Salto (1) y Contraataque (3)'}
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  {selectedMatchup.mist2Rule}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Cómo Moverte y Plan de Línea */}
        {detailTab === 'movimiento' && (
          <div className="space-y-6">
            <div className="pb-6 border-b border-slate-800/80 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
                <MoveRight className="h-4 w-4 shrink-0" />
                <span>
                  Forma recomendada de moverte con {champConfig.shortName} contra{' '}
                  {selectedMatchup.champion}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <h3 className="text-xs font-semibold text-slate-300">
                    1. Dónde pararte en la oleada
                  </h3>
                  <p className="mt-1.5 text-slate-200 leading-relaxed">
                    {guide.movement.wavePosition}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-amber-300">
                    2. Cómo moverte para esquivar / espaciar
                  </h3>
                  <p className="mt-1.5 text-slate-200 leading-relaxed">
                    {guide.movement.footwork}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-teal-300">
                    {playerChampion === 'gwen_mid'
                      ? '3. Posición con Niebla (2) y Salto (3)'
                      : playerChampion === 'darius_top'
                        ? '3. Posición de Filo (1) y Gancho (3)'
                        : '3. Posición de Salto (1) y Contraataque (3)'}
                  </h3>
                  <p className="mt-1.5 text-slate-200 leading-relaxed">
                    {guide.movement.mistFootwork}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm pb-6 border-b border-slate-800/80">
              <div>
                <h3 className="text-xs font-semibold text-slate-300">
                  Fase temprana (Niveles 1 a 4)
                </h3>
                <p className="mt-1.5 text-slate-200 leading-relaxed">
                  {selectedMatchup.howToPlayEarly}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-teal-300">
                  A partir de Nivel 5 (con tu Ulti 4)
                </h3>
                <p className="mt-1.5 text-slate-200 leading-relaxed">
                  {selectedMatchup.howToPlayMid}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-semibold text-rose-300">
                  Error que debes evitar
                </h3>
                <p className="mt-1.5 text-slate-300 leading-relaxed">
                  {selectedMatchup.emeraldMistake}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-teal-300">
                  Combo completo Nivel 5+ (habilidades 1 al 4)
                </h3>
                <p className="mt-1.5 font-mono text-xs text-teal-200 leading-relaxed">
                  {selectedMatchup.allInCombo}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Runas, Ítems y Orden de Habilidades */}
        {detailTab === 'runas' && (
          <div className="space-y-6">
            <div className="pb-5 border-b border-slate-800/80">
              <h3 className="text-xs font-semibold text-teal-400 mb-2">
                Qué habilidades subir con {champConfig.shortName} (1 al 4)
              </h3>
              <p className="font-mono text-sm font-semibold text-slate-100">
                {selectedMatchup.skillOrderEarly} · {selectedMatchup.skillMaxOrder}
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {selectedMatchup.skillOrderReason}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-teal-400">Runas y Hechizos</h3>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 gap-4">
                  <span className="text-slate-400 shrink-0">Runa Clave</span>
                  <span className="font-semibold text-teal-300 text-right">
                    {renderRuneWithCategory(selectedMatchup.runes.keystone)}
                  </span>
                </div>
                <div className="flex items-start justify-between border-b border-slate-800/80 pb-2 gap-4">
                  <span className="text-slate-400 shrink-0">Rama Principal (1 por fila)</span>
                  <span className="font-medium text-slate-100 text-right leading-relaxed">
                    {selectedMatchup.runes.resolve.map((rune, idx) => (
                      <React.Fragment key={rune}>
                        {idx > 0 && <span className="text-slate-500"> · </span>}
                        {renderRuneWithCategory(rune)}
                      </React.Fragment>
                    ))}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 gap-4">
                  <span className="text-slate-400 shrink-0">Runa Secundaria</span>
                  <span className="font-medium text-slate-100 text-right">
                    {renderRuneWithCategory(selectedMatchup.runes.secondary)}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="text-slate-400">Hechizos</span>
                  <span className="font-medium text-slate-200">
                    {selectedMatchup.runes.summoners}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-teal-400">Objetos Wild Rift 7.3g</h3>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 gap-4">
                  <span className="text-slate-400 shrink-0">1.º Back (Prioridad)</span>
                  <span className="font-mono font-semibold text-teal-300 text-right">
                    {selectedMatchup.items.firstBack}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 gap-4">
                  <span className="text-slate-400 shrink-0">Botas (Nv. 2 → Nv. 3)</span>
                  <span className="font-medium text-slate-100 text-right">
                    {selectedMatchup.items.bootsAndEnchant}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 gap-4">
                  <span className="text-slate-400 shrink-0">Objetos Núcleo</span>
                  <span className="font-medium text-slate-100 text-right">
                    {selectedMatchup.items.core.join(' → ')}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-1 gap-4">
                  <span className="text-slate-400 shrink-0">Situacionales</span>
                  <span className="font-medium text-slate-300 text-right">
                    {selectedMatchup.items.situational.join(' / ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
