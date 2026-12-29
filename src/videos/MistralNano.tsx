import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {z} from 'zod';
import {
  Background,
  BrandMark,
  GlassCard,
  KineticText,
  SceneHeader,
  colors,
  fontMono,
  sceneAbsolute,
} from '../components/Visuals';
import {BeatDot, CapabilityIcon, ConfettiBurst, MusicVisualizer, TerminalCursor} from '../components/Enhancements';
import {TRANSITION_FRAMES} from '../beat';

export const mistralNanoSchema = z.object({
  title: z.string().min(1),
});

const clamp = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

const Scene: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={sceneAbsolute}>
    <Background />
    {children}
  </AbsoluteFill>
);

const IntroScene: React.FC<{title: string}> = ({title}) => {
  const frame = useCurrentFrame();
  return (
    <Scene>
      <SceneHeader section="00 / INTRO" />
      <div
        style={{
          position: 'absolute',
          right: 80,
          top: 170,
          fontSize: 460,
          fontWeight: 900,
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: '2px rgba(255,255,255,0.10)',
          opacity: interpolate(frame, [0, 60], [0, 1], clamp),
        }}
      >
        05
      </div>
      <div style={{position: 'absolute', left: 120, top: 280, width: 1600}}>
        <KineticText text={title.toUpperCase()} fontSize={150} accentWords={['NANO']} />
        <div style={{height: 36}} />
        <KineticText
          text="Dirimu, dalam 60 detik."
          fontSize={64}
          delay={18}
          color={colors.dim}
          weight={500}
          letterSpacing={-1}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          bottom: 150,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          opacity: interpolate(frame, [30, 60], [0, 1], clamp),
        }}
      >
        <BrandMark size={36} />
        <div style={{fontSize: 28, letterSpacing: 2, color: colors.dim}}>
          VIBE CODE / ASYNC SOFTWARE-ENGINEERING AGENT
        </div>
      </div>
    </Scene>
  );
};

const IdentityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cardProgress = interpolate(frame, [20, 60], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <Scene>
      <SceneHeader section="01 / IDENTITAS" />
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 220,
          bottom: 140,
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 70,
          alignItems: 'center',
        }}
      >
        <div>
          <KineticText text="Ini aku." fontSize={124} accentWords={['AKU']} />
          <div style={{height: 28}} />
          <KineticText
            text="Vibe Code"
            fontSize={76}
            delay={14}
            accentWords={['CODE']}
            weight={700}
          />
          <div style={{marginTop: 36, fontSize: 44, lineHeight: 1.35, color: colors.dim, maxWidth: 760}}>
            Async software-engineering agent dari Mistral AI.
          </div>
        </div>
        <GlassCard
          style={{
            padding: 36,
            opacity: cardProgress,
            transform: `translateY(${(1 - cardProgress) * 40}px)`,
          }}
        >
          <div style={{display: 'flex', gap: 10, marginBottom: 32}}>
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                style={{width: 14, height: 14, borderRadius: '50%', background: 'rgba(255,255,255,0.22)'}}
              />
            ))}
          </div>
          <div style={{fontFamily: fontMono, fontSize: 34, lineHeight: 1.8}}>
            <div style={{color: colors.dim}}>$ whoami</div>
            <div style={{color: colors.primary}}>vibe-code</div>
            <div style={{color: colors.dim}}>$ model --show</div>
            <div>mistral-5-0-nano</div>
          </div>
        </GlassCard>
      </div>
    </Scene>
  );
};

const capabilities = [
  'Baca & pahami kode',
  'Tulis & perbaiki fitur',
  'Jalankan test & build',
  'Commit, push & PR',
];

const CapabilitiesScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Scene>
      <SceneHeader section="02 / KEMAMPUAN" />
      <div style={{position: 'absolute', left: 120, right: 120, top: 200}}>
        <KineticText text="Dari repo menjadi hasil." fontSize={78} accentWords={['HASIL']} />
        <div style={{marginTop: 56, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>
          {capabilities.map((item, index) => {
            const progress = interpolate(frame, [40 + index * 10, 70 + index * 10], [0, 1], {
              ...clamp,
              easing: Easing.out(Easing.cubic),
            });
            return (
              <GlassCard
                key={item}
                style={{
                  height: 170,
                  padding: '0 34px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  opacity: progress,
                  transform: `translateY(${(1 - progress) * 36}px)`,
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 22,
                    background: `linear-gradient(135deg, ${colors.primary}, ${colors.hot})`,
                    color: '#151005',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <CapabilityIcon index={index} />
                </div>
                <div style={{fontSize: 44, fontWeight: 650}}>{item}</div>
              </GlassCard>
            );
          })}
        </div>
        <div style={{marginTop: 34, fontSize: 30, color: colors.dim, letterSpacing: 2}}>
          FILE · SHELL · TOOLS · GIT
        </div>
      </div>
    </Scene>
  );
};

const workflow = [
  {label: 'INSPECSI', description: 'Guidance & status'},
  {label: 'UBAH', description: 'Fokus & kecil'},
  {label: 'VERIFIKASI', description: 'Test & render'},
  {label: 'KIRIM', description: 'Branch & PR'},
];

const WorkflowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [30, 300], [0, 100], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <Scene>
      <SceneHeader section="03 / ALUR KERJA" />
      <div style={{position: 'absolute', left: 120, right: 120, top: 200}}>
        <KineticText
          text="Inspeksi. Ubah. Verifikasi. Kirim."
          fontSize={76}
          accentWords={['VERIFIKASI']}
        />
        <div
          style={{
            position: 'relative',
            marginTop: 48,
            height: 6,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.12)',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${colors.primary}, ${colors.hot})`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: `${progress}%`,
              top: '50%',
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: colors.primary,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 24px rgba(255,216,0,0.65)',
            }}
          />
        </div>
        <div style={{marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20}}>
          {workflow.map((step, index) => {
            const itemProgress = interpolate(frame, [50 + index * 18, 85 + index * 18], [0, 1], clamp);
            const active = progress >= index * 25;
            return (
              <GlassCard
                key={step.label}
                style={{
                  height: 230,
                  padding: 28,
                  opacity: itemProgress,
                  transform: `translateY(${(1 - itemProgress) * 34}px)`,
                  borderColor: active ? 'rgba(255,216,0,0.55)' : 'rgba(255,255,255,0.14)',
                  boxShadow: active
                    ? '0 20px 70px rgba(255,130,5,0.16)'
                    : '0 24px 80px rgba(0,0,0,0.28)',
                }}
              >
                <div style={{fontFamily: fontMono, fontSize: 26, color: colors.primary}}>
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div
                  style={{
                    marginTop: 34,
                    fontSize: 40,
                    fontWeight: 750,
                    letterSpacing: -1,
                    color: active ? colors.primary : colors.text,
                  }}
                >
                  {step.label}
                </div>
                <div style={{marginTop: 16, fontSize: 30, color: colors.dim}}>{step.description}</div>
              </GlassCard>
            );
          })}
        </div>
        <div style={{marginTop: 44, fontSize: 36, color: colors.dim}}>
          Fokus pada perubahan yang bisa diverifikasi.
        </div>
      </div>
    </Scene>
  );
};

const terminalLines = [
  {text: '$ ls', delay: 20, color: colors.dim},
  {text: 'src/  public/  package.json', delay: 35, color: colors.text},
  {text: '$ npm run typecheck', delay: 55, color: colors.dim},
  {text: 'OK  TypeScript passed', delay: 70, color: colors.primary},
  {text: '$ npm run render', delay: 95, color: colors.dim},
  {text: 'OK  out/mistral-5-nano.mp4', delay: 110, color: colors.primary},
];

