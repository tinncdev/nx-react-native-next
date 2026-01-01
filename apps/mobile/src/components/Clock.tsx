import { useClock } from '@nx-react-native-next/core';
import React from 'react';
import { Text } from 'react-native';

export const Clock: React.FC = () => {
  const time = useClock();

  return <Text>{time}</Text>;
};
