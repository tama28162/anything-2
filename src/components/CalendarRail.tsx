import React from 'react';
import {theme} from '../theme';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const CalendarRail: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: theme.safe.top,
      bottom: theme.safe.bottom,
      right: 48,
      width: 70,
      borderLeft: '1px solid rgba(25, 25, 25, 0.18)',
      paddingLeft: 18,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      fontSize: theme.size.label,
      fontWeight: theme.font.weight.body,
      lineHeight: 1,
      color: theme.color.ink,
    }}
  >
    {months.map((month, index) => (
      <span
        key={month}
        style={{
          opacity: index === 0 ? 1 : 0.35,
          fontWeight: index === 0 ? theme.font.weight.strong : theme.font.weight.body,
        }}
      >
        {month}
      </span>
    ))}
  </div>
);