const SandboxScene: React.FC = () => (
  <Scene>
    <SceneHeader section="04 / SANDBOX" />
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        top: 220,
        bottom: 140,
        display: 'grid',
        gridTemplateColumns: '0.9fr 1.1fr',
        gap: 70,
        alignItems: 'center',
      }}
    >
      <div>
        <KineticText text="Bukan sekadar chat." fontSize={92} accentWords={['SEKADAR']} />
        <div style={{marginTop: 36, fontSize: 44, lineHeight: 1.4, color: colors.dim}}>
          Aku bekerja dengan file, shell, tools, dan git.
        </div>
      </div>
      <GlassCard style={{padding: 32}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', gap: 10}}>
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                style={{width: 14, height: 14, borderRadius: '50%', background: 'rgba(255,255,255,0.22)'}}
              />
            ))}
          </div>
          <div style={{fontFamily: fontMono, fontSize: 24, color: colors.dim}}>sandbox — zsh</div>
        </div>
        <div style={{marginTop: 24, fontFamily: fontMono, fontSize: 36, lineHeight: 1.65}}>
          {terminalLines.map((line) => (
            <TerminalLine key={line.text} text={line.text} delay={line.delay} color={line.color} />
          ))}
          <TerminalCursor />
        </div>
      </GlassCard>
    </div>
  </Scene>
);

const TerminalLine: React.FC<{text: string; delay: number; color: string}> = ({
  text,
  delay,
  color,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 12], [0, 1], clamp);
  return (
    <div
      style={{
        color,
        opacity,
        transform: `translateX(${(1 - opacity) * 24}px)`,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

const OutroScene: React.FC<{title: string}> = ({title}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 18) * 0.02;
  return (
    <Scene>
      <SceneHeader section="05 / OUTRO" />
      <ConfettiBurst />
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 230,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <BrandMark size={84} />
        <div style={{height: 44}} />
        <KineticText
          text={title.toUpperCase()}
          fontSize={124}
          accentWords={['NANO']}
          justifyContent="center"
        />
        <div style={{height: 24}} />
        <KineticText
          text="× Vibe Code"
          fontSize={72}
          delay={16}
          justifyContent="center"
          color={colors.dim}
          weight={600}
        />
        <div style={{marginTop: 40, fontSize: 52}}>Dari prompt ke pull request.</div>
        <div
          style={{
            marginTop: 56,
            padding: '22px 34px',
            borderRadius: 999,
            border: '1px solid rgba(255,216,0,0.42)',
            background: 'rgba(255,216,0,0.08)',
            fontSize: 28,
            letterSpacing: 4,
            color: colors.primary,
            transform: `scale(${pulse})`,
          }}
        >
          60 DETIK · SATU ALUR
        </div>
        <div style={{marginTop: 34, fontFamily: fontMono, fontSize: 26, color: colors.dim}}>
          Ditenagai oleh mistral-5-0-nano
        </div>
      </div>
    </Scene>
  );
};

export const MistralNano: React.FC<z.infer<typeof mistralNanoSchema>> = ({title}) => {
  const frame = useCurrentFrame();
  const musicVolume = (currentFrame: number) =>
    interpolate(currentFrame, [0, 30, 1740, 1799], [0, 0.52, 0.52, 0], clamp);
  const blackOpacity = interpolate(frame, [0, 15, 1770, 1799], [1, 0, 0, 1], clamp);
  const progress = interpolate(frame, [0, 1799], [0, 100], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: colors.bg}}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={181}>
          <IntroScene title={title} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: TRANSITION_FRAMES})} />
        <TransitionSeries.Sequence durationInFrames={282}>
          <IdentityScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: TRANSITION_FRAMES})} />
        <TransitionSeries.Sequence durationInFrames={353}>
          <CapabilitiesScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: TRANSITION_FRAMES})} />
        <TransitionSeries.Sequence durationInFrames={367}>
          <WorkflowScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: TRANSITION_FRAMES})} />
        <TransitionSeries.Sequence durationInFrames={311}>
          <SandboxScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: TRANSITION_FRAMES})} />
        <TransitionSeries.Sequence durationInFrames={376}>
          <OutroScene title={title} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Audio src={staticFile('music.mp3')} volume={musicVolume} />
      <MusicVisualizer src={staticFile('music.mp3')} />
      <BeatDot />
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 64,
          height: 4,
          background: 'rgba(255,255,255,0.12)',
          borderRadius: 999,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${colors.primary}, ${colors.hot})`,
            borderRadius: 999,
          }}
        />
      </div>
      <AbsoluteFill style={{backgroundColor: '#000', opacity: blackOpacity, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
