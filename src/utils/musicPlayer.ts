// Synthesizes a soft, romantic solo-piano wedding prelude using the browser Web Audio API
// so background music works reliably offline and locally in VS Code without external MP3 dependencies.

class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private masterGain: GainNode | null = null;

  // Gentle romantic progression in C / Fmaj7 / Am7 / G (frequencies in Hz)
  private readonly sequence: Array<number[]> = [
    [261.63, 329.63, 392.0, 523.25], // C major
    [329.63, 392.0, 493.88],         // Em accent
    [174.61, 261.63, 349.23, 440.0], // Fmaj7
    [261.63, 329.63, 440.0],         // Am7 color
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [196.0, 246.94, 293.66, 392.0],  // G major
    [261.63, 293.66, 392.0, 493.88], // G/C shimmer
    [261.63, 329.63, 392.0, 523.25], // C resolve
  ];

  private playNote(freq: number, delaySec: number, durationSec: number, volume = 0.08) {
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);
  }

  private scheduleBar = () => {
    if (!this.isPlaying || !this.ctx) return;

    const chord = this.sequence[this.stepIndex % this.sequence.length];
    chord.forEach((freq, idx) => {
      this.playNote(freq, idx * 0.24, 2.2, idx === 0 ? 0.09 : 0.055);
    });

    this.stepIndex += 1;
    this.timerId = window.setTimeout(this.scheduleBar, 2100);
  };

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.65, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.isPlaying = true;
    this.scheduleBar();
    return true;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const musicEngine = new WeddingMusicEngine();
