export type Lang = 'es' | 'en';

export const translations: Record<Lang, Record<string, string>> = {
  es: {
    // Menu
    selectSector: 'SELECCIONA SECTOR OBJETIVO',
    executionProtocol: 'PROTOCOLO DE EJECUCIÓN',
    campaign: 'CAMPAÑA // 5 NIVELES',
    endless: 'INFINITO // SUPERVIVENCIA',
    deploySystem: '▶ DESPLEGAR SISTEMA [ ENTER ]',
    howToPlay: '? CÓMO JUGAR // BOOTCAMP [ H ]',
    record: 'RÉCORD',
    weapon: 'ARMA',
    threat: 'AMENAZA',
    sector: 'SECTOR',
    protocol: 'PROTOCOLO',
    recordHigh: 'RÉCORD MÁXIMO',
    keyboardHint: '[ ▲/▼/W/S ] FILA   [ ◀/▶/A/D ] OPCIÓN   [ 1/2/3 ] SECTOR   [ C/E ] MODO   [ ENTER ] CONFIRMAR',
    // Wizard
    wizardTitle: 'BOOTCAMP DEL SISTEMA // PROTOCOLO OPERATIVO',
    stage: 'ETAPA',
    of: 'DE',
    previous: '◀ ANTERIOR',
    nextStage: 'SIGUIENTE ETAPA ▶',
    deployNow: '▶ DESPLEGAR AHORA',
    close: '✖ CERRAR',
    // Fullscreen / Share / Language
    fullscreen: '⛶ PANTALLA COMPLETA',
    share: 'COMPARTIR',
    copied: '¡Copiado!',
    language: 'IDIOMA [ES|EN]',
    // HUD
    score: 'PUNTOS',
    nodes: 'NODOS (5)',
    sysTimer: 'TEMP.SIST',
    aimVert: '⇡ MIRA: VERT [V]',
    aimAngle: '⤢ MIRA: ÁNGULO [V]',
    reset: '↺ REINICIAR [R]',
    logs: '📋 REGISTROS [L]',
    bgm: 'BGM ♫',
    bgmOff: 'BGM: OFF',
    // Pause
    paused: '❚❚ MISIÓN PAUSADA',
    resume: '▶ REANUDAR MISIÓN [ P / ESC ]',
    // Game Over
    systemOverride: 'SISTEMA ANULADO',
    criticalBreach: 'BRECHA CRÍTICA ZERO-DAY // LOS 5 NODOS CAÍDOS',
    finalScore: 'PUNTUACIÓN FINAL',
    returnToTerminal: '▶ VOLVER AL TERMINAL',
    continues: 'CONTINUACIONES',
    continueBtn: '▶ CONTINUAR [ENTER]',
    // Stage clear
    stageCleared: 'NIVEL DESPLEGADO // ACCESO ASEGURADO',
    timeBonus: 'BONO DE TIEMPO',
    serverDefense: 'DEFENSA DE SERVIDORES',
    // Logs modal
    diagnostics: 'DIAGNÓSTICO DEL SISTEMA // REGISTROS EN TIEMPO REAL',
    dismissHint: 'PRESIONA [ L ] O [ ESC ] PARA CERRAR',
    clearLogs: '↺ LIMPIAR REGISTROS',
    copyDiagnostics: '📋 COPIAR DIAGNÓSTICO',
    copiedClipboard: '✔ ¡COPIADO AL PORTAPAPELES!',
    closeLogs: '✖ CERRAR [ ESC / L ]',
    eventAudit: 'AUDITORÍA DE EVENTOS (MÁS RECIENTES PRIMERO):',
    noEvents: 'Aún no hay eventos registrados.',
  },
  en: {
    // Menu
    selectSector: 'SELECT TARGET SECTOR',
    executionProtocol: 'EXECUTION PROTOCOL',
    campaign: 'CAMPAIGN // 5 STAGES',
    endless: 'ENDLESS // SURVIVAL',
    deploySystem: '▶ DEPLOY SYSTEM [ ENTER ]',
    howToPlay: '? HOW TO PLAY // SYSTEM BOOTCAMP [ H ]',
    record: 'RECORD',
    weapon: 'WEAPON',
    threat: 'THREAT',
    sector: 'SECTOR',
    protocol: 'PROTOCOL',
    recordHigh: 'RECORD HIGH',
    keyboardHint: '[ ▲/▼/W/S ] ROW   [ ◀/▶/A/D ] OPTION   [ 1/2/3 ] SECTOR   [ C/E ] MODE   [ ENTER ] CONFIRM',
    // Wizard
    wizardTitle: 'SYSTEM BOOTCAMP // OPERATIVE PROTOCOL',
    stage: 'STAGE',
    of: 'OF',
    previous: '◀ PREVIOUS',
    nextStage: 'NEXT STAGE ▶',
    deployNow: '▶ DEPLOY NOW',
    close: '✖ CLOSE',
    // Fullscreen / Share / Language
    fullscreen: '⛶ FULLSCREEN',
    share: 'SHARE',
    copied: 'Copied!',
    language: 'LANGUAGE [ES|EN]',
    // HUD
    score: 'SCORE',
    nodes: 'NODES (5)',
    sysTimer: 'SYS.TIMER',
    aimVert: '⇡ AIM: VERT [V]',
    aimAngle: '⤢ AIM: ANGLE [V]',
    reset: '↺ RESET [R]',
    logs: '📋 LOGS [L]',
    bgm: 'BGM ♫',
    bgmOff: 'BGM: OFF',
    // Pause
    paused: '❚❚ MISSION PAUSED',
    resume: '▶ RESUME MISSION [ P / ESC ]',
    // Game Over
    systemOverride: 'SYSTEM OVERRIDE',
    criticalBreach: 'CRITICAL ZERO-DAY BREACH // ALL 5 NODES DOWN',
    finalScore: 'FINAL SCORE',
    returnToTerminal: '▶ RETURN TO TERMINAL',
    continues: 'CONTINUES',
    continueBtn: '▶ CONTINUE [ENTER]',
    // Stage clear
    stageCleared: 'STAGE DEPLOYED // ACCESS SECURED',
    timeBonus: 'TIME BONUS',
    serverDefense: 'SERVER DEFENSE',
    // Logs modal
    diagnostics: 'SYSTEM DIAGNOSTICS & TELEMETRY // REAL-TIME LOGS',
    dismissHint: 'PRESS [ L ] OR [ ESC ] TO DISMISS',
    clearLogs: '↺ CLEAR LOGS',
    copyDiagnostics: '📋 COPY DIAGNOSTICS',
    copiedClipboard: '✔ COPIED TO CLIPBOARD!',
    closeLogs: '✖ CLOSE [ ESC / L ]',
    eventAudit: 'EVENT AUDIT TRAIL (MOST RECENT FIRST):',
    noEvents: 'No events logged yet.',
  },
};

export function t(lang: Lang, key: string): string {
  return translations[lang]?.[key] ?? translations.es[key] ?? key;
}

export function getLang(): Lang {
  const stored = localStorage.getItem('pingzero_lang');
  return stored === 'en' ? 'en' : 'es';
}

export function setLang(lang: Lang): void {
  localStorage.setItem('pingzero_lang', lang);
}
