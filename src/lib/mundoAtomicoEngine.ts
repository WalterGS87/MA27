import { runMundoAtomicoEngine } from './mundoAtomicoCore.js';

export interface MundoAtomicoData {
  catalog: unknown;
  story: unknown;
  muestra: unknown;
}

export function initMundoAtomico(data: MundoAtomicoData): void {
  runMundoAtomicoEngine(data);
}
