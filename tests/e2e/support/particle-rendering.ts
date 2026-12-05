import type { Page } from '@playwright/test';

interface ParticleRenderProbe {
  displayFrames: number;
  computePasses: number;
  opacity: number | null;
  pointSize: number | null;
}

type ProbeWindow = typeof window & { particleRenderProbe: ParticleRenderProbe };

/** Observes real draw calls without exposing renderer internals in production. */
export async function installParticleRenderProbe(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const probe: ParticleRenderProbe = { displayFrames: 0, computePasses: 0, opacity: null, pointSize: null };
    (window as ProbeWindow).particleRenderProbe = probe;

    function recordDraw(gl: WebGL2RenderingContext): void {
      if (!(gl.canvas instanceof HTMLCanvasElement) || !gl.canvas.closest('.particle-background')) return;
      if (gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING) !== null) {
        probe.computePasses += 1;
        return;
      }
      probe.displayFrames += 1;
      const program = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram | null;
      if (!program) return;
      const opacity = gl.getUniformLocation(program, 'uOpacity');
      const pointSize = gl.getUniformLocation(program, 'uPointSize');
      if (opacity) probe.opacity = gl.getUniform(program, opacity) as number;
      if (pointSize) probe.pointSize = gl.getUniform(program, pointSize) as number;
    }

    const prototype = WebGL2RenderingContext.prototype;
    const drawArrays = prototype.drawArrays;
    const drawElements = prototype.drawElements;
    prototype.drawArrays = function (mode, first, count) {
      recordDraw(this);
      drawArrays.call(this, mode, first, count);
    };
    prototype.drawElements = function (mode, count, type, offset) {
      recordDraw(this);
      drawElements.call(this, mode, count, type, offset);
    };
  });
}

export function readParticleRenderProbe(page: Page): Promise<ParticleRenderProbe> {
  return page.evaluate(() => (window as ProbeWindow).particleRenderProbe);
}
