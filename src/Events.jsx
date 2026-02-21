export default function Events() {
  // Phase 0: Growth Events (Mild positive effects)
  const growthEventChains = [
    {
      name: 'The Dot-Com Ascent (1995–1999)',
      events: [
        {
          id: 1,
          date: '1995–1999',
          description: "Netscape's IPO Soars to the Stratosphere",
          source: 'The Wall Street Journal (Aug 10, 1995)',
          context: 'The commercialization of the internet led to a massive speculative rally in tech startups. Investors prioritized "clicks" and growth over actual profitability, inflating a massive bubble.',
          sectors: [
            { name: 'Tech', percentage: 3.0, change: 200 },
            { name: 'Consumer', percentage: 1.2, change: 20 },
            { name: 'Gold', percentage: 0.8, change: -20 },
            { name: 'Energy', percentage: 1.1, change: 10 },
            { name: 'Speculative', percentage: 4.0, change: 300 },
          ],
        },
      ],
    },
    {
      name: 'The Housing Boom (2003–2006)',
      events: [
        {
          id: 2,
          date: '2003–2006',
          description: "Home Prices Jumped 12.5% in Past Year, Biggest Gain Since '79",
          source: 'The Washington Post (May 2005)',
          context: 'Low rates and loose lending standards drove a record surge in home valuations. This increased "perceived wealth," fueling a massive spike in consumer discretionary spending.',
          sectors: [
            { name: 'Tech', percentage: 1.2, change: 20 },
            { name: 'Consumer', percentage: 1.8, change: 80 },
            { name: 'Gold', percentage: 1.1, change: 10 },
            { name: 'Energy', percentage: 1.3, change: 30 },
            { name: 'Speculative', percentage: 1.5, change: 50 },
          ],
        },
      ],
    },
    {
      name: 'The Crypto Genesis (2017)',
      events: [
        {
          id: 3,
          date: '2017',
          description: 'Bitcoin Price Hits $10,000 for the First Time',
          source: 'Reuters (Nov 28, 2017)',
          context: 'Digital assets saw explosive growth, bringing speculative mania back to the forefront. This liquidity wave pushed both crypto and high-growth tech stocks to new highs.',
          sectors: [
            { name: 'Tech', percentage: 1.5, change: 50 },
            { name: 'Consumer', percentage: 1.1, change: 10 },
            { name: 'Gold', percentage: 1.0, change: 0 },
            { name: 'Energy', percentage: 1.1, change: 10 },
            { name: 'Speculative', percentage: 6.0, change: 500 },
          ],
        },
      ],
    },
  ]

  // Phase 1: Minor Drops (Moderate negative effects)
  const minorDropChains = [
    {
      name: 'The Gulf War Oil Spike (1990)',
      events: [
        {
          id: 4,
          date: '1990',
          description: "Oil Prices Soar on News of Iraq's Invasion of Kuwait",
          source: 'Associated Press (Aug 2, 1990)',
          context: 'Geopolitical instability in the Middle East caused an immediate spike in energy costs. Higher fuel prices squeezed consumer spending while boosting energy sector profits.',
          sectors: [
            { name: 'Tech', percentage: 1.0, change: 0 },
            { name: 'Consumer', percentage: 0.9, change: -10 },
            { name: 'Gold', percentage: 1.1, change: 10 },
            { name: 'Energy', percentage: 1.5, change: 50 },
            { name: 'Speculative', percentage: 0.9, change: -10 },
          ],
        },
      ],
    },
    {
      name: 'The China WTO Entry (2001)',
      events: [
        {
          id: 5,
          date: '2001',
          description: 'W.T.O. Confirms China’s Admission After 15-Year Effort',
          source: 'The New York Times (Nov 11, 2001)',
          context: 'China’s entry into the global trade system shifted manufacturing eastward and created massive demand for raw materials. This fueled a long-term "supercycle" for energy and commodities.',
          sectors: [
            { name: 'Tech', percentage: 0.9, change: -10 },
            { name: 'Consumer', percentage: 1.1, change: 10 },
            { name: 'Gold', percentage: 1.3, change: 30 },
            { name: 'Energy', percentage: 1.8, change: 80 },
            { name: 'Speculative', percentage: 0.7, change: -30 },
          ],
        },
      ],
    },
  ]

  // Phase 2: Major Crashes (Severe negative effects)
  const majorCrashChains = [
    {
      name: 'The Volcker Shock (1980–1982)',
      events: [
        {
          id: 6,
          date: '1980–1982',
          description: 'Prime Rate Hits Record 21.5%; Stocks and Bonds Fall Sharply',
          source: 'The New York Times (Dec 20, 1980)',
          context: 'The Fed raised interest rates to historic highs to aggressively break hyper-inflation. This stopped price spirals but triggered a severe recession and crushed speculative assets.',
          sectors: [
            { name: 'Tech', percentage: 0.8, change: -20 },
            { name: 'Consumer', percentage: 0.9, change: -10 },
            { name: 'Gold', percentage: 0.7, change: -30 },
            { name: 'Energy', percentage: 0.9, change: -10 },
            { name: 'Speculative', percentage: 0.5, change: -50 },
          ],
        },
      ],
    },
    {
      name: 'Black Monday (1987)',
      events: [
        {
          id: 7,
          date: '1987',
          description: 'Stocks Plunge 508 Points, a Drop of 22.6%; 604 Million Shares Traded, a Record',
          source: 'The New York Times (Oct 20, 1987)',
          context: 'A sudden global flash crash occurred due to early program trading and market panic. It remains the largest one-day percentage drop in Dow history, though markets recovered quickly.',
          sectors: [
            { name: 'Tech', percentage: 0.8, change: -20 },
            { name: 'Consumer', percentage: 0.85, change: -15 },
            { name: 'Gold', percentage: 1.2, change: 20 },
            { name: 'Energy', percentage: 0.8, change: -20 },
            { name: 'Speculative', percentage: 0.75, change: -25 },
          ],
        },
      ],
    },
    {
      name: 'The Dot-Com Bust (2000–2002)',
      events: [
        {
          id: 8,
          date: '2000–2002',
          description: 'Nasdaq Suffers Its Worst Week Ever as Tech Selloff Deepens',
          source: 'CNN Money (Apr 14, 2000)',
          context: 'The tech bubble burst as investors realized many internet firms had no path to profit. Massive capital fled the tech sector, though diversified consumer staples remained relatively stable.',
          sectors: [
            { name: 'Tech', percentage: 0.5, change: -50 },
            { name: 'Consumer', percentage: 1.1, change: 10 },
            { name: 'Gold', percentage: 1.1, change: 10 },
            { name: 'Energy', percentage: 1.0, change: 0 },
            { name: 'Speculative', percentage: 0.2, change: -80 },
          ],
        },
      ],
    },
    {
      name: 'The Great Recession (2008)',
      events: [
        {
          id: 9,
          date: '2008',
          description: 'Lehman Files for Bankruptcy; Merrill Is Sold',
          source: 'The New York Times (Sept 15, 2008)',
          context: 'The subprime mortgage market collapsed, triggering a global banking crisis and the failure of major financial institutions. Gold surged as investors sought safety from a crashing stock market.',
          sectors: [
            { name: 'Tech', percentage: 0.8, change: -20 },
            { name: 'Consumer', percentage: 0.75, change: -25 },
            { name: 'Gold', percentage: 1.4, change: 40 },
            { name: 'Energy', percentage: 0.7, change: -30 },
            { name: 'Speculative', percentage: 0.6, change: -40 },
          ],
        },
      ],
    },
    {
      name: 'The COVID-19 Lockdown (2020)',
      events: [
        {
          id: 10,
          date: '2020',
          description: 'Oil Prices Go Negative for the First Time in History',
          source: 'The Guardian (Apr 20, 2020)',
          context: 'Global lockdowns stopped all travel, causing an oil glut so severe that prices fell below zero. Simultaneously, the shift to remote work made Big Tech more dominant and profitable than ever.',
          sectors: [
            { name: 'Tech', percentage: 1.6, change: 60 },
            { name: 'Consumer', percentage: 1.1, change: 10 },
            { name: 'Gold', percentage: 1.2, change: 20 },
            { name: 'Energy', percentage: 0.5, change: -50 },
            { name: 'Speculative', percentage: 0.8, change: -20 },
          ],
        },
      ],
    },
  ]

  // All 10 events in chronological order (earliest to latest)
  const chronologicalEventChains = [
    majorCrashChains[0], // Volcker Shock (1980)
    majorCrashChains[1], // Black Monday (1987)
    minorDropChains[0],  // Gulf War (1990)
    growthEventChains[0], // Dot-Com Ascent (1995)
    majorCrashChains[2], // Dot-Com Bust (2000)
    minorDropChains[1],  // China WTO Entry (2001)
    growthEventChains[1], // Housing Boom (2003)
    majorCrashChains[3], // Great Recession (2008)
    growthEventChains[2], // Crypto Genesis (2017)
    majorCrashChains[4], // COVID-19 (2020)
  ]

  const getNegativeEventChainForSector = (offendingSector) => {
    const negativeChains = [...minorDropChains, ...majorCrashChains];

    const chainsForSector = negativeChains.filter(chain =>
      chain.events.some(event =>
        event.sectors.some(sector => sector.name === offendingSector && sector.percentage < 1)
      )
    );

    if (chainsForSector.length > 0) {
      const randomIndex = Math.floor(Math.random() * chainsForSector.length);
      return chainsForSector[randomIndex];
    }

    const randomIndex = Math.floor(Math.random() * negativeChains.length);
    return negativeChains[randomIndex];
  };

  return {
    growthEventChains,
    minorDropChains,
    majorCrashChains,
    chronologicalEventChains,
    getNegativeEventChainForSector,
  };
}
