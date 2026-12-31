import array
import math
import random
import sys
import wave
from pathlib import Path

SAMPLE_RATE = 44100
DURATION = 15.0
BPM = 120
BEAT = 60.0 / BPM
FRAME_COUNT = int(SAMPLE_RATE * DURATION)

random.seed(20260101)

chords = [
    [261.63, 329.63, 392.00],
    [220.00, 261.63, 329.63],
    [174.61, 220.00, 261.63],
    [196.00, 246.94, 392.00],
]
roots = [65.41, 55.00, 87.31, 98.00]
progression = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 0, 0]
samples = []

for index in range(FRAME_COUNT):
    t = index / SAMPLE_RATE
    chord_index = min(int(t), len(progression) - 1)
    chord = chords[progression[chord_index]]
    local_chord = t % 1.0
    pad_envelope = max(0.0, min(local_chord / 0.08, 1.0)) * max(0.0, min((1.0 - local_chord) / 0.12, 1.0))
    pad = sum(math.sin(2.0 * math.pi * frequency * t) for frequency in chord) / 3.0
    pad *= pad_envelope * 0.12

    beat_index = int(t / BEAT)
    local_beat = t % BEAT
    root = roots[progression[chord_index]]
    bass = math.sin(2.0 * math.pi * root * t) * math.exp(-local_beat * 3.5) * 0.10

    kick = 0.0
    if local_beat < 0.28:
        kick_phase = 2.0 * math.pi * (48.0 * local_beat + 85.0 * 0.025 * (1.0 - math.exp(-local_beat / 0.025)))
        kick = math.sin(kick_phase) * math.exp(-local_beat * 16.0) * 0.32

    clap = 0.0
    if beat_index % 2 == 1 and local_beat < 0.16:
        noise = random.random() * 2.0 - 1.0
        clap = noise * math.exp(-local_beat * 28.0) * 0.10
        clap += math.sin(2.0 * math.pi * 180.0 * local_beat) * math.exp(-local_beat * 30.0) * 0.04

    hat = 0.0
    local_hat = t % 0.25
    if local_hat < 0.08:
        noise = random.random() * 2.0 - 1.0
        hat = noise * math.exp(-local_hat * 90.0) * 0.035

    factor = 1.0
    if 11.6667 <= t < 12.0:
        factor = 0.12 + 0.88 * max(0.0, (t - 11.8) / 0.2)
    if t < 0.25:
        factor *= t / 0.25
    if t > 14.5:
        factor *= (DURATION - t) / 0.5

    value = math.tanh((pad + bass + kick + clap + hat) * factor * 4.5) * 0.85
    samples.append(value)

peak = max(abs(value) for value in samples)
if peak > 0:
    scale = 0.79 / peak
    samples = [value * scale for value in samples]

pcm = array.array('h', (int(max(-1.0, min(1.0, value)) * 32767) for value in samples))
if sys.byteorder == 'big':
    pcm.byteswap()

output = Path(__file__).resolve().parents[1] / 'public' / 'audio' / 'new-year-new-me.wav'
output.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(output), 'wb') as wav:
    wav.setnchannels(1)
    wav.setsampwidth(2)
    wav.setframerate(SAMPLE_RATE)
    wav.writeframes(pcm.tobytes())

print(output)
