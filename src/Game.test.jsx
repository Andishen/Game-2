import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Game from './Game';

// Mock the Events component
const mockChain = {
  name: 'Tech Innovation Boom',
  events: [
    {
      id: 'growth-1',
      description: 'Major tech companies announce breakthrough AI developments.',
      sectors: [{ name: 'Tech', percentage: 1.1, change: 10 }],
    },
  ],
};
vi.mock('./Events', () => ({
  default: () => ({
    growthEventChains: [mockChain],
    minorDropChains: [],
    majorCrashChains: [],
    chronologicalEventChains: [mockChain],
    getNegativeEventChainForSector: () => {},
  }),
}));

// Mock the calculateStabilityScore utility
vi.mock('./utils/calculateStabilityScore', () => ({
  calculateStabilityScore: () => 0.5,
  findOffendingSector: () => null,
}));

describe('Game Component', () => {
  const assetStateMap = {
    Tech: { value: 1000, setter: vi.fn((update) => {
        if (typeof update === 'function') {
            assetStateMap.Tech.value = update(assetStateMap.Tech.value);
        } else {
            assetStateMap.Tech.value = update;
        }
    })},
    Consumer: { value: 500, setter: vi.fn() },
    Gold: { value: 1200, setter: vi.fn() },
    Energy: { value: 800, setter: vi.fn() },
    Speculative: { value: 500, setter: vi.fn() },
  };

  const props = {
    totalVal: 4000,
    initialVal: 1000,
    Techval: 1000,
    ConsumerVal: 500,
    Goldval: 1200,
    Energyval: 800,
    Speculativeval: 500,
    assetStateMap,
    setInitialVal: vi.fn(),
  };

  it('should apply sector changes when the "Next" button is clicked', () => {
    assetStateMap.Tech.value = 1000;
    assetStateMap.Tech.setter.mockClear();

    render(<Game {...props} />);

    expect(screen.getByText('Tech Value: $1000')).toBeInTheDocument();

    const nextButton = screen.getByRole('button', { name: /next/i });
    fireEvent.click(nextButton);

    expect(assetStateMap.Tech.setter).toHaveBeenCalled();
  });
});
