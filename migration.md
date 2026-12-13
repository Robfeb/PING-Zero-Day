# PING! Zero-Day — Migration Plan
## Sugerencias aplicadas desde el GDD de *Escape from FIB* + upgrade a Phaser 4

> **Fuente:** `escape_from_fib_game_design_document_gdd.md` — un beat 'em up con Phaser 4 que funciona bien y tiene mecánicas pulidas de UX, progresión, feedback audiovisual y pipeline gráfico moderno.
> **Destino:** `PING-Zero-Day` — arcade tipo *Pang* con 3 mundos temáticos y 15 niveles. `package.json` ya declara `phaser@^4.2.1`, pero el código aún usa patrones de Phaser 3.
> **Idiomas objetivo:** Español (ES, por defecto) + Inglés (EN), con toggle instantáneo y persistencia en `localStorage`.
> **Restricciones técnicas:** Ninguna. Se puede tocar cualquier parte del código.
> **Formato:** Solo diseño y planificación. Sin código.

---

## Resumen de sugerencias a migrar

| # | Sugerencia | Área | Gate |
|---|-----------|------|------|
| 0a | **Auditoría y migración Phaser 3 → 4** del código existente | Motor / Refactor | Gate 0 |
| 0b | **Resolución 1280×720** (subida desde 960×540) | Gráfico / Layout | Gate 4 |
| 0c | **Fondos con parallax multi-capa** por mundo | Gráfico / Escenario | Gate 4 |
| 0d | **Sistema de iluminación Phaser 4** (luces con `z`, conos) | Gráfico / FX | Gate 4 |
| 0e | **Filtros unificados Phaser 4** (glow, blur, vignette) en vez de PostFX v3 | Gráfico / PostFX | Gate 4 |
| 0f | **Sprites GPU / TilemapGPULayer** para rendimiento en pantallas grandes | Rendimiento | Gate 4 |
| 0g | **Y-sorting / depth dinámico** mejorado para profondeur 2.5D | Gráfico / Depth | Gate 4 |
| 0h | **Partículas y VFX ampliados** con los nuevos emisores de v4 | Gráfico / Juice | Gate 4 |
| 1 | **Multi-idioma ES/EN** con toggle instantáneo y persistencia | i18n / UX | Gate 1 |
| 2 | **Fullscreen toggle** | UX / Pantalla | Gate 1 |
| 3 | **Botón Share** (Web Share API + fallback clipboard) | Social | Gate 1 |
| 4 | **Wizard auto-open** en primer lanzamiento | Onboarding | Gate 1 |
| 5 | **Hit-stop** (micro-pausa de ~30ms en impactos fuertes) | Juice / Feedback | Gate 1 |
| 6 | **Stage Select** con niveles desbloqueables y badges (reemplaza Campaign/Endless) | Progresión | Gate 2 |
| 7 | **Persistencia de progreso** (stages cleared en `localStorage`) | Progresión | Gate 2 |
| 8 | **Sistema de Continues** (vidas extra tras game over) | Progresión | Gate 2 |
| 9 | **Mezclador de audio** BALANCED / BGM+ / SFX+ con persistencia | Audio | Gate 3 |
| 10 | **Indicador "GO →"** de dirección tras limpiar zona | Feedback | Gate 3 |
| 11 | **Efectos de pantalla** adicionales (flash en daño recibido, vignette) | Juice / Feedback | Gate 3 |
| 12 | **Volumen granular** guardado en `localStorage` | Audio | Gate 3 |

---

## Gate 0 — Phaser 4 Refactor (fundacional)

Antes de tocar nada más, auditar el código para eliminar patrones de Phaser 3 que Phaser 4 ya no soporta o que Phaser 4 resuelve mejor. El `package.json` ya apunta a `^4.2.1`, así que el salto de versión está hecho; falta que el código lo aproveche.

### 0.1 Auditoría de breaking changes de Phaser 4
- **Qué:** Revisar todo `src/` buscando usos de APIs eliminadas o cambiadas en v4:
  - **PostFX / BitmapMask** → reemplazados por el **sistema unificado Filter** (se aplica a cualquier GameObject o cámara, se pueden apilar).
  - **Pipeline system de v3** → eliminado; el nuevo renderer usa **RenderNodes** internos. No hacer llamadas WebGL directas.
  - **Luces**: en v4 las luces usan un valor `z` explícito de altura (en v3 era implícito según resolución).
  - **Texture orientation**: en v4 las texturas ya siguen el estándar WebGL (sin el workaround de voltear framebuffers).
  - **Clases eliminadas**: `Point`, `Mesh`, `BitmapMask`, `Camera3D`, `Layer3D`, plugin de Facebook.
  - **Shaders**: la API de Shader pasa a ser **config-based** (más limpia y tipada).
