export interface GameSettings { music: boolean; sfx: boolean; }

const scoreKey = (world: string, mode: string) => `ping-zero-day:${world}:${mode}:highscore`;

export function getHighScore(world: string, mode: string): number {
  return Number(localStorage.getItem(scoreKey(world, mode)) ?? 0);
}

export function setHighScore(world: string, mode: string, score: number): void {
  if (score > getHighScore(world, mode)) localStorage.setItem(scoreKey(world, mode), String(score));
}

export function getSettings(): GameSettings {
  return {
    music: localStorage.getItem('ping-zero-day:music') !== 'false',
    sfx: localStorage.getItem('ping-zero-day:sfx') !== 'false',
  };
}

export function setSetting(key: 'music' | 'sfx', value: boolean): void {
  localStorage.setItem(`ping-zero-day:${key}`, String(value));
}

// --- Progress persistence (Gate 2) ---
export interface GameProgress {
  cybersec: number;
  ai: number;
  devops: number;
}

const PROGRESS_KEY = 'pingzero_progress';

export function getProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        cybersec: Math.min(5, Math.max(0, parsed.cybersec ?? 0)),
        ai: Math.min(5, Math.max(0, parsed.ai ?? 0)),
        devops: Math.min(5, Math.max(0, parsed.devops ?? 0)),
      };
    }
  } catch {
    // ignore parse errors
  }
  return { cybersec: 0, ai: 0, devops: 0 };
}

export function setStageCleared(world: string, stage: number): void {
  const progress = getProgress();
  const key = world as keyof GameProgress;
  if (stage > progress[key]) {
    progress[key] = Math.min(5, stage);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }
}

export function isStageUnlocked(world: string, stage: number): boolean {
  const progress = getProgress();
  const key = world as keyof GameProgress;
  return stage <= progress[key] + 1;
}

export function isStageCleared(world: string, stage: number): boolean {
  const progress = getProgress();
  const key = world as keyof GameProgress;
  return stage <= progress[key];
}

// --- Wizard seen flag (Gate 1.4) ---
const WIZARD_KEY = 'pingzero_wizard_seen';
export function isWizardSeen(): boolean {
  return localStorage.getItem(WIZARD_KEY) === 'true';
}
export function setWizardSeen(): void {
  localStorage.setItem(WIZARD_KEY, 'true');
}

// --- Audio mix mode & volumes (Gate 3) ---
const MIX_KEY = 'pingzero_mix';
export type MixMode = 'balanced' | 'bgm' | 'sfx';
export function getMixMode(): MixMode {
  const v = localStorage.getItem(MIX_KEY);
  return v === 'bgm' || v === 'sfx' ? v : 'balanced';
}
export function setMixMode(mode: MixMode): void {
  localStorage.setItem(MIX_KEY, mode);
}

export function getBgmVolume(): number {
  return Number(localStorage.getItem('pingzero_vol_bgm') ?? 70);
}
export function setBgmVolume(v: number): void {
  localStorage.setItem('pingzero_vol_bgm', String(Math.max(0, Math.min(100, Math.round(v)))));
}
export function getSfxVolume(): number {
  return Number(localStorage.getItem('pingzero_vol_sfx') ?? 80);
}
export function setSfxVolume(v: number): void {
  localStorage.setItem('pingzero_vol_sfx', String(Math.max(0, Math.min(100, Math.round(v)))));
}
