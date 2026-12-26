// Generates deterministic SFX WAV files into public/sfx/.
// Run: node scripts/generate-sfx.js
const fs = require('fs');
const path = require('path');

const SR = 44100;
const OUT = path.join(__dirname, '..', 'public', 'sfx');

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function writeWav(file, samples) {
  const dataSize = samples.length * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
}

function make(duration, fn) {
  const n = Math.floor(duration * SR);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = fn(i / SR, i);
  return out;
}

function lowpass(samples, alpha) {
  let y = 0;
  for (let i = 0; i < samples.length; i++) {
    y += alpha * (samples[i] - y);
    samples[i] = y;
  }
  return samples;
}

fs.mkdirSync(OUT, { recursive: true });

// pop: pitch-drop blip for word/card entrances
writeWav(
  path.join(OUT, 'pop.wav'),
  make(0.14, (t) => {
    const f = 900 * Math.exp(-t * 22) + 160;
    const phase = 2 * Math.PI * f * t;
    return Math.sin(phase) * Math.exp(-t * 32) * 0.8;
  })
);

// tick: very short UI tick for list items
{
  const rnd = mulberry32(42);
  writeWav(
    path.join(OUT, 'tick.wav'),
    make(0.05, (t) => {
      const tone = Math.sin(2 * Math.PI * 1800 * t) * Math.exp(-t * 90) * 0.5;
      const noise = t < 0.004 ? (rnd() * 2 - 1) * 0.4 : 0;
      return tone + noise;
    })
  );
}

// whoosh: filtered noise swell for scene entrances
{
  const rnd = mulberry32(7);
  const noise = make(0.6, () => rnd() * 2 - 1);
  lowpass(noise, 0.12);
  writeWav(
    path.join(OUT, 'whoosh.wav'),
    noise.map((v, i) => {
      const t = i / SR;
      const env = Math.sin((Math.PI * t) / 0.6) ** 2;
      return v * env * 1.6;
    })
  );
}

// boom: low impact for the logo reveal
{
  const rnd = mulberry32(99);
  writeWav(
    path.join(OUT, 'boom.wav'),
    make(0.5, (t) => {
      const f = 70 * Math.exp(-t * 3) + 42;
      const tone = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 7) * 0.9;
      const thump = t < 0.02 ? (rnd() * 2 - 1) * 0.3 : 0;
      return tone + thump;
    })
  );
}

// chime: A-major arpeggio for the final CTA
writeWav(
  path.join(OUT, 'chime.wav'),
  make(0.9, (t) => {
    const notes = [
      { f: 880, start: 0 },
      { f: 1108.73, start: 0.07 },
      { f: 1318.51, start: 0.14 },
    ];
    let v = 0;
    for (const n of notes) {
      if (t >= n.start) {
        const lt = t - n.start;
        v += Math.sin(2 * Math.PI * n.f * lt) * Math.exp(-lt * 5) * 0.28;
      }
    }
    return v;
  })
);

console.log('SFX written to', OUT);
