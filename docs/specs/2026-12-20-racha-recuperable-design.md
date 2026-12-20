# Racha recuperable — Diseño

**Fecha:** 2026-12-20

## Objetivo

Premiar la constancia: quien tiene una racha larga y se pierde un día puede recuperarla si sigue jugando. La idea es de Ju: que perder la racha no te haga abandonar el juego, sin que sea una varita mágica.

**Regla:** con una racha de 30 días o más, si te perdés **un** día y después jugás **7 días seguidos**, la racha se retoma como si no se hubiera cortado.

**Criterios de éxito:**

- 30 días, 1 hueco y 7 días dan una racha de 37.
- Dos días seguidos sin jugar cortan la racha como siempre.
- No se puede encadenar un perdón tras otro: después de un hueco hay que volver a juntar 30 días reales.
- Mientras la recuperación está en curso, el detalle del juego y el perfil lo muestran.
- No hace falta tabla nueva ni migración: la racha se sigue calculando a partir de los días jugados.

## Decisiones tomadas

- **Alcance:** por juego, igual que hoy.
- **Un solo día:** el hueco perdonable es de exactamente un día de racha. Los días en pausa del juego (`streakPauses`) se saltean: ni cuentan como jugados ni como perdidos, igual que hoy.
- **El día perdido no suma:** 30 + 7 = 37, no 38.
- **Sin perdones encadenados:** para que un hueco se perdone, los días inmediatamente anteriores tienen que ser **30 días reales seguidos desde el último hueco**, perdonado o no. Ejemplo: 30, hueco, 7 → racha 37. Si se pierde otro día, necesita haber jugado 30 días seguidos desde el primer hueco, o sea llegar a 60. Si pierde un día con la racha en 50, se corta.
- **Recuperación fallida:** si durante los 7 días se pierde otro día, la recuperación se pierde y la racha arranca de cero. Los 30 días de antes quedan como una tanda normal para el récord.
- **Qué se cuenta durante la recuperación:** la racha vale lo que lleva jugado desde el hueco (1, 2, …, 6). El día 7 salta al total (base + 7). El "recuperando" se muestra aparte, no se suma.
- **Récords históricos:** se recalculan con la regla nueva, también para el pasado. Si en algún momento se dio el patrón, la "racha histórica" puede crecer. El rango `from`–`to` incluye el día perdonado.
- **Fuera de alcance:** un aviso en el grupo cuando alguien recupera una racha. Se puede sumar después.

## Cálculo

Constantes en `src/stats.ts`: `MIN_STREAK_TO_RECOVER = 30` y `RECOVERY_DAYS = 7`.

Una función nueva recorre en orden los días de racha de una persona en un juego (salteando pausas) hasta un día dado y devuelve:

```ts
interface StreakState {
  current: number;                                   // la racha que vale hoy
  recovering: { base: number; remaining: number } | null;
  longest: { days: number; from: string; to: string };
}
```

Estado del recorrido: `run` (racha vigente), `real` (días seguidos jugados desde el último hueco) y `recovery` (`{ base, done }` o `null`).

Por cada día de racha, del primero jugado en adelante:

- **Jugó:**
  - Con recuperación en curso: `done += 1`, `real += 1`. Si `done === RECOVERY_DAYS`, `run = base + done` y `recovery = null`. Si no, `run = done`.
  - Sin recuperación: `run += 1`, `real += 1`.
- **No jugó:**
  - Si es el primer día perdido, no hay recuperación en curso y `real >= MIN_STREAK_TO_RECOVER`: `recovery = { base: run, done: 0 }`, `run = 0`, `real = 0`.
  - En cualquier otro caso (segundo día seguido, hueco durante la recuperación o `real < 30`): `run = 0`, `real = 0`, `recovery = null`.

`longest` es el máximo de `run` durante todo el recorrido (la primera tanda si hay empate, como hoy), con su primer y último día jugado.

### Racha "viva" en un día

Hoy la racha sigue viva si la persona jugó hoy o ayer (`pendingToday`). Con la regla nueva también sigue viva si ayer **es** el día perdido y se puede perdonar: la recuperación arranca con 0 días y `pendingToday = true`. Si hoy tampoco juega, al día siguiente ya son dos días seguidos y se corta.

## Dónde se ve

- **Resumen diario** (`longestCurrentStreak`): usa `current`. No muestra la recuperación, para no cargar el resumen; la racha recuperada aparece el día 7.
- **`/detalle`, "Rachas actuales"** (`currentStreaks`): se suman las personas que están recuperando, aunque lleven menos de 2 días:
  `Ju — 3 días (recuperando 30, faltan 4)`
  `Ju — 0 días (recuperando 30, faltan 7, le falta jugar hoy)`
- **`/detalle`, "Racha histórica"** (`longestStreakEver`): usa `longest`.
- **Perfil** (`src/profile.ts`): `racha 3, recuperando 30 en 4 días (récord 37)`.

`longestRun` y `streakEndingAt` se reemplazan por la función nueva en todos sus usos (`stats.ts`, `profile.ts`).

## Tests

En `test/stats.test.ts` (y los de `detail`/`profile` para el texto):

1. 30 días, hueco, 7 días → `current = 37`, `recovering = null`.
2. 30 días, hueco, 3 días → `current = 3`, `recovering = { base: 30, remaining: 4 }`.
3. 29 días, hueco, 7 días → `current = 7` (no alcanza el mínimo).
4. 30 días, dos días sin jugar, 7 días → `current = 7`.
5. 30 días, hueco, 3 días, hueco, 7 días → `current = 7`; el récord sigue en 30.
6. 30, hueco, 7 (37), hueco → se corta (`real = 7 < 30`).
7. 30, hueco, 7, 23 más (60), hueco, 7 → `current = 67`.
8. Hueco ayer con 30 antes y hoy sin jugar → viva, recuperando con 0 días y `pendingToday`.
9. Un día en pausa entre dos días jugados no cuenta como hueco ni consume el perdón.
10. Récord histórico: 30, hueco, 7 → `longest = 37` con `from` en el primer día y `to` en el último.
