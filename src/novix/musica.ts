/* Una base lo-fi hecha con Web Audio: no descarga ningún archivo. */
const BPM = 84;
const PASO = 60 / BPM / 4; // semicorchea
// Cuatro compases: La menor 9, Fa mayor 7, Do mayor 7 y Mi menor 7.
const ACORDES = [
  [220, 261.63, 329.63, 493.88],
  [174.61, 220, 261.63, 329.63],
  [196, 261.63, 329.63, 493.88],
  [164.81, 196, 246.94, 293.66],
];
const BAJOS = [55, 43.65, 65.41, 41.2];
const MELODIA = [659.25, 0, 0, 587.33, 0, 523.25, 0, 0, 440, 0, 0, 523.25, 0, 0, 587.33, 0];

export interface Musica {
  readonly sonando: boolean;
  sonar(): void;
  parar(): void;
  /** Rellena «salida» con el espectro (0 a 1) y devuelve el volumen y si acaba de sonar el bombo. */
  medir(salida: Float32Array): { nivel: number; golpe: boolean };
  readonly bpm: number;
}

export function crearMusica(): Musica {
  let ctx: AudioContext | null = null;
  let maestro: GainNode;
  let analizador: AnalyserNode;
  let ruido: AudioBuffer;
  let datos: Uint8Array<ArrayBuffer>;
  let reloj = 0;
  let paso = 0;
  let siguiente = 0;
  let golpes: number[] = [];
  let sonando = false;

  function preparar() {
    ctx = new AudioContext();
    const filtro = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 5200 });
    const compresor = new DynamicsCompressorNode(ctx, { threshold: -18, ratio: 4 });
    maestro = new GainNode(ctx, { gain: 0 });
    analizador = new AnalyserNode(ctx, { fftSize: 256, smoothingTimeConstant: 0.72 });
    datos = new Uint8Array(analizador.frequencyBinCount);
    maestro.connect(filtro).connect(compresor).connect(analizador).connect(ctx.destination);
    ruido = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
    const r = ruido.getChannelData(0);
    for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1;
  }

  function nota(tipo: OscillatorType, hz: number, t: number, dura: number, vol: number, ataque = 0.01, hasta = hz) {
    const o = new OscillatorNode(ctx!, { type: tipo, frequency: hz });
    const g = new GainNode(ctx!, { gain: 0 });
    if (hasta !== hz) o.frequency.exponentialRampToValueAtTime(hasta, t + dura * 0.5);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    o.connect(g).connect(maestro);
    o.start(t);
    o.stop(t + dura + 0.05);
  }
  function soplo(t: number, dura: number, vol: number, tipo: BiquadFilterType, hz: number) {
    const f = new AudioBufferSourceNode(ctx!, { buffer: ruido });
    const b = new BiquadFilterNode(ctx!, { type: tipo, frequency: hz });
    const g = new GainNode(ctx!, { gain: vol });
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    f.connect(b).connect(g).connect(maestro);
    f.start(t, Math.random() * 0.2, dura + 0.05);
  }

  function programar() {
    while (siguiente < ctx!.currentTime + 0.25) {
      const compas = Math.floor(paso / 16) % 4;
      const p = paso % 16;
      // Un poco de swing en las semicorcheas impares.
      const t = siguiente + (p % 2 ? PASO * 0.16 : 0);
      if (p === 0) {
        ACORDES[compas].forEach((hz, i) => nota("triangle", hz, t + i * 0.018, PASO * 15, 0.07, 0.09));
        nota("sine", BAJOS[compas], t, PASO * 7, 0.34, 0.02);
      }
      if (p === 10) nota("sine", BAJOS[compas], t, PASO * 5, 0.26, 0.02);
      if (p === 0 || p === 7 || p === 10) {
        nota("sine", 130, t, 0.3, 0.75, 0.004, 42);
        golpes.push(t);
      }
      if (p === 4 || p === 12) soplo(t, 0.17, 0.26, "bandpass", 1700);
      if (p % 2 === 0) soplo(t, 0.045, p % 4 ? 0.09 : 0.05, "highpass", 7200);
      if (MELODIA[p] && compas % 2 === 1) nota("triangle", MELODIA[p], t, 0.5, 0.1, 0.01);
      siguiente += PASO;
      paso++;
    }
  }

  return {
    bpm: BPM,
    get sonando() {
      return sonando;
    },
    sonar() {
      if (sonando) return;
      if (!ctx) preparar();
      void ctx!.resume();
      sonando = true;
      paso = 0;
      golpes = [];
      siguiente = ctx!.currentTime + 0.08;
      maestro.gain.cancelScheduledValues(0);
      maestro.gain.setTargetAtTime(0.42, ctx!.currentTime, 0.25);
      programar();
      reloj = window.setInterval(programar, 90);
    },
    parar() {
      if (!sonando) return;
      sonando = false;
      clearInterval(reloj);
      maestro.gain.cancelScheduledValues(0);
      maestro.gain.setTargetAtTime(0, ctx!.currentTime, 0.12);
      setTimeout(() => !sonando && ctx!.suspend(), 700);
    },
    medir(salida) {
      if (!ctx || !sonando) {
        salida.fill(0);
        return { nivel: 0, golpe: false };
      }
      analizador.getByteFrequencyData(datos);
      let suma = 0;
      for (let i = 0; i < salida.length; i++) {
        // Más detalle en los graves, que es donde pasa casi todo.
        const v = datos[Math.floor(Math.pow(i / salida.length, 1.6) * datos.length * 0.6)] / 255;
        salida[i] = v;
        suma += v;
      }
      let golpe = false;
      while (golpes.length && golpes[0] <= ctx.currentTime) {
        golpes.shift();
        golpe = true;
      }
      return { nivel: suma / salida.length, golpe };
    },
  };
}
