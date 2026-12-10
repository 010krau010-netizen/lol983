/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  CHAMPION_MODES,
  PLAYER_CHAMPION_LIST,
  PlayerChampionId,
} from './data/championModes';
import { getMatchupsForChampion } from './data/topMatchupsData';
import { MatchupInspector } from './components/MatchupInspector';
import { MistSimulator } from './components/MistSimulator';
import { DariusBladeSimulator, JaxCounterSimulator } from './components/TopSimulators';
import { PreGameAndWaves, MatchLogger } from './components/WaveAndTracker';

type WorkspaceTab = 'rival' | 'prepartida' | 'simulador' | 'bitacora';

const PLAYER_CHAMP_STORAGE_KEY = 'niebla_tactica_player_champ_v1';

const DEFAULT_RIVAL_BY_CHAMP: Record<PlayerChampionId, string> = {
  gwen_mid: 'lux',
  darius_top: 'gwen',
  jax_top: 'darius',
};

function readInitialChampion(): PlayerChampionId {
  try {
    const saved = localStorage.getItem(PLAYER_CHAMP_STORAGE_KEY);
    if (saved === 'gwen_mid' || saved === 'darius_top' || saved === 'jax_top') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'gwen_mid';
}

export default function App() {
  const [playerChampion, setPlayerChampion] = useState<PlayerChampionId>(readInitialChampion);
  const [imgError, setImgError] = useState(false);
  const [selectedRivalByChamp, setSelectedRivalByChamp] =
    useState<Record<PlayerChampionId, string>>(DEFAULT_RIVAL_BY_CHAMP);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('rival');

  const champConfig = CHAMPION_MODES[playerChampion];
  const matchups = useMemo(
    () => getMatchupsForChampion(playerChampion),
    [playerChampion]
  );

  const currentRivalId = selectedRivalByChamp[playerChampion];
  const selectedMatchup =
    matchups.find((m) => m.id === currentRivalId) ?? matchups[0];

  const workspaceTabs: { id: WorkspaceTab; label: string }[] = [
    { id: 'rival', label: 'Elegir Rival y Esquive' },
    { id: 'prepartida', label: '5 Puntos Pre-Partida y Oleadas' },
    { id: 'simulador', label: champConfig.simulatorTabLabel },
    { id: 'bitacora', label: 'Bitácora' },
  ];

  const handleSelectChampion = (id: PlayerChampionId) => {
    if (id === playerChampion) return;
    setPlayerChampion(id);
    setImgError(false);
    try {
      localStorage.setItem(PLAYER_CHAMP_STORAGE_KEY, id);
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSelectRival = (rivalId: string) => {
    setSelectedRivalByChamp((prev) => ({
      ...prev,
      [playerChampion]: rivalId,
    }));
  };

  const openSection = (tab: WorkspaceTab) => {
    setActiveTab(tab);
    const el = document.getElementById('workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0B0F17]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              openSection('rival');
            }}
            className="text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0"
          >
            Niebla Táctica
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400"
          >
            <button
              type="button"
              onClick={() => openSection('rival')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'rival' ? 'text-teal-300' : 'hover:text-slate-100'
              }`}
            >
              Rival
            </button>
            <button
              type="button"
              onClick={() => openSection('prepartida')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'prepartida' ? 'text-teal-300' : 'hover:text-slate-100'
              }`}
            >
              Pre-Partida
            </button>
            <button
              type="button"
              onClick={() => openSection('simulador')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'simulador' ? 'text-teal-300' : 'hover:text-slate-100'
              }`}
            >
              {champConfig.simulatorNavLabel}
            </button>
            <button
              type="button"
              onClick={() => openSection('bitacora')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'bitacora' ? 'text-teal-300' : 'hover:text-slate-100'
              }`}
            >
              Bitácora
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openSection('bitacora')}
              className="px-4 py-2 text-xs font-semibold text-slate-950 bg-teal-400 rounded-lg hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Registrar Partida
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="mx-auto max-w-6xl px-6 pb-14">
        {/* Compact Hero Strip + Player Champion / Lane Selector */}
        <section className="py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 flex flex-col justify-center">
              <p className="text-xs font-medium text-teal-400">
                {champConfig.heroKicker}
              </p>
              <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-100 text-balance leading-[1.15]">
                {champConfig.heroTitle}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-slate-300 leading-relaxed">
                {champConfig.heroSubtitle}
              </p>

              {/* Player Champion Selector */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                  Estoy jugando:
                </span>
                <div
                  role="radiogroup"
                  aria-label="Seleccionar campeón y carril"
                  className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#111827] p-1"
                >
                  {PLAYER_CHAMPION_LIST.map((mode) => {
                    const active = mode.id === playerChampion;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => handleSelectChampion(mode.id)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-teal-400 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        {mode.shortName} · {mode.laneLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="h-full min-h-[140px] max-h-[200px] overflow-hidden rounded-xl border border-slate-800 bg-[#111827] relative">
                {!imgError ? (
                  <img
                    key={champConfig.heroImage}
                    src={champConfig.heroImage}
                    alt={champConfig.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#111827] p-4 text-center">
                    <span className="font-mono text-xs text-teal-400">
                      {champConfig.heroFallbackLabel}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Simplified Single-Focus Workspace Switcher */}
        <div id="workspace" className="scroll-mt-20">
          <div
            className="mb-6 flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#111827] p-1.5"
            role="tablist"
            aria-label="Secciones principales"
          >
            {workspaceTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-teal-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'rival' && (
            <MatchupInspector
              playerChampion={playerChampion}
              matchups={matchups}
              selectedId={selectedMatchup.id}
              onSelectId={handleSelectRival}
            />
          )}

          {activeTab === 'prepartida' && (
            <PreGameAndWaves
              playerChampion={playerChampion}
              selectedMatchup={selectedMatchup}
            />
          )}

          {activeTab === 'simulador' && (
            <>
              {playerChampion === 'gwen_mid' && <MistSimulator />}
              {playerChampion === 'darius_top' && <DariusBladeSimulator />}
              {playerChampion === 'jax_top' && <JaxCounterSimulator />}
            </>
          )}

          {activeTab === 'bitacora' && (
            <MatchLogger
              playerChampion={playerChampion}
              matchups={matchups}
              selectedMatchup={selectedMatchup}
            />
          )}
        </div>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#0B0F17]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 text-xs text-slate-500">
          <span>Niebla Táctica · {champConfig.displayName} Wild Rift 7.3g</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => openSection('rival')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Rival
            </button>
            <button
              type="button"
              onClick={() => openSection('prepartida')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              5 Puntos y Oleadas
            </button>
            <button
              type="button"
              onClick={() => openSection('simulador')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              {champConfig.simulatorNavLabel}
            </button>
            <button
              type="button"
              onClick={() => openSection('bitacora')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Bitácora
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
