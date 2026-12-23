import { confettiSettings } from './settings.js';

export class Canvas {
  private static _canvas?: HTMLCanvasElement;
  private static _ctx?: CanvasRenderingContext2D;
  public static init() {
    if (!this._canvas) {
      this._canvas = document.createElement('canvas');
      this._canvas.classList.add('confetti-canvas');
      this._canvas.style.position = 'fixed';
      this._canvas.style.top = '0';
      this._canvas.style.left = '0';
      this._canvas.style.pointerEvents = 'none';
      this._canvas.style.zIndex = `${confettiSettings.zIndex ?? 100}`;
      document.body.appendChild(this._canvas);

      this._ctx = this._canvas.getContext('2d') ?? undefined;
    }
    this.resize();
  }

  /** Fits the canvas to the window in device pixels; particles keep drawing in CSS pixels. */
  private static resize() {
    const canvas = this._canvas!;
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    }
    this._ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  public static clear() {
    this._ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  /** Removes the canvas from the page; the next `init` adds a new one. */
  public static remove() {
    this._canvas?.remove();
    this._canvas = undefined;
    this._ctx = undefined;
  }

  public static get ctx(): CanvasRenderingContext2D {
    return this._ctx!;
  }
}