- **Cómo:** Seguir la [guía oficial de migración v3→v4](https://github.com/phaserjs/phaser/blob/master/changelog/v4/4.0/MIGRATION-GUIDE.md). La mayoría del código estándar (Scenes, Sprites, Arcade Physics, Tweens, Input, Audio) funciona sin cambios; los rotos están en rendering.
- **Verificación:**
  - [ ] `npm install` instala `phaser@^4.2.1` sin conflictos.
  - [ ] `npm run build` compila con cero errores de TypeScript contra los tipos de Phaser 4.
  - [ ] El juego arranca y todas las escenas cargan sin errores en consola.
  - [ ] Ningún uso residual de `BitmapMask`, `PostFX` de v3, o llamadas WebGL directas.

### 0.2 Normalizar el pipeline de texturas
- **Qué:** Asegurar que `BootScene` y `proceduralArt.ts` usan APIs compatibles con v4 (CanvasTexture, Graphics → texture) sin depender de comportamientos internos del renderer de v3.
- **Cómo:** Revisar `bakeTextures()` y verificar que todas las texturas generadas se crean correctamente bajo el nuevo sistema de texturas orientado a WebGL.
- **Verificación:**
  - [ ] Todas las texturas procedurally generadas aparecen correctamente en pantalla.
  - [ ] No hay texturas "volteadas" o con offset incorrecto.

---

## Gate 1 — Quick Wins & UX Essentials

Mejoras de alto impacto y bajo riesgo que hacen el juego más accesible e inmersivo de inmediato.

### 1.1 Multi-idioma ES / EN
- **Qué:** Toda la UI del juego (menú, HUD, wizard, pausa, game over, logs modal, toasts) disponible en español e inglés.
- **Cómo:**
  - Crear un módulo `src/i18n/translations.ts` con un objeto por idioma (`es`, `en`) y claves tipadas.
  - Botón `LANGUAGE [ES|EN]` en el menú principal y en la pantalla de pausa, con cambio instantáneo (sin reiniciar escena).
  - Persistir la elección en `localStorage` (`pingzero_lang`).
  - Español por defecto en el primer lanzamiento.
- **Verificación:**
  - [ ] `npm run build` compila sin errores.
  - [ ] Todos los textos de la UI cambian al pulsar el toggle ES↔EN.
  - [ ] El idioma elegido se mantiene tras cerrar y reabrir el juego.

### 1.2 Fullscreen toggle
- **Qué:** Botón `⛶ FULL` en el menú principal y en el HUD de juego.
- **Cómo:** Usar `this.scale.startFullscreen()` / `stopFullscreen()` de Phaser, con icono que cambia según estado.
- **Verificación:**
  - [ ] El botón alterna fullscreen correctamente en desktop.
  - [ ] No rompe el layout del HUD ni los controles táctiles.

### 1.3 Botón Share
- **Qué:** Botón `SHARE` en el menú principal que comparte la URL del juego.
- **Cómo:** Usar `navigator.share({ title, url })` si está disponible; si no, copiar al portapapeles con feedback visual ("¡Copiado!").
- **Verificación:**
  - [ ] En navegador con Web Share API, se abre el diálogo nativo.
  - [ ] En navegador sin Web Share API, la URL se copia al portapapeles.

### 1.4 Wizard auto-open en primer lanzamiento
- **Qué:** El wizard de 4 pasos ("System Bootcamp") se abre automáticamente la primera vez que se lanza el juego.
- **Cómo:** Flag `pingzero_wizard_seen` en `localStorage`. Si no existe, abrir el wizard al entrar al menú; al cerrarlo (o completarlo), guardar el flag.
- **Verificación:**
  - [ ] Primera partida: el wizard se abre solo.
  - [ ] Partidas siguientes: el menú aparece directo, con botón `?` para reabrirlo.

### 1.5 Hit-stop (micro-congelación en impactos fuertes)
- **Qué:** Pausa de ~30ms del juego (no del render) cuando ocurre un impacto grande: pop de orb Tier 4, golpe al jugador, escudo roto, boss derrotado.
- **Cómo:** En el punto del impacto, llamar a `this.physics.world.pause()` + `this.time.delayedCall(30, () => this.physics.world.resume())`, o usar un freeze breve del loop. Aplicar solo en eventos de alto impacto para no fatigar.
- **Verificación:**
  - [ ] Al explotar un orb XL se aprecia una micro-pausa antes del shake.
  - [ ] Al recibir daño sin escudo, el golpe se siente "pesado".
  - [ ] El juego sigue funcionando con normalidad tras el hit-stop.

---

## Gate 2 — Progression & Persistence

Sistema de progresión que convierte el juego en una experiencia rejugable con objetivos claros.

### 2.1 Stage Select (reemplaza Campaign/Endless)
- **Qué:** Pantalla de selección de stages con los 15 niveles (5 por mundo). El modo campaña avanza en orden; los stages se desbloquean al completar el anterior.
- **Cómo:**
  - El menú principal muestra una cuadrícula de stages agrupados por mundo (Cybersec 1-5, AI 1-5, DevOps 1-5).
  - Cada stage muestra: número, nombre, badge de "cleared" (✔) si se completó, y bloqueo (🔒) si aún no está desbloqueado.
  - `localStorage` guarda `pingzero_progress` = `{ cybersec: 3, ai: 1, devops: 0 }` (stage más alto desbloqueado por mundo).
  - El modo **Endless** pasa a ser un botón separado en el menú ("ENDLESS // SURVIVAL"), no un protocolo global.
- **Verificación:**
  - [ ] Solo el stage 1 de cada mundo está disponible al inicio.
  - [ ] Al completar un stage, el siguiente se desbloquea y muestra ✔.
  - [ ] El progreso se mantiene tras recargar la página.
  - [ ] Se puede rejugar cualquier stage desbloqueado.

### 2.2 Persistencia de progreso
- **Qué:** Guardar en `localStorage` qué stages se han completado, además de los high scores que ya existen.
- **Cómo:** Ampliar `src/utils/storage.ts` con funciones `getProgress()`, `setStageCleared(world, stage)`, `isStageUnlocked(world, stage)`.
- **Verificación:**
  - [ ] Completar stage 2 de Cybersec guarda el progreso.
  - [ ] Al volver al menú, el stage 3 aparece desbloqueado y el 2 con ✔.

### 2.3 Sistema de Continues
- **Qué:** Al llegar a 0 vidas, en lugar de game over inmediato, ofrecer **3 continues**. Cada continue restaura 3 vidas y reinicia el stage actual.
- **Cómo:**
  - Pantalla de game over muestra: "CONTINUES: 3" con botón `▶ CONTINUE [ENTER]` además de `RETURN TO TERMINAL`.
  - Cada continue decrementa el contador; a 0, solo queda volver al menú.
  - Persistir continues restantes por partida (no en localStorage; se reinicia al empezar run nueva).
- **Verificación:**
  - [ ] Al perder todas las vidas, aparece la opción de continue.
  - [ ] Al usar continue, el stage se reinicia con 3 vidas y 1 continue menos.
  - [ ] Al agotar los 3 continues, solo queda volver al menú.

---

## Gate 3 — Polish & Juice

Capa de pulido audiovisual y de feedback direccional.

### 3.1 Mezclador de audio BALANCED / BGM+ / SFX+
- **Qué:** Tres modos de mezcla de volumen, como en el GDD:
  - **BALANCED:** BGM y SFX al mismo nivel.
  - **BGM+:** la música sube respecto a los efectos.
  - **SFX+:** los efectos suben respecto a la música.
- **Cómo:** Añadir un `mixMode` en `SynthAudio.ts` que ajuste los `gainNode` de BGM y SFX. Botón `MIX [BALANCED|BGM+|SFX+]` en el menú y en el HUD. Persistir en `localStorage` (`pingzero_mix`).
- **Verificación:**
  - [ ] Cambiar de BALANCED a BGM+ se nota la música más presente.
  - [ ] Cambiar a SFX+ se notan más los efectos.
  - [ ] El modo elegido se recuerda al reiniciar.

### 3.2 Indicador "GO →"
- **Qué:** Tras limpiar todos los orbes de una zona (o derrotar al boss), aparece un indicador parpadeante `GO →` apuntando hacia la siguiente zona/objetivo hasta que el jugador llegue.
- **Cómo:** Al detectar `levelClear` o transición entre ondas, mostrar texto `GO →` parpadeante en el borde derecho de la pantalla (o dirección que corresponda) durante unos segundos.
- **Verificación:**
  - [ ] Al limpiar todos los orbes, aparece `GO →` parpadeando.
  - [ ] Desaparece al avanzar o tras unos segundos.

### 3.3 Efectos de pantalla adicionales
- **Qué:** Ampliar el feedback visual de pantalla completa:
  - **Flash rojo en daño recibido** (sin escudo): overlay rojo breve a pantalla completa.
  - **Vignette dinámico** durante el Time Freeze (mejorar el overlay plano actual con bordes osurecidos).
  - **Flash verde en stage clear** además del banner actual.
- **Cómo:** Usar el **sistema unificado Filter de Phaser 4** (reemplaza PostFX de v3) para aplicar glow/vignette a la cámara, o rectángulos fullscreen con tween de alpha.
- **Verificación:**
  - [ ] Al recibir daño sin escudo, la pantalla flashea en rojo.
  - [ ] Durante Time Freeze, se aprecia un vignette helado.
  - [ ] Al completar un stage, hay un flash verde de confirmación.

### 3.4 Volumen granular persistido
- **Qué:** Sliders o botones de volumen independientes para BGM y SFX (ej: 0-100%), guardados en `localStorage`.
- **Cómo:** Ampliar `SynthAudio` con `setBgmVolume(v)` y `setSfxVolume(v)`; en el menú, una fila de ajuste rápido (ej: `BGM - 70% +` / `SFX - 80% +`). Persistir como `pingzero_vol_bgm` y `pingzero_vol_sfx`.
- **Verificación:**
  - [ ] Se puede subir/bajar el volumen de BGM independientemente del SFX.
  - [ ] Los valores se mantienen tras reiniciar el juego.

---

## Gate 4 — Visual Upgrade & Phaser 4 Graphics

Aprovechar las novedades gráficas de Phaser 4 y subir el nivel visual inspirándose en el pipeline del GDD (1280×720, parallax, iluminación, filtros).

### 4.1 Resolución 1280×720
- **Qué:** Subir la resolución lógica de `960×540` a `1280×720` (16:9, como el GDD), manteniendo `Phaser.Scale.FIT` + `CENTER_BOTH`.
- **Cómo:**
  - Actualizar `GAME_WIDTH`/`GAME_HEIGHT` en `constants.ts`.
  - Revisar todos los valores hardcodeados de posición/tamaño en escenas y entidades (HUD, menús, botones táctiles, tamaños de orbs y jugador) para que escalen bien a 1280×720.
  - Considerar un factor de escala global para elementos de UI.
- **Verificación:**
  - [ ] El juego se ve nítido a 1280×720 en desktop.
  - [ ] El HUD, menú y controles táctiles siguen bien proporciónados.
  - [ ] No hay elementos cortados ni fuera de pantalla.

### 4.2 Fondos con parallax multi-capa por mundo
- **Qué:** Cada mundo con varias capas de fondo que se mueven a distintas velocidades (lejos, medio, cerca), como los segmentos de 8960px del GDD.
- **Cómo:**
  - Rediseñar `cybersec-background`, `ai-background`, `devops-background` como 2-3 tileSprites superpuestos con `setScrollFactor` distinto por capa.
  - Capas lejanas: siluetas de racks de servidores / nodos neuronales / pipeline CI-CD con movimiento lento.
  - Capa media: elementos decorativos (luces LED, líneas sinápticas, beacons).
  - Capa cercana: el grid de suelo actual.
- **Verificación:**
  - [ ] Al movern la cámara (mundo AI vertical, DevOps horizontal), las capas se desplazan a velocidades distintas.
  - [ ] No hay artefactos de borde ni repeticiones visibles.

### 4.3 Iluminación Phaser 4 (luces con z + conos)
- **Qué:** Usar el nuevo sistema de luces de Phaser 4 (con valor `z` explícito) para dar profundidad: focos sobre el jugador, brillo de orbs XL, alerta roja en el boss.
- **Cómo:**
  - Habilitar luces en la config del juego.
  - Añadir luces puntuales que sigan al jugador y al antagonista.
  - Conos de luz (ya no requieren máscara ni doble render en v4) para el foco del harpoon o alertas.
- **Verificación:**
  - [ ] Las luces se renderizan correctamente con altura `z`.
  - [ ] El rendimiento se mantiene a 60 FPS con luces activas.

### 4.4 Filtros unificados Phaser 4 (glow, blur, vignette)
- **Qué:** Usar el **sistema unificado Filter** de v4 (que reemplaza PostFX y BitmapMask de v3) para efectos de post-procesado apilables.
- **Cómo:**
  - Aplicar un filtro de **glow/bloom** a la cámara o a objetos específicos (orbs, harpoon, HUD) para potenciar el look neon.
  - **Vignette** permanente sutil + vignette helado durante Time Freeze.
  - **Blur** momentáneo en hit-stop o al pausar.
- **Verificación:**
  - [ ] Los orbs y el harpoon brillan con efecto glow.
  - [ ] El vignette se ve en los bordes sin tapar el HUD.
  - [ ] No hay fugas de rendimiento (mantener 60 FPS).

### 4.5 Sprites GPU / TilemapGPULayer
- **Qué:** Usar `SpriteGPULayer` y `TilemapGPULayer` de Phaser 4 para renderizar grandes cantidades de sprites/tiles en una sola draw call (ideal para partículas, fondos densos y mundo a 1280×720).
- **Cómo:** Migrar las partículas de pops/shockwaves y los elementos repetitivos del fondo a capas GPU.
- **Verificación:**
  - [ ] Las explosiones de partículas siguen viéndose bien.
  - [ ] El FPS no cae con muchos orbs/partículas en pantalla.

### 4.6 Y-sorting / depth dinámico 2.5D
- **Qué:** Sistema de profundidad donde los objetos ordenan su `depth` según su posición Y en el suelo, como el Y-sorting del GDD, para que el jugador pase delante/detrás de orbs y servidores de forma natural.
- **Cómo:** En `update()`, recalcular `setDepth(groundY)` para player, orbs, servidores y pickups. Mantener el `zOffset` visual de salto separado de las coordenadas de suelo.
- **Verificación:**
  - [ ] Al saltar, el jugador pasa por delante de los orbes bajos y detrás de los altos según su Y.
  - [ ] Los servidores y lockers se ordenan correctamente respecto al jugador.

### 4.7 Partículas y VFX ampliados
- **Qué:** Ampliar el sistema de partículas con los nuevos emisores de Phaser 4 (más opciones de blend mode, trails, gravedad por partícula) para pops de orbs, explosiones de boss, rastro del harpoon y recolecciones.
- **Cómo:** Revisar cada `this.add.particles(...)` y potenciar: más quantité en Tier 4, trails en el Patch Bullet, sparks direccionales en el impacto del harpoon.
- **Verificación:**
  - [ ] Los pops de orb XL tienen una explosión visiblemente mayor que los Tier 1.
  - [ ] El rastro del Patch Bullet se ve fluido.
  - [ ] Rendimiento estable a 60 FPS con todos los efectos activos.

---

## Orden recomendado de implementación

```
Gate 0 (fundación)     →  0.1 auditoría Phaser 4  →  0.2 pipeline texturas
Gate 4 (visual)        →  4.1 resolución 1280×720  →  4.2 parallax  →  4.6 y-sorting  →  4.3 luces  →  4.4 filtros  →  4.5 GPU sprites  →  4.7 partículas
Gate 1 (UX inmediata)  →  1.1 i18n  →  1.2 fullscreen  →  1.3 share  →  1.4 wizard auto  →  1.5 hit-stop
Gate 2 (progresión)    →  2.2 persistencia base  →  2.1 stage select  →  2.3 continues
Gate 3 (pulido final)  →  3.1 mix audio  →  3.4 volumen granular  →  3.2 GO→  →  3.3 efectos pantalla
```

> **Nota:** Gate 0 debe pasar primero (el código tiene que compilar y correr sobre Phaser 4 antes de añadir features). Gate 4 puede ejecutarse en paralelo con Gate 1 si hay recursos, pero siempre después de Gate 0. Cada Gate debe pasar `npm run build` con cero errores de TypeScript antes de pasar al siguiente.
