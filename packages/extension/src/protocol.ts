/*
 * Kakuro Revisited. GPL-3.0-or-later; see LICENSE.
 * Message contract between the side panel and its local puzzle worker.
 */

export interface PuzzleMeta {
  /** Canonical 81-token puzzle string with the clue sums. */
  puzzle: string;
  /** The unique solution, 81 digits with 0 for block cells. */
  solution: number[];
  level: number;
  score: number;
  layout: string;
  daily?: string;
  bankIndex: number;
}

export interface NewPuzzleRequest {
  type: 'new-puzzle';
  requestId: number;
  level: number;
  seen: number[];
}

export type WorkerRequest = NewPuzzleRequest;

export interface PuzzleResponse {
  type: 'puzzle';
  requestId: number;
  puzzle: PuzzleMeta;
  /** True when every bank puzzle of the level was already played and the round restarted. */
  seenReset: boolean;
}

export interface WorkerError {
  type: 'error';
  requestId: number;
  message: string;
}

export type WorkerResponse = PuzzleResponse | WorkerError;
