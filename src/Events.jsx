export default function Events() {
  const events = [
    {
      assetClass: 'Stock 1',
      growthEvents: [
        {
          description:
            'Tech boom driven by AI innovations leads to a 20% surge in tech stocks.',
          percentage: 1.2,
          change: 20,
          sector: 'Tech',
        },
        {
          description:
            'A major tech company announces record profits, boosting investor confidence.',
          percentage: 1.15,
          change: 15,
          sector: 'Tech',
        },
      ],
      minorDrops: [
        {
          description:
            'New government regulations on data privacy cause a temporary dip in the tech sector.',
          percentage: 0.95,
          change: -5,
          sector: 'Tech',
        },
        {
          description:
            'Fears of a recession lead to a slight sell-off in the stock market.',
          percentage: 0.9,
          change: -10,
          sector: 'All',
        },
      ],
      majorCrashes: [
        {
          description:
            'A widespread cyberattack on major tech infrastructure causes a market crash, with tech stocks plummeting by 40%.',
          percentage: 0.6,
          change: -40,
          sector: 'Tech',
        },
      ],
    },
    {
      assetClass: 'Stock 2',
      growthEvents: [
        {
          description:
            'Breakthroughs in renewable energy technology cause a rally in green energy stocks.',
          percentage: 1.18,
          change: 18,
          sector: 'Energy',
        },
        {
          description:
            'A new healthcare bill is passed, leading to a surge in pharmaceutical stock prices.',
          percentage: 1.25,
          change: 25,
          sector: 'Healthcare',
        },
      ],
      minorDrops: [
        {
          description:
            'An international trade dispute disrupts supply chains, causing a drop in manufacturing stocks.',
          percentage: 0.88,
          change: -12,
          sector: 'Manufacturing',
        },
        {
          description:
            'Inflationary pressures lead to a volatile and unpredictable market.',
          percentage: 0.92,
          change: -8,
          sector: 'All',
        },
      ],
      majorCrashes: [
        {
          description:
            'A global pandemic triggers a massive economic downturn, leading to a 50% crash in the stock market.',
          percentage: 0.5,
          change: -50,
          sector: 'All',
        },
      ],
    },
    {
      assetClass: 'Real Estate',
      growthEvents: [
        {
          description:
            'A growing population and housing shortage drive up property values.',
          percentage: 1.1,
          change: 10,
          sector: 'Real Estate',
        },
        {
          description:
            'A new development project in a major city boosts commercial real estate values.',
          percentage: 1.12,
          change: 12,
          sector: 'Real Estate',
        },
      ],
      minorDrops: [
        {
          description:
            'The central bank raises interest rates, making mortgages more expensive and cooling the housing market.',
          percentage: 0.93,
          change: -7,
          sector: 'Real Estate',
        },
        {
          description:
            'A natural disaster damages a significant number of properties, leading to a localized drop in value.',
          percentage: 0.8,
          change: -20,
          sector: 'Real Estate',
        },
      ],
      majorCrashes: [
        {
          description:
            'A housing bubble bursts, leading to a 30% crash in real estate prices nationwide.',
          percentage: 0.7,
          change: -30,
          sector: 'Real Estate',
        },
      ],
    },
    {
      assetClass: 'Bonds',
      growthEvents: [
        {
          description:
            'The government issues new bonds with a high yield, attracting conservative investors.',
          percentage: 1.05,
          change: 5,
          sector: 'Bonds',
        },
        {
          description:
            'The central bank lowers interest rates, increasing the value of existing bonds.',
          percentage: 1.03,
          change: 3,
          sector: 'Bonds',
        },
      ],
      minorDrops: [
        {
          description:
            'A credit rating agency downgrades the government\'s debt, causing a dip in bond prices.',
          percentage: 0.96,
          change: -4,
          sector: 'Bonds',
        },
        {
          description:
            'A period of economic stability and low inflation makes bonds a less attractive investment.',
          percentage: 0.98,
          change: -2,
          sector: 'Bonds',
        },
      ],
      majorCrashes: [
        {
          description:
            'A sovereign debt crisis in a major economy leads to a widespread loss of confidence in government bonds, causing a significant crash.',
          percentage: 0.75,
          change: -25,
          sector: 'Bonds',
        },
      ],
    },
    {
      assetClass: 'Crypto',
      growthEvents: [
        {
          description:
            'A major financial institution announces it will start accepting a popular cryptocurrency, leading to a price surge.',
          percentage: 1.3,
          change: 30,
          sector: 'Crypto',
        },
        {
          description:
            'A viral social media trend leads to a massive influx of new investors, driving up prices.',
          percentage: 1.5,
          change: 50,
          sector: 'Crypto',
        },
      ],
      minorDrops: [
        {
          description:
            'A new regulation is announced to crack down on cryptocurrency exchanges, causing a market downturn.',
          percentage: 0.85,
          change: -15,
          sector: 'Crypto',
        },
        {
          description:
            'News of a major hack on a cryptocurrency exchange spooks investors, causing a sell-off.',
          percentage: 0.65,
          change: -35,
          sector: 'Crypto',
        },
      ],
      majorCrashes: [
        {
          description:
            'The collapse of a major stablecoin triggers a crypto market crash, with prices for most digital assets falling by over 60%.',
          percentage: 0.4,
          change: -60,
          sector: 'Crypto',
        },
      ],
    },
  ]
  return events
}