
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, CalibrationResult, Settings, PerformanceRecord, Score, Modality } from './types';
import Calibration from './components/Calibration';
import NBackGame from './components/NBackGame';
import SettingsComponent from './components/Settings';
import Performance from './components/Performance';
import { DEFAULT_KEYS } from './keys';
import { useLocalStorage } from './hooks/useLocalStorage';
import { SYLLABLES } from './syllableAudio';

const DEFAULT_SETTINGS: Settings = {
  nLevel: 2,
  matchRate: 0.20,
  lureRate: 0.30,
  isi: 2800,
  stimulusDuration: 500,
  gridRows: 7,
  gridCols: 7,
  spatial3dEnabled: false,
  gridLayers: 3,
  spatial3dRotate: false,
  spatial3dRotateSeconds: 24,
  audioThreshold: 290,
  colorThreshold: 28,
  shapeThreshold: 0.20,
  calibrationEnabled: false,
  totalTrials: 25,
  theme: 'cyan',
  devMode: false,
  /* A full cell. 0.5 was the slider's own minimum, so the app shipped at the
     smallest stimulus it can draw, on a 7x7 grid. */
  ballSize: 1.0,
  variableN: false,
  spatialEnabled: true,
  audioEnabled: true,
  colorEnabled: false,
  shapeEnabled: false,
  syllableEnabled: false,
  syllableRate: 1.0,
  syllablePoolSize: SYLLABLES.length,
  syllableWordLength: 1,
  shapeVertices: 6,
  colorPattern: 'vertical',
  feedbackEnabled: true,
  keyBindings: { ...DEFAULT_KEYS },
  variableIsiEnabled: false,
  variableIsiRange: 700,
  variableIsiMinRange: 350,
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [settings, setSettings] = useLocalStorage<Settings>('nback-settings', DEFAULT_SETTINGS);
  const [performanceHistory, setPerformanceHistory] = useLocalStorage<PerformanceRecord[]>('nback-performance', []);
  const [isCalibratingForGame, setIsCalibratingForGame] = useState(false);
  const [lastSessionStats, setLastSessionStats] = useState<PerformanceRecord | null>(null);

  /* The page's light/dark is the hub's (shared/theme.js sets data-theme on
     <html>); `settings.theme` stays in the saved settings but no longer paints. */

  const handleCalibrationComplete = useCallback((result: Partial<CalibrationResult>) => {
    setSettings(prev => ({
      ...prev,
      ...result,
    }));
    if (isCalibratingForGame) {
      setGameState(GameState.Playing);
    } else {
      setGameState(GameState.Start);
    }
    setIsCalibratingForGame(false);
  }, [setSettings, isCalibratingForGame]);
  
  const handleCalibrationQuit = useCallback(() => {
    setIsCalibratingForGame(false);
    setGameState(GameState.Start);
  }, []);

  const handleGameEnd = useCallback((finalScore: Score, totalMatchesByModality: Record<Modality, number>, completed: boolean, duration: number) => {
    if (completed) {
      const totalHits = Object.values(finalScore.hits).reduce((sum, h) => sum + h, 0);
      const totalMatches = Object.values(totalMatchesByModality).reduce((sum, m) => sum + m, 0);
      const totalFalseAlarms = finalScore.spatialFalseAlarms + finalScore.audioFalseAlarms + finalScore.colorFalseAlarms + finalScore.shapeFalseAlarms;
      const totalNonMatches = settings.totalTrials - totalMatches;
      const correctRejections = Math.max(0, totalNonMatches - totalFalseAlarms);
      
      const accuracyDenominator = totalMatches + totalFalseAlarms;
      const accuracy = accuracyDenominator > 0 ? totalHits / accuracyDenominator : 1;
      
      const record: PerformanceRecord = {
        date: new Date().toISOString(),
        settings: {
          nLevel: settings.nLevel,
          audioThreshold: settings.audioThreshold,
          colorThreshold: settings.colorThreshold,
          shapeThreshold: settings.shapeThreshold,
          gridRows: settings.gridRows,
          gridCols: settings.gridCols,
          spatial3dEnabled: settings.spatial3dEnabled,
          gridLayers: settings.gridLayers,
          spatial3dRotate: settings.spatial3dRotate,
          spatial3dRotateSeconds: settings.spatial3dRotateSeconds,
          stimulusDuration: settings.stimulusDuration,
          syllableRate: settings.syllableRate,
          syllablePoolSize: settings.syllablePoolSize,
          syllableWordLength: settings.syllableWordLength,
        },
        score: finalScore,
        accuracy: accuracy,
        duration: duration,
        totalMatches: totalMatches,
        totalMatchesByModality: totalMatchesByModality,
        correctRejections: correctRejections,
        totalNonMatches: totalNonMatches,
      };
      setPerformanceHistory(prev => [...prev, record]);
      setLastSessionStats(record);

      // Per-modality dynamic difficulty adjustment
      const newSettings = { ...settings };
      const adjustableModalities = (['audio', 'color', 'shape'] as const).filter(m => settings[`${m}Enabled`]);

      adjustableModalities.forEach(mod => {
          const hits = finalScore.hits[mod];
          const matches = totalMatchesByModality[mod];
          const falseAlarms = finalScore[`${mod}FalseAlarms`];
          
          const denominator = matches + falseAlarms;
          const modAccuracy = denominator > 2 ? hits / denominator : -1; // -1 to skip adjustment if not enough data
          
          const thresholdKey = `${mod}Threshold` as 'audioThreshold' | 'colorThreshold' | 'shapeThreshold';
          let currentThreshold = newSettings[thresholdKey];

          if (modAccuracy !== -1) {
            if (modAccuracy < 0.5) {
              // Decrease difficulty -> increase threshold
              currentThreshold *= 1.1;
            } else if (modAccuracy > 0.8) {
              // Increase difficulty -> decrease threshold
              currentThreshold *= 0.9;
            }
          }

          // Apply caps to prevent extreme values
          if (mod === 'audio') currentThreshold = Math.max(5, currentThreshold);
          if (mod === 'color') currentThreshold = Math.max(2, currentThreshold);
          if (mod === 'shape') currentThreshold = Math.max(0.01, currentThreshold);
          
          newSettings[thresholdKey] = currentThreshold;
      });

      setSettings(newSettings);
    }

    setGameState(GameState.Finished);
  }, [settings, setPerformanceHistory, setSettings]);
  
  const handleStartTraining = useCallback(() => {
    if (settings.calibrationEnabled) {
      setIsCalibratingForGame(true);
      setGameState(GameState.Calibrating);
    } else {
      setGameState(GameState.Playing);
    }
  }, [settings.calibrationEnabled]);

  const handleStartCalibration = () => {
    setIsCalibratingForGame(false);
    setGameState(GameState.Calibrating);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Start: {
        const modalityNames: string[] = [];
        if (settings.spatialEnabled) modalityNames.push('position');
        if (settings.audioEnabled) modalityNames.push('audio');
        if (settings.colorEnabled) modalityNames.push('color');
        if (settings.shapeEnabled) modalityNames.push('shape');
        if (settings.syllableEnabled) modalityNames.push('syllable');
        const last = performanceHistory.length ? performanceHistory[performanceHistory.length - 1] : null;
        const bestN = performanceHistory.reduce((m, r) => Math.max(m, r.settings.nLevel), 0);
        return (
          <div className="w-full max-w-md pn-start">
            <div className="pn-start-l">
            <h1 className="text-3xl font-semibold mb-1 text-ink">Precision N-Back</h1>
            <p className="mb-5 text-base text-gray-400">
              High-fidelity sensory buffering and working memory.
            </p>
            <div className="grid grid-cols-3 gap-2 mb-4 p-3 pn-panel text-center" aria-label="Your numbers">
              <div><div className="text-2xl font-semibold tabular-nums">{performanceHistory.length}</div><div className="text-xs text-gray-400">Sessions</div></div>
              <div><div className="text-2xl font-semibold tabular-nums">{bestN || '–'}</div><div className="text-xs text-gray-400">Best N</div></div>
              <div><div className="text-2xl font-semibold tabular-nums">{last && last.accuracy !== undefined ? `${Math.round(last.accuracy * 100)}%` : '–'}</div><div className="text-xs text-gray-400">Last accuracy</div></div>
            </div>
            <p className="mb-3 text-sm text-gray-400 px-1">{settings.nLevel}-back · {settings.totalTrials} trials · {modalityNames.join(' + ') || 'no modality'}</p>
            </div>
            <div className="pn-start-r">
            <button
              onClick={handleStartTraining}
              className="w-full min-h-[56px] mb-4 px-8 py-3 bg-secondary text-lg font-semibold rounded-xl pn-primary"
            >
              Start
            </button>
            <div className="pn-list">
              <button onClick={handleStartCalibration} className="pn-row">Calibrate<span aria-hidden="true">›</span></button>
              <button onClick={() => setGameState(GameState.Settings)} className="pn-row">Settings<span aria-hidden="true">›</span></button>
              <button onClick={() => setGameState(GameState.Performance)} className="pn-row">Performance<span aria-hidden="true">›</span></button>
            </div>
            </div>
          </div>
        );
      }
      case GameState.Settings:
        return <SettingsComponent settings={settings} onSave={setSettings} onBack={() => setGameState(GameState.Start)} />;
      case GameState.Performance:
        return <Performance history={performanceHistory} onBack={() => setGameState(GameState.Start)} />;
      case GameState.Calibrating:
        return <Calibration onComplete={handleCalibrationComplete} onQuit={handleCalibrationQuit} settings={settings} />;
      case GameState.Playing:
        return <NBackGame settings={settings} onGameEnd={handleGameEnd} />;
      case GameState.Finished:
        // Fix: Explicitly type accumulator and value in reduce to prevent type inference issues with Object.values.
        const totalHits = lastSessionStats ? Object.values(lastSessionStats.score.hits).reduce((s: number, h: number) => s + h, 0) : 0;
        return (
          <div className="w-full max-w-md pn-results">
            <h2 className="text-3xl font-semibold mb-4 text-ink">Session complete</h2>
            {lastSessionStats ? (
                <div className="p-5 pn-panel mx-auto mb-6 text-left">
                    <h3 className="text-lg font-semibold mb-4">Round summary</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-base">
                        <span className="font-semibold text-gray-400">Accuracy:</span>
                        <span className="font-semibold text-ink">{`${(lastSessionStats.accuracy! * 100).toFixed(0)}%`}</span>
                        
                        <span className="font-semibold text-gray-400">Hits / matches:</span>
                        <span><span className="text-accent-success">{totalHits}</span> / {lastSessionStats.totalMatches}</span>

                        <span className="font-semibold text-gray-400">Misses:</span>
                        <span className="text-accent-error">{lastSessionStats.score.misses}</span>
                        
                        {(lastSessionStats.correctRejections !== undefined && lastSessionStats.totalNonMatches !== undefined) && <>
                            <span className="font-semibold text-gray-400">Correct rejections:</span>
                            <span>{lastSessionStats.correctRejections} / {lastSessionStats.totalNonMatches}</span>
                        </>}

                        <span className="font-semibold text-gray-400 col-span-2 mt-3 border-b border-gray-700 pb-1 mb-1">False alarms</span>
                        
                        {settings.spatialEnabled && <>
                            <span className="font-semibold text-gray-400">Spatial:</span>
                            <span className="text-accent-error">{lastSessionStats.score.spatialFalseAlarms}</span>
                        </>}
                        {settings.audioEnabled && <>
                            <span className="font-semibold text-gray-400">Audio:</span>
                            <span className="text-accent-error">{lastSessionStats.score.audioFalseAlarms}</span>
                        </>}
                        {settings.colorEnabled && <>
                            <span className="font-semibold text-gray-400">Color:</span>
                            <span className="text-accent-error">{lastSessionStats.score.colorFalseAlarms}</span>
                        </>}
                        {settings.shapeEnabled && <>
                             <span className="font-semibold text-gray-400">Shape:</span>
                            <span className="text-accent-error">{lastSessionStats.score.shapeFalseAlarms}</span>
                        </>}
                    </div>
                </div>
            ) : (
                <p className="mb-8 text-gray-300">You've completed the session. Great work!</p>
            )}
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleStartTraining}
                className="flex-1 min-h-[56px] px-8 py-3 bg-secondary font-semibold rounded-xl pn-primary"
              >
                Again
              </button>
              <button
                onClick={() => setGameState(GameState.Start)}
                className="flex-1 min-h-[56px] px-8 py-3 bg-gray-700 font-semibold rounded-xl pn-quiet"
              >
                Done
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className={`min-h-screen w-full flex flex-col items-center justify-center bg-gray-900 font-sans ${gameState === GameState.Playing ? "h-screen p-2" : "p-4"}`}>
      {renderContent()}
    </main>
  );
};

export default App;
