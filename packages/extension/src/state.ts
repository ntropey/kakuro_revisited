/*
 * Kakuro Revisited. GPL-3.0-or-later; see LICENSE.
 * Pure game state for the side panel: values, pencil marks, selection, timer.
 *
 * Nothing here touches the DOM or Chrome, so the rules stay testable and the side panel can
 * rebuild its view from this state at any time.
 */
import { CELL_COUNT, GRID_SIZE, digitBit, maskToDigits, type KakuroBoard } from '@kakuro/core';
import type { PuzzleMeta } from './protocol';

export interface GameState {
  meta: PuzzleMeta;
  /** The digits the player entered, 81 entries, 0 for empty. */
  values: number[];
  /** Pencil marks, one bitmask per cell (bit d = digit d). */
  notes: number[];
  selected: number;
  notesMode: boolean;
  /** Milliseconds spent on this puzzle with the panel visible. */
  elapsedMs: number;
  /** True after the player asked for a mistake check. */
  checked: boolean;
}

export const LEVEL_NAMES = ['', 'Trivial', 'Easy', 'Medium', 'Hard', 'Extreme'] as const;

export function levelName(level: number): string {
  return LEVEL_NAMES[clampLevel(level)] ?? 'Easy';
}

export function clampLevel(level: number): number {
  if (!Number.isFinite(level)) return 2;
  return Math.min(5, Math.max(1, Math.round(level)));
}

export function createGame(meta: PuzzleMeta): GameState {
  return {
    meta,
    values: new Array<number>(CELL_COUNT).fill(0),
    notes: new Array<number>(CELL_COUNT).fill(0),
    selected: -1,
    notesMode: false,
    elapsedMs: 0,
    checked: false,
  };
}

/** How many white cells the puzzle has. */
export function whiteCount(board: KakuroBoard): number {
  let total = 0;
  for (let i = 0; i < CELL_COUNT; i++) if (board.isWhite(i)) total++;
  return total;
}

/** How many white cells hold a digit. */
export function filledCount(game: GameState): number {
  let total = 0;
  for (let i = 0; i < CELL_COUNT; i++) {
    if (game.values[i] > 0 && game.meta.solution[i] > 0) total++;
  }
  return total;
}

/** The cells whose digit differs from the solution. */
export function wrongCells(game: GameState): number[] {
  const out: number[] = [];
  for (let i = 0; i < CELL_COUNT; i++) {
    const value = game.values[i];
    const solution = game.meta.solution[i];
    if (value > 0 && solution > 0 && value !== solution) out.push(i);
  }
  return out;
}

/** True when every white cell holds its solution digit. */
export function isSolved(game: GameState): boolean {
  let whites = 0;
  for (let i = 0; i < CELL_COUNT; i++) {
    const solution = game.meta.solution[i];
    if (solution <= 0) continue;
    whites++;
    if (game.values[i] !== solution) return false;
  }
  return whites > 0;
}

export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Write a digit into the selected cell. The same digit clears the cell, so the pad doubles as an
 * eraser. Pencil marks of the cell are dropped, and the digit disappears from the notes of every
 * cell in the same Across or Down run.
 */
export function placeDigit(game: GameState, board: KakuroBoard, digit: number): boolean {
  const cell = game.selected;
  if (cell < 0 || cell >= CELL_COUNT || !board.isWhite(cell)) return false;
  if (digit < 1 || digit > 9) return false;
  if (game.values[cell] === digit) {
    game.values[cell] = 0;
    return true;
  }
  game.values[cell] = digit;
  game.notes[cell] = 0;
  const bit = digitBit(digit);
  for (const peer of board.peersOf[cell]) game.notes[peer] &= ~bit;
  return true;
}

/** Toggle a pencil mark in the selected cell. */
export function toggleNote(game: GameState, board: KakuroBoard, digit: number): boolean {
  const cell = game.selected;
  if (cell < 0 || cell >= CELL_COUNT || !board.isWhite(cell)) return false;
  if (game.values[cell] !== 0) return false;
  if (digit < 1 || digit > 9) return false;
  game.notes[cell] ^= digitBit(digit);
  return true;
}

/** Clear the digit of the selected cell, or its pencil marks when it has no digit. */
export function eraseCell(game: GameState, board: KakuroBoard): boolean {
  const cell = game.selected;
  if (cell < 0 || cell >= CELL_COUNT || !board.isWhite(cell)) return false;
  if (game.values[cell] === 0 && game.notes[cell] === 0) return false;
  game.values[cell] = 0;
  game.notes[cell] = 0;
  return true;
}

/** Pencil marks of a cell as digits. */
export function noteDigits(game: GameState, cell: number): number[] {
  return maskToDigits(game.notes[cell]);
}

/**
 * The white cell an arrow key moves to, or -1 when there is none. Block cells are skipped, and a
 * horizontal move stops at the row boundary instead of wrapping into an adjacent row.
 */
export function moveSelection(
  board: KakuroBoard,
  selected: number,
  key: 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown',
): number {
  if (selected < 0) {
    for (let i = 0; i < CELL_COUNT; i++) {
      if (board.isWhite(i)) return i;
    }
    return -1;
  }

  const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
  const step =
    key === 'ArrowLeft'
      ? -1
      : key === 'ArrowRight'
        ? 1
        : key === 'ArrowUp'
          ? -GRID_SIZE
          : GRID_SIZE;
  const row = Math.floor(selected / GRID_SIZE);

  let i = selected + step;
  while (
    i >= 0 &&
    i < CELL_COUNT &&
    (!horizontal || Math.floor(i / GRID_SIZE) === row) &&
    !board.isWhite(i)
  ) {
    i += step;
  }

  if (i < 0 || i >= CELL_COUNT) return -1;
  if (horizontal && Math.floor(i / GRID_SIZE) !== row) return -1;
  return i;
}
