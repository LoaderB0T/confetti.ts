import { Canvas } from './canvas.js';
import { Particle } from '../particles/base.js';

export class Draw {
  private static _running: boolean = false;
  private static _activeParticles: Particle[] = [];

  public static addParticle(particle: Particle) {
    this._activeParticles.push(particle);
    if (!this._running) {
      this._running = true;
      window.requestAnimationFrame(() => this.draw());
    }
  }

  private static draw() {
    this._activeParticles = this._activeParticles.filter(particle => !particle.tooOld);
    if (!this._activeParticles.length) {
      // Nothing left to draw: stop until the next particle is added
      this._running = false;
      Canvas.remove();
      return;
    }
    Canvas.init();
    if (!Canvas.ctx) {
      this._running = false;
      throw new Error('Canvas is not initialized');
    }
    Canvas.clear();
    this._activeParticles.forEach(particle => particle.draw());

    window.requestAnimationFrame(() => this.draw());
  }
}
