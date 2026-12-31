import React from 'react';
import {theme} from '../theme';

type Props = {
  lines: string[];
  accent: string;
  color: string;
  accentColor: string;
  fontSize: number;
};

const normalize = (word: string) => word.toLowerCase().replace(/[^a-z0-9]/g, '');

export const HighlightedLines: React.FC<Props> = ({
  lines,
  accent,
  color,
  accentColor,
  fontSize,
}) => (
  <div
    style={{
      fontFamily: theme.font.family,
      fontWeight: theme.font.weight.strong,
      fontSize,
      lineHeight: 1.02,
      letterSpacing: 0,
      color,
      textRendering: 'geometricPrecision',
    }}
  >
    {lines.map((line, lineIndex) => {
      const words = line.split(' ');
      return (
        <div key={lineIndex} style={{whiteSpace: 'nowrap'}}>
          {words.map((word, wordIndex) => (
            <React.Fragment key={wordIndex}>
              <span
                style={{
                  color: normalize(word) === normalize(accent) ? accentColor : color,
                }}
              >
                {word}
              </span>
              {wordIndex < words.length - 1 ? ' ' : null}
            </React.Fragment>
          ))}
        </div>
      );
    })}
  </div>
);
