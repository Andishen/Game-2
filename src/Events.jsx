export default function Events() {
  // Phase 0: Growth Events (Mild positive effects)
  const growthEventChains = [
    {
      name: 'Tech Innovation Boom',
      events: [
        {
          description: 'Major tech companies announce breakthrough AI developments, sparking investor excitement.',
          sectors: [
            { name: 'Stock 1', percentage: 1.12, change: 12 },
            { name: 'Stock 2', percentage: 1.08, change: 8 },
          ],
        },
        {
          description: 'The AI revolution spreads to healthcare and finance sectors, creating widespread optimism.',
          sectors: [
            { name: 'Stock 1', percentage: 1.15, change: 15 },
            { name: 'Stock 2', percentage: 1.10, change: 10 },
            { name: 'Bonds', percentage: 1.03, change: 3 },
            { name: 'Gold', percentage: 1.01, change: 1 },
          ],
        },
        {
          description: 'Tech stocks reach new heights as institutional investors pour money into innovation.',
          sectors: [
            { name: 'Stock 1', percentage: 1.18, change: 18 },
            { name: 'Crypto', percentage: 1.10, change: 10 },
            { name: 'Gold', percentage: 1.0, change: 0 },
          ],
        },
      ],
    },
    {
      name: 'Economic Expansion',
      events: [
        {
          description: 'Strong GDP growth and low unemployment boost consumer confidence across all markets.',
          sectors: [
            { name: 'Stock 1', percentage: 1.10, change: 10 },
            { name: 'Stock 2', percentage: 1.10, change: 10 },
            { name: 'Real Estate', percentage: 1.08, change: 8 },
            { name: 'Gold', percentage: 0.99, change: -1 },
          ],
        },
        {
          description: 'Corporate earnings exceed expectations, driving stock market rallies.',
          sectors: [
            { name: 'Stock 1', percentage: 1.12, change: 12 },
            { name: 'Stock 2', percentage: 1.12, change: 12 },
            { name: 'Bonds', percentage: 1.02, change: 2 },
            { name: 'Gold', percentage: 1.0, change: 0 },
          ],
        },
        {
          description: 'Real estate markets surge as demand for commercial and residential properties increases.',
          sectors: [
            { name: 'Real Estate', percentage: 1.15, change: 15 },
            { name: 'Stock 2', percentage: 1.05, change: 5 },
            { name: 'Gold', percentage: 1.01, change: 1 },
          ],
        },
        {
          description: 'The economic boom creates a positive feedback loop, lifting all asset classes.',
          sectors: [
            { name: 'Stock 1', percentage: 1.08, change: 8 },
            { name: 'Stock 2', percentage: 1.08, change: 8 },
            { name: 'Real Estate', percentage: 1.05, change: 5 },
            { name: 'Bonds', percentage: 1.03, change: 3 },
            { name: 'Gold', percentage: 0.99, change: -1 },
          ],
        },
      ],
    },
    {
      name: 'Green Energy Revolution',
      events: [
        {
          description: 'Breakthrough in renewable energy technology attracts massive investment.',
          sectors: [
            { name: 'Stock 2', percentage: 1.20, change: 20 },
            { name: 'Stock 1', percentage: 1.05, change: 5 },
          ],
        },
        {
          description: 'Governments worldwide announce ambitious green energy initiatives and subsidies.',
          sectors: [
            { name: 'Stock 2', percentage: 1.15, change: 15 },
            { name: 'Real Estate', percentage: 1.08, change: 8 },
          ],
        },
        {
          description: 'Traditional energy companies pivot to renewables, creating market-wide momentum.',
          sectors: [
            { name: 'Stock 2', percentage: 1.12, change: 12 },
            { name: 'Stock 1', percentage: 1.08, change: 8 },
            { name: 'Bonds', percentage: 1.04, change: 4 },
          ],
        },
      ],
    },
    {
      name: 'Digital Transformation',
      events: [
        {
          description: 'Cryptocurrency adoption accelerates as major retailers begin accepting digital payments.',
          sectors: [
            { name: 'Crypto', percentage: 1.25, change: 25 },
            { name: 'Stock 1', percentage: 1.08, change: 8 },
          ],
        },
        {
          description: 'Blockchain technology gains mainstream acceptance, boosting tech and crypto sectors.',
          sectors: [
            { name: 'Crypto', percentage: 1.20, change: 20 },
            { name: 'Stock 1', percentage: 1.10, change: 10 },
            { name: 'Stock 2', percentage: 1.05, change: 5 },
          ],
        },
        {
          description: 'The digital economy expands rapidly, creating new investment opportunities across sectors.',
          sectors: [
            { name: 'Crypto', percentage: 1.15, change: 15 },
            { name: 'Stock 1', percentage: 1.12, change: 12 },
            { name: 'Real Estate', percentage: 1.05, change: 5 },
          ],
        },
        {
          description: 'Institutional investors enter the crypto market, bringing stability and growth.',
          sectors: [
            { name: 'Crypto', percentage: 1.18, change: 18 },
            { name: 'Bonds', percentage: 1.02, change: 2 },
          ],
        },
      ],
    },
  ]

  // Phase 1: Minor Drops (Moderate negative effects)
  const minorDropChains = [
    {
      name: 'Regulatory Uncertainty',
      events: [
        {
          description: 'New data privacy regulations create uncertainty in the tech sector.',
          sectors: [
            { name: 'Stock 1', percentage: 0.92, change: -8 },
            { name: 'Crypto', percentage: 0.95, change: -5 },
            { name: 'Gold', percentage: 1.02, change: 2 },
          ],
        },
        {
          description: 'The regulatory environment becomes more complex, affecting multiple industries.',
          sectors: [
            { name: 'Stock 1', percentage: 0.90, change: -10 },
            { name: 'Stock 2', percentage: 0.93, change: -7 },
            { name: 'Real Estate', percentage: 0.96, change: -4 },
            { name: 'Gold', percentage: 1.03, change: 3 },
          ],
        },
        {
          description: 'Compliance costs rise across sectors, putting pressure on profit margins.',
          sectors: [
            { name: 'Stock 1', percentage: 0.88, change: -12 },
            { name: 'Stock 2', percentage: 0.90, change: -10 },
            { name: 'Bonds', percentage: 0.97, change: -3 },
            { name: 'Gold', percentage: 1.05, change: 5 },
          ],
        },
        {
          description: 'Market volatility increases as investors wait for regulatory clarity.',
          sectors: [
            { name: 'Stock 1', percentage: 0.90, change: -10 },
            { name: 'Stock 2', percentage: 0.92, change: -8 },
            { name: 'Crypto', percentage: 0.88, change: -12 },
            { name: 'Gold', percentage: 1.04, change: 4 },
          ],
        },
      ],
    },
    {
      name: 'Inflationary Pressures',
      events: [
        {
          description: 'Rising inflation concerns lead to market jitters and increased volatility.',
          sectors: [
            { name: 'Stock 1', percentage: 0.94, change: -6 },
            { name: 'Stock 2', percentage: 0.94, change: -6 },
            { name: 'Bonds', percentage: 0.96, change: -4 },
            { name: 'Gold', percentage: 1.06, change: 6 },
          ],
        },
        {
          description: 'The central bank signals potential interest rate hikes, cooling investor sentiment.',
          sectors: [
            { name: 'Real Estate', percentage: 0.90, change: -10 },
            { name: 'Bonds', percentage: 0.92, change: -8 },
            { name: 'Stock 2', percentage: 0.95, change: -5 },
            { name: 'Gold', percentage: 1.08, change: 8 },
          ],
        },
        {
          description: 'Higher borrowing costs slow down economic growth and reduce investment activity.',
          sectors: [
            { name: 'Real Estate', percentage: 0.88, change: -12 },
            { name: 'Stock 1', percentage: 0.92, change: -8 },
            { name: 'Stock 2', percentage: 0.92, change: -8 },
            { name: 'Gold', percentage: 1.1, change: 10 },
          ],
        },
      ],
    },
    {
      name: 'Supply Chain Disruptions',
      events: [
        {
          description: 'International trade tensions disrupt global supply chains.',
          sectors: [
            { name: 'Stock 2', percentage: 0.90, change: -10 },
            { name: 'Stock 1', percentage: 0.93, change: -7 },
          ],
        },
        {
          description: 'Manufacturing delays spread across industries, affecting production and sales.',
          sectors: [
            { name: 'Stock 2', percentage: 0.88, change: -12 },
            { name: 'Stock 1', percentage: 0.90, change: -10 },
            { name: 'Real Estate', percentage: 0.95, change: -5 },
          ],
        },
        {
          description: 'The disruptions lead to higher costs and reduced corporate earnings.',
          sectors: [
            { name: 'Stock 1', percentage: 0.90, change: -10 },
            { name: 'Stock 2', percentage: 0.88, change: -12 },
            { name: 'Bonds', percentage: 0.96, change: -4 },
          ],
        },
        {
          description: 'Market confidence wavers as supply chain issues persist longer than expected.',
          sectors: [
            { name: 'Stock 1', percentage: 0.92, change: -8 },
            { name: 'Stock 2', percentage: 0.90, change: -10 },
            { name: 'Crypto', percentage: 0.93, change: -7 },
          ],
        },
      ],
    },
    {
      name: 'Market Correction',
      events: [
        {
          description: 'Overvalued stocks begin to correct as investors take profits.',
          sectors: [
            { name: 'Stock 1', percentage: 0.92, change: -8 },
            { name: 'Stock 2', percentage: 0.93, change: -7 },
            { name: 'Crypto', percentage: 0.90, change: -10 },
          ],
        },
        {
          description: 'The correction spreads as fear of a broader market downturn grows.',
          sectors: [
            { name: 'Stock 1', percentage: 0.88, change: -12 },
            { name: 'Stock 2', percentage: 0.90, change: -10 },
            { name: 'Real Estate', percentage: 0.94, change: -6 },
          ],
        },
        {
          description: 'Investors seek safer assets, causing a flight to quality.',
          sectors: [
            { name: 'Stock 1', percentage: 0.90, change: -10 },
            { name: 'Stock 2', percentage: 0.92, change: -8 },
            { name: 'Crypto', percentage: 0.85, change: -15 },
            { name: 'Bonds', percentage: 1.02, change: 2 },
          ],
        },
      ],
    },
  ]

  // Phase 2: Major Crashes (Severe negative effects)
  const majorCrashChains = [
    {
      name: 'Global Financial Crisis',
      events: [
        {
          description: 'A major bank failure triggers panic across financial markets worldwide.',
          sectors: [
            { name: 'Stock 1', percentage: 0.9, change: -10 },
            { name: 'Stock 2', percentage: 0.9, change: -10 },
            { name: 'Bonds', percentage: 0.95, change: -5 },
            { name: 'Gold', percentage: 1.1, change: 10 },
          ],
        },
        {
          description: 'Credit markets freeze as banks stop lending, causing widespread economic damage.',
          sectors: [
            { name: 'Stock 1', percentage: 0.88, change: -12 },
            { name: 'Stock 2', percentage: 0.88, change: -12 },
            { name: 'Real Estate', percentage: 0.92, change: -8 },
            { name: 'Bonds', percentage: 0.92, change: -8 },
            { name: 'Gold', percentage: 1.12, change: 12 },
          ],
        },
        {
          description: 'The crisis deepens as unemployment rises and consumer spending collapses.',
          sectors: [
            { name: 'Stock 1', percentage: 0.85, change: -15 },
            { name: 'Stock 2', percentage: 0.85, change: -15 },
            { name: 'Real Estate', percentage: 0.9, change: -10 },
            { name: 'Crypto', percentage: 0.88, change: -12 },
            { name: 'Gold', percentage: 1.15, change: 15 },
          ],
        },
        {
          description: 'Governments struggle to contain the crisis as markets continue to plummet.',
          sectors: [
            { name: 'Stock 1', percentage: 0.82, change: -18 },
            { name: 'Stock 2', percentage: 0.82, change: -18 },
            { name: 'Real Estate', percentage: 0.88, change: -12 },
            { name: 'Bonds', percentage: 0.9, change: -10 },
            { name: 'Crypto', percentage: 0.85, change: -15 },
            { name: 'Gold', percentage: 1.18, change: 18 },
          ],
        },
      ],
    },
    {
      name: 'Cyber Warfare & Infrastructure Collapse',
      events: [
        {
          description: 'A coordinated cyberattack targets critical infrastructure, causing massive disruptions.',
          sectors: [
            { name: 'Stock 1', percentage: 0.88, change: -12 },
            { name: 'Crypto', percentage: 0.82, change: -18 },
            { name: 'Gold', percentage: 1.1, change: 10 },
          ],
        },
        {
          description: 'The attacks spread to financial systems, causing trading halts and market chaos.',
          sectors: [
            { name: 'Stock 1', percentage: 0.85, change: -15 },
            { name: 'Stock 2', percentage: 0.9, change: -10 },
            { name: 'Crypto', percentage: 0.8, change: -20 },
            { name: 'Bonds', percentage: 0.95, change: -5 },
            { name: 'Gold', percentage: 1.15, change: 15 },
          ],
        },
        {
          description: 'Economic activity grinds to a halt as critical systems remain compromised.',
          sectors: [
            { name: 'Stock 1', percentage: 0.82, change: -18 },
            { name: 'Stock 2', percentage: 0.88, change: -12 },
            { name: 'Real Estate', percentage: 0.92, change: -8 },
            { name: 'Crypto', percentage: 0.78, change: -22 },
            { name: 'Gold', percentage: 1.2, change: 20 },
          ],
        },
        {
          description: 'The full extent of the damage becomes clear as markets crash across all sectors.',
          sectors: [
            { name: 'Stock 1', percentage: 0.8, change: -20 },
            { name: 'Stock 2', percentage: 0.85, change: -15 },
            { name: 'Real Estate', percentage: 0.9, change: -10 },
            { name: 'Bonds', percentage: 0.92, change: -8 },
            { name: 'Crypto', percentage: 0.75, change: -25 },
            { name: 'Gold', percentage: 1.25, change: 25 },
          ],
        },
      ],
    },
    {
      name: 'Pandemic & Economic Collapse',
      events: [
        {
          description: 'A new pandemic emerges, forcing widespread lockdowns and economic shutdowns.',
          sectors: [
            { name: 'Stock 1', percentage: 0.92, change: -8 },
            { name: 'Stock 2', percentage: 0.92, change: -8 },
            { name: 'Real Estate', percentage: 0.95, change: -5 },
            { name: 'Gold', percentage: 1.05, change: 5 },
          ],
        },
        {
          description: 'Businesses collapse as supply chains break down and consumer demand evaporates.',
          sectors: [
            { name: 'Stock 1', percentage: 0.88, change: -12 },
            { name: 'Stock 2', percentage: 0.88, change: -12 },
            { name: 'Real Estate', percentage: 0.9, change: -10 },
            { name: 'Bonds', percentage: 0.95, change: -5 },
            { name: 'Gold', percentage: 1.1, change: 10 },
          ],
        },
        {
          description: 'Unemployment reaches record levels as entire industries face extinction.',
          sectors: [
            { name: 'Stock 1', percentage: 0.82, change: -18 },
            { name: 'Stock 2', percentage: 0.82, change: -18 },
            { name: 'Real Estate', percentage: 0.88, change: -12 },
            { name: 'Crypto', percentage: 0.9, change: -10 },
            { name: 'Gold', percentage: 1.15, change: 15 },
          ],
        },
        {
          description: 'The global economy enters a depression as recovery seems increasingly distant.',
          sectors: [
            { name: 'Stock 1', percentage: 0.8, change: -20 },
            { name: 'Stock 2', percentage: 0.8, change: -20 },
            { name: 'Real Estate', percentage: 0.85, change: -15 },
            { name: 'Bonds', percentage: 0.92, change: -8 },
            { name: 'Crypto', percentage: 0.88, change: -12 },
            { name: 'Gold', percentage: 1.2, change: 20 },
          ],
        },
      ],
    },
    {
      name: 'Housing Bubble Burst & Real Estate Crash',
      events: [
        {
          description: 'Signs of a housing bubble emerge as property prices become unsustainable.',
          sectors: [
            { name: 'Real Estate', percentage: 0.95, change: -5 },
            { name: 'Stock 2', percentage: 0.98, change: -2 },
          ],
        },
        {
          description: 'The bubble begins to burst as mortgage defaults surge and property values plummet.',
          sectors: [
            { name: 'Real Estate', percentage: 0.88, change: -12 },
            { name: 'Stock 2', percentage: 0.92, change: -8 },
            { name: 'Bonds', percentage: 0.95, change: -5 },
          ],
        },
        {
          description: 'The real estate crash triggers a banking crisis as mortgage-backed securities collapse.',
          sectors: [
            { name: 'Real Estate', percentage: 0.82, change: -18 },
            { name: 'Stock 1', percentage: 0.9, change: -10 },
            { name: 'Stock 2', percentage: 0.9, change: -10 },
            { name: 'Bonds', percentage: 0.9, change: -10 },
          ],
        },
        {
          description: 'The crisis spreads globally as real estate markets worldwide face collapse.',
          sectors: [
            { name: 'Real Estate', percentage: 0.8, change: -20 },
            { name: 'Stock 1', percentage: 0.88, change: -12 },
            { name: 'Stock 2', percentage: 0.88, change: -12 },
            { name: 'Bonds', percentage: 0.88, change: -12 },
            { name: 'Crypto', percentage: 0.92, change: -8 },
          ],
        },
      ],
    },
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

    // Fallback: return a random negative chain if no specific one is found
    const randomIndex = Math.floor(Math.random() * negativeChains.length);
    return negativeChains[randomIndex];
  };

  return {
    growthEventChains,
    minorDropChains,
    majorCrashChains,
    getNegativeEventChainForSector,
  };
}
