/*
 * Kakuro Revisited. GPL-3.0-or-later; see LICENSE.
 * Local puzzle worker. Runs the offline generator away from the side panel so the board stays
 * responsive while a new puzzle is built. No network access of any kind.
 */
import { KakuroGenerator, bankPuzzle, bankSize, hashSeed } from '@kakuro/core';
import type { PuzzleMeta, WorkerRequest, WorkerResponse } from './protocol';

function clampLevel(level: number): number {
  if (!Number.isFinite(level)) return 2;
  return Math.min(5, Math.max(1, Math.round(level)));
}

export function answer(request: WorkerRequest): WorkerResponse {
  try {
    const level = clampLevel(request.level);
    const count = bankSize(level);
    const seen = new Set(
      request.seen.filter((index) => Number.isInteger(index) && index >= 0 && index < count),
    );

    let index = -1;
    for (let offset = 0; offset < count; offset++) {
      const candidate = (seen.size + offset) % count;
      if (!seen.has(candidate)) {
        index = candidate;
        break;
      }
    }

    const generated =
      index >= 0
        ? bankPuzzle(level, index)
        : new KakuroGenerator().generate(
            level,
            hashSeed(`kakuro-ext:v1:L${level}:${Date.now()}:${request.requestId}`),
          );
    const bankIndex = index >= 0 ? index : count + request.requestId;

    const puzzle: PuzzleMeta = {
      puzzle: generated.puzzle,
      solution: generated.solution,
      level,
      score: generated.score,
      layout: generated.layout,
      bankIndex,
      ...(generated.daily ? { daily: generated.daily } : {}),
    };

    return { type: 'puzzle', requestId: request.requestId, puzzle, seenReset: false };
  } catch (error) {
    return {
      type: 'error',
      requestId: request.requestId,
      message: error instanceof Error ? error.message : 'The puzzle generator failed.',
    };
  }
}

self.addEventListener('message', (event: MessageEvent<WorkerRequest>) => {
  const request = event.data;
  if (!request || request.type !== 'new-puzzle') return;
  const response = answer(request);
  self.postMessage(response);
});
