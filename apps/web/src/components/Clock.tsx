'use client';

import { useClock } from '@nx-react-native-next/core';
import React from 'react';

export const Clock: React.FC = () => {
  const time = useClock();

  return <p>{time}</p>;
};
