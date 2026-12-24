import { RenderState, ThemeId } from '../types';

export interface StageRenderer {
  readonly theme: ThemeId;
  resize(width: number, height: number): void;
  render(state: RenderState): void;
  captureSnapshot(): string;
  dispose(): void;
}
