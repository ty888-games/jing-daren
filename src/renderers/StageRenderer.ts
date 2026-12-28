import { RenderState, ThemeId } from '../types';

export interface StageRenderer {
  readonly theme: ThemeId;
  resize(width: number, height: number, maxDpr?: number): void;
  render(state: RenderState): void;
  captureSnapshot(): string;
  getCanvas?(): HTMLCanvasElement;
  dispose(): void;
}
