import { FLOOR_Y } from './constants';
import type { Tier, WorldId } from './constants';

export interface LevelOrb {
  x: number;
  y: number;
  tier: Tier;
  vx: number;
}

export interface LevelPlatform {
  x: number;
  y: number;
  width: number;
  breakable?: boolean;
}

export interface LevelLadder {
  x: number;
  top: number;
  bottom: number;
}

export interface LevelServer {
  x: number;
  y?: number;
  hp?: number;
  label?: string;
}

export interface BossObjective {
  x: number;
  y: number;
  type: 'tokens_core' | 'deploy_terminal';
  hp: number;
  name: string;
}

export interface LevelLayout {
  name: string;
  seconds: number;
  worldWidth?: number;
  worldHeight?: number;
  floorY?: number;
  platforms: LevelPlatform[];
  ladders: LevelLadder[];
  orbs: LevelOrb[];
  servers: LevelServer[];
  boss?: BossObjective;
}

const worldLayouts: Record<WorldId, LevelLayout[]> = {
  // -------------------------------------------------------------------------
  // 1. CYBERSEC: CLASSIC PANG ARENA INFRASTRUCTURE DEFENSE
  // -------------------------------------------------------------------------
  cybersec: [
    {
      name: 'CYBERSEC // STAGE 01 [DEFEND SERVERS]',
      seconds: 75,
      platforms: [{ x: 480, y: 360, width: 220 }],
      ladders: [{ x: 480, top: 360, bottom: FLOOR_Y }],
      orbs: [
        { x: 250, y: 130, tier: 3, vx: 100 },
        { x: 710, y: 180, tier: 2, vx: -110 },
      ],
      servers: [
        { x: 240, hp: 4, label: 'AUTH-GATEWAY' },
        { x: 720, hp: 4, label: 'FIREWALL-01' },
      ],
    },
    {
      name: 'CYBERSEC // STAGE 02 [DATABASE CLUSTER]',
      seconds: 72,
      platforms: [
        { x: 300, y: 350, width: 180, breakable: true },
        { x: 650, y: 300, width: 200 },
      ],
      ladders: [
        { x: 300, top: 350, bottom: FLOOR_Y },
        { x: 650, top: 300, bottom: FLOOR_Y },
      ],
      orbs: [{ x: 480, y: 100, tier: 4, vx: 95 }],
      servers: [
        { x: 320, hp: 4, label: 'POSTGRES-CORE' },
        { x: 640, hp: 4, label: 'REDIS-CACHE' },
      ],
    },
    {
      name: 'CYBERSEC // STAGE 03 [ZERO-DAY RCE ATTACK]',
      seconds: 69,
      platforms: [
        { x: 210, y: 320, width: 160 },
        { x: 480, y: 230, width: 220, breakable: true },
        { x: 750, y: 350, width: 160 },
      ],
      ladders: [{ x: 480, top: 230, bottom: 500 }],
      orbs: [
        { x: 200, y: 120, tier: 3, vx: 120 },
        { x: 760, y: 150, tier: 3, vx: -120 },
      ],
      servers: [
        { x: 180, hp: 4, label: 'PRIMARY-NODE' },
        { x: 480, hp: 4, label: 'KMS-VAULT' },
        { x: 780, hp: 4, label: 'BACKUP-NODE' },
      ],
    },
    {
      name: 'CYBERSEC // STAGE 04 [BOTNET DUAL RACKS]',
      seconds: 66,
      platforms: [
        { x: 320, y: 390, width: 180, breakable: true },
        { x: 640, y: 390, width: 180, breakable: true },
        { x: 480, y: 260, width: 250 },
      ],
      ladders: [
        { x: 320, top: 390, bottom: 500 },
        { x: 640, top: 390, bottom: 500 },
      ],
      orbs: [
        { x: 300, y: 100, tier: 4, vx: 110 },
        { x: 670, y: 140, tier: 2, vx: -130 },
      ],
      servers: [
        { x: 200, hp: 4, label: 'MAIN-FRAME A' },
        { x: 760, hp: 4, label: 'MAIN-FRAME B' },
      ],
    },
    {
      name: 'CYBERSEC // STAGE 05 [MAINFRAME LOCKDOWN]',
      seconds: 63,
      platforms: [
        { x: 200, y: 330, width: 150 },
        { x: 480, y: 380, width: 190, breakable: true },
        { x: 760, y: 330, width: 150 },
        { x: 480, y: 220, width: 210 },
      ],
      ladders: [{ x: 480, top: 220, bottom: 500 }],
      orbs: [
        { x: 170, y: 100, tier: 3, vx: 130 },
        { x: 790, y: 120, tier: 3, vx: -130 },
        { x: 480, y: 80, tier: 4, vx: 100 },
      ],
      servers: [
        { x: 220, hp: 5, label: 'CLUSTER-ALPHA' },
        { x: 480, hp: 5, label: 'ZERO-DAY CORE' },
        { x: 740, hp: 5, label: 'CLUSTER-BETA' },
      ],
    },
  ],

  // -------------------------------------------------------------------------
  // 2. AI / LLM SEC: VERTICAL TOWER ASCENT & TOKENS CORE PURGE
  // -------------------------------------------------------------------------
  ai: [
    {
      name: 'AI TOWER // TIER 01 [ASCEND & DEFEND]',
      seconds: 85,
      worldWidth: 1280,
      worldHeight: 2000,
      floorY: 1940,
      platforms: [
        { x: 480, y: 1667, width: 280 },
        { x: 260, y: 1360, width: 220 },
        { x: 700, y: 1120, width: 240 },
        { x: 380, y: 827, width: 260 },
        { x: 580, y: 533, width: 280 },
        { x: 480, y: 267, width: 320 },
      ],
      ladders: [
        { x: 480, top: 1667, bottom: 1450 },
        { x: 260, top: 1360, bottom: 1250 },
        { x: 700, top: 1120, bottom: 1020 },
        { x: 380, top: 827, bottom: 840 },
        { x: 580, top: 533, bottom: 620 },
        { x: 480, top: 267, bottom: 400 },
      ],
      orbs: [
        { x: 300, y: 1467, tier: 3, vx: 110 },
        { x: 680, y: 1000, tier: 2, vx: -115 },
        { x: 480, y: 467, tier: 3, vx: 120 },
      ],
      servers: [
        { x: 280, hp: 4, label: 'NEURAL NODE 01' },
        { x: 680, hp: 4, label: 'SYNAPSE HUB' },
      ],
      boss: {
        x: 480,
        y: 147,
        type: 'tokens_core',
        hp: 6,
        name: 'ROGUE TOKENS CORE',
      },
    },
    {
      name: 'AI TOWER // TIER 02 [JAILBREAK ESCAPE]',
      seconds: 80,
      worldWidth: 1280,
      worldHeight: 2000,
      floorY: 1940,
      platforms: [
        { x: 340, y: 1707, width: 240, breakable: true },
        { x: 680, y: 1467, width: 240 },
        { x: 300, y: 1200, width: 220 },
        { x: 866, y: 960, width: 260, breakable: true },
        { x: 533, y: 693, width: 250 },
        { x: 480, y: 293, width: 340 },
      ],
      ladders: [
        { x: 340, top: 1707, bottom: 1450 },
        { x: 680, top: 1467, bottom: 1280 },
        { x: 300, top: 1200, bottom: 1100 },
        { x: 866, top: 960, bottom: 900 },
        { x: 533, top: 693, bottom: 720 },
        { x: 480, top: 293, bottom: 520 },
      ],
      orbs: [
        { x: 480, y: 1200, tier: 4, vx: 100 },
        { x: 466, y: 800, tier: 3, vx: -120 },
        { x: 600, y: 533, tier: 2, vx: 125 },
      ],
      servers: [
        { x: 260, hp: 4, label: 'MODEL WEIGHTS A' },
        { x: 700, hp: 4, label: 'MODEL WEIGHTS B' },
      ],
      boss: {
        x: 480,
        y: 147,
        type: 'tokens_core',
        hp: 8,
        name: 'ROGUE TOKENS CORE',
      },
    },
    {
      name: 'AI TOWER // TIER 03 [LATENT SPACE]',
      seconds: 78,
      worldWidth: 1280,
      worldHeight: 2000,
      floorY: 1940,
      platforms: [
        { x: 500, y: 1680, width: 260 },
        { x: 250, y: 1387, width: 200, breakable: true },
        { x: 959, y: 1147, width: 220 },
        { x: 380, y: 867, width: 240, breakable: true },
        { x: 826, y: 587, width: 240 },
        { x: 480, y: 293, width: 320 },
      ],
      ladders: [
        { x: 500, top: 1680, bottom: 1450 },
        { x: 250, top: 1387, bottom: 1260 },
        { x: 959, top: 1147, bottom: 1040 },
        { x: 380, top: 867, bottom: 860 },
        { x: 826, top: 587, bottom: 650 },
        { x: 480, top: 293, bottom: 440 },
      ],
      orbs: [
        { x: 260, y: 1150, tier: 3, vx: 125 },
        { x: 700, y: 1000, tier: 4, vx: -110 },
        { x: 533, y: 467, tier: 2, vx: 130 },
      ],
      servers: [
        { x: 240, hp: 4, label: 'ATTENTION NODE' },
        { x: 480, hp: 4, label: 'EMBEDDING DB' },
        { x: 959, hp: 4, label: 'KV-CACHE' },
      ],
      boss: {
        x: 480,
        y: 147,
        type: 'tokens_core',
        hp: 9,
        name: 'ROGUE TOKENS CORE',
      },
    },
    {
      name: 'AI TOWER // TIER 04 [PROMPT POISON]',
      seconds: 75,
      worldWidth: 1280,
      worldHeight: 2000,
      floorY: 1940,
      platforms: [
        { x: 360, y: 1707, width: 240 },
        { x: 660, y: 1413, width: 240, breakable: true },
        { x: 300, y: 850, width: 220 },
        { x: 680, y: 853, width: 240 },
        { x: 380, y: 573, width: 240, breakable: true },
        { x: 480, y: 280, width: 340 },
      ],
      ladders: [
        { x: 360, top: 1707, bottom: 1450 },
        { x: 660, top: 1413, bottom: 1280 },
        { x: 300, top: 850, bottom: 1060 },
        { x: 680, top: 853, bottom: 850 },
        { x: 380, top: 573, bottom: 640 },
        { x: 480, top: 280, bottom: 430 },
      ],
      orbs: [
        { x: 500, y: 1150, tier: 4, vx: 115 },
        { x: 300, y: 1000, tier: 3, vx: -125 },
        { x: 866, y: 467, tier: 3, vx: 130 },
      ],
      servers: [
        { x: 280, hp: 4, label: 'INFERENCE API' },
        { x: 680, hp: 4, label: 'GUARDRAIL SRV' },
      ],
      boss: {
        x: 480,
        y: 147,
        type: 'tokens_core',
        hp: 10,
        name: 'ROGUE TOKENS CORE',
      },
    },
    {
      name: 'AI TOWER // TIER 05 [SINGULARITY PINNACLE]',
      seconds: 72,
      worldWidth: 1280,
      worldHeight: 2000,
      floorY: 1940,
      platforms: [
        { x: 500, y: 1680, width: 260, breakable: true },
        { x: 260, y: 1387, width: 220 },
        { x: 740, y: 1120, width: 220, breakable: true },
        { x: 533, y: 840, width: 260 },
        { x: 853, y: 560, width: 240 },
        { x: 480, y: 267, width: 360 },
      ],
      ladders: [
        { x: 500, top: 1680, bottom: 1450 },
        { x: 260, top: 1387, bottom: 1260 },
        { x: 740, top: 1120, bottom: 1040 },
        { x: 533, top: 840, bottom: 840 },
        { x: 853, top: 560, bottom: 630 },
        { x: 480, top: 267, bottom: 420 },
      ],
      orbs: [
        { x: 300, y: 1200, tier: 4, vx: 125 },
        { x: 700, y: 800, tier: 4, vx: -125 },
        { x: 480, y: 467, tier: 3, vx: 130 },
      ],
      servers: [
        { x: 293, hp: 5, label: 'CORE QUANTUM' },
        { x: 480, hp: 5, label: 'MASTER TENSOR' },
        { x: 740, hp: 5, label: 'SECURITY AIRGAP' },
      ],
      boss: {
        x: 480,
        y: 147,
        type: 'tokens_core',
        hp: 12,
        name: 'ROGUE TOKENS CORE',
      },
    },
  ],

  // -------------------------------------------------------------------------
  // 3. DEVOPS / SRE: HORIZONTAL CI/CD PIPELINE RUSH
  // -------------------------------------------------------------------------
  devops: [
    {
      name: 'CI/CD RUSH // TRACK 01 [SPRINT TO PROD]',
      seconds: 85,
      worldWidth: 3200,
      worldHeight: 720,
      floorY: 500,
      platforms: [
        { x: 533, y: 480, width: 200 },
        { x: 1067, y: 427, width: 220, breakable: true },
        { x: 1667, y: 480, width: 240 },
        { x: 2240, y: 413, width: 220, breakable: true },
        { x: 2773, y: 480, width: 260 },
      ],
      ladders: [
        { x: 533, top: 480, bottom: 500 },
        { x: 1667, top: 480, bottom: 500 },
        { x: 2773, top: 480, bottom: 500 },
      ],
      orbs: [
        { x: 933, y: 160, tier: 3, vx: -110 },
        { x: 2667, y: 133, tier: 4, vx: -120 },
        { x: 2867, y: 187, tier: 2, vx: -130 },
      ],
      servers: [
        { x: 400, hp: 4, label: 'BUILD-RUNNER 01' },
        { x: 1533, hp: 4, label: 'STAGING-K8S' },
        { x: 2600, hp: 4, label: 'PROD-GATEWAY' },
      ],
      boss: {
        x: 3040,
        y: 453,
        type: 'deploy_terminal',
        hp: 6,
        name: 'PROD DEPLOY TERMINAL',
      },
    },
    {
      name: 'CI/CD RUSH // TRACK 02 [OUTAGE ROLLBACK]',
      seconds: 80,
      worldWidth: 3200,
      worldHeight: 720,
      floorY: 500,
      platforms: [
        { x: 600, y: 453, width: 220, breakable: true },
        { x: 1173, y: 507, width: 240 },
        { x: 1733, y: 300, width: 200, breakable: true },
        { x: 2293, y: 480, width: 220 },
        { x: 2800, y: 440, width: 240 },
      ],
      ladders: [
        { x: 1173, top: 507, bottom: 500 },
        { x: 2293, top: 480, bottom: 500 },
      ],
      orbs: [
        { x: 1600, y: 133, tier: 4, vx: -115 },
        { x: 2133, y: 160, tier: 3, vx: -125 },
        { x: 2933, y: 147, tier: 3, vx: -130 },
      ],
      servers: [
        { x: 507, hp: 4, label: 'UNIT-TESTS' },
        { x: 1667, hp: 4, label: 'INTEG-CLUSTER' },
        { x: 2667, hp: 4, label: 'CANARY-PROD' },
      ],
      boss: {
        x: 3040,
        y: 453,
        type: 'deploy_terminal',
        hp: 8,
        name: 'PROD DEPLOY TERMINAL',
      },
    },
    {
      name: 'CI/CD RUSH // TRACK 03 [P0 HOTFIX SPRINT]',
      seconds: 78,
      worldWidth: 3200,
      worldHeight: 720,
      floorY: 500,
      platforms: [
        { x: 560, y: 480, width: 200 },
        { x: 1093, y: 413, width: 220, breakable: true },
        { x: 1680, y: 493, width: 240 },
        { x: 2240, y: 427, width: 220, breakable: true },
        { x: 2827, y: 350, width: 250 },
      ],
      ladders: [
        { x: 560, top: 480, bottom: 500 },
        { x: 1680, top: 493, bottom: 500 },
        { x: 2827, top: 350, bottom: 500 },
      ],
      orbs: [
        { x: 1067, y: 120, tier: 4, vx: -120 },
        { x: 1450, y: 147, tier: 4, vx: -130 },
        { x: 2180, y: 133, tier: 2, vx: -135 },
      ],
      servers: [
        { x: 373, hp: 4, label: 'GIT-RUNNER' },
        { x: 1467, hp: 4, label: 'TERRAFORM-CORE' },
        { x: 2640, hp: 4, label: 'REDIS-CACHE' },
      ],
      boss: {
        x: 3040,
        y: 453,
        type: 'deploy_terminal',
        hp: 9,
        name: 'PROD DEPLOY TERMINAL',
      },
    },
    {
      name: 'CI/CD RUSH // TRACK 04 [CHAOS ENGINEERING]',
      seconds: 75,
      worldWidth: 3200,
      worldHeight: 720,
      floorY: 500,
      platforms: [
        { x: 613, y: 440, width: 220, breakable: true },
        { x: 1600, y: 507, width: 240 },
        { x: 1760, y: 413, width: 210, breakable: true },
        { x: 2320, y: 493, width: 230 },
        { x: 2853, y: 440, width: 240 },
      ],
      ladders: [
        { x: 1600, top: 507, bottom: 500 },
        { x: 2320, top: 493, bottom: 500 },
      ],
      orbs: [
        { x: 1267, y: 133, tier: 4, vx: -125 },
        { x: 2200, y: 147, tier: 4, vx: -130 },
        { x: 3000, y: 120, tier: 3, vx: -135 },
      ],
      servers: [
        { x: 427, hp: 4, label: 'LOAD-BALANCER' },
        { x: 1600, hp: 4, label: 'INGRESS-K8S' },
        { x: 2693, hp: 4, label: 'POSTGRES-PROD' },
      ],
      boss: {
        x: 3040,
        y: 453,
        type: 'deploy_terminal',
        hp: 10,
        name: 'PROD DEPLOY TERMINAL',
      },
    },
    {
      name: 'CI/CD RUSH // TRACK 05 [FINAL PRODUCTION GATE]',
      seconds: 72,
      worldWidth: 3200,
      worldHeight: 720,
      floorY: 500,
      platforms: [
        { x: 587, y: 480, width: 210, breakable: true },
        { x: 1147, y: 427, width: 230 },
        { x: 1280, y: 493, width: 230, breakable: true },
        { x: 1700, y: 413, width: 240 },
        { x: 2827, y: 480, width: 250 },
      ],
      ladders: [
        { x: 1147, top: 427, bottom: 500 },
        { x: 1700, top: 413, bottom: 500 },
        { x: 2827, top: 480, bottom: 500 },
      ],
      orbs: [
        { x: 1133, y: 133, tier: 4, vx: -130 },
        { x: 2067, y: 120, tier: 4, vx: -135 },
        { x: 2960, y: 133, tier: 4, vx: -140 },
      ],
      servers: [
        { x: 347, hp: 5, label: 'PRIMARY-AUTH' },
        { x: 1533, hp: 5, label: 'GLOBAL-ROUTER' },
        { x: 2640, hp: 5, label: 'PROD-DATABASE' },
      ],
      boss: {
        x: 3040,
        y: 453,
        type: 'deploy_terminal',
        hp: 12,
        name: 'PROD DEPLOY TERMINAL',
      },
    },
  ],
};

export function getLevel(world: WorldId, stage: number): LevelLayout {
  const safeStage = Math.max(1, Math.min(5, stage));
  return worldLayouts[world][safeStage - 1];
}
