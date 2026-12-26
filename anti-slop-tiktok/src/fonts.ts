import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

loadFont({
  family: 'Open Sans',
  url: staticFile('fonts/OpenSans-Regular.ttf'),
  weight: '400',
  style: 'normal',
});

loadFont({
  family: 'Open Sans',
  url: staticFile('fonts/OpenSans-Italic.ttf'),
  weight: '400',
  style: 'italic',
});

loadFont({
  family: 'Open Sans',
  url: staticFile('fonts/OpenSans-Bold.ttf'),
  weight: '700',
  style: 'normal',
});

loadFont({
  family: 'Open Sans',
  url: staticFile('fonts/OpenSans-Bold.ttf'),
  weight: '800',
  style: 'normal',
});

loadFont({
  family: 'Open Sans',
  url: staticFile('fonts/OpenSans-Bold.ttf'),
  weight: '900',
  style: 'normal',
});
