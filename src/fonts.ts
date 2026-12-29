import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const interWeights = ['400', '500', '600', '700', '800', '900'];

interWeights.forEach((weight) => {
  void loadFont({
    family: 'Inter',
    url: staticFile(`fonts/inter-latin-${weight}-normal.woff2`),
    weight,
  });
});

['400', '700'].forEach((weight) => {
  void loadFont({
    family: 'JetBrains Mono',
    url: staticFile(`fonts/jetbrains-mono-latin-${weight}-normal.woff2`),
    weight,
  });
});
