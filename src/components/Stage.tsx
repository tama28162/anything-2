import React from 'react';
import {AbsoluteFill} from 'remotion';
import {theme} from '../theme';

type Props = {
  dark?: boolean;
  children: React.ReactNode;
};

export const Stage: React.FC<Props> = ({dark = false, children}) => (
  <AbsoluteFill
    style={{
      backgroundColor: dark ? theme.color.ink : theme.color.bg,
      color: dark ? theme.color.paper : theme.color.ink,
      fontFamily: theme.font.family,
      paddingTop: theme.safe.top,
      paddingRight: theme.safe.right,
      paddingBottom: theme.safe.bottom,
      paddingLeft: theme.safe.side,
      boxSizing: 'border-box',
    }}
  >
    {children}
  </AbsoluteFill>
);
