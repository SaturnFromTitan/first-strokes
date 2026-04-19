'use client';

import { useCallback, useEffect, useState } from 'react';

import {
  isSoundEnabled,
  playSecondaryPress,
  setSoundEnabled,
} from '~/lib/sound';

export function useSound() {
  const [enabled, setEnabledState] = useState(true);

  useEffect(() => {
    setEnabledState(isSoundEnabled());
  }, []);

  const toggle = useCallback(() => {
    const next = !isSoundEnabled();
    setSoundEnabled(next);
    setEnabledState(next);
    if (next) playSecondaryPress();
  }, []);

  return { enabled, toggle };
}
