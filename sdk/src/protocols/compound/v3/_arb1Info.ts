// ...existing code from _ethInfo.ts...

export default [
  {
    address: "0x9c4ec768c28520B50860ea7a15bd7213a9fF58bf",
    symbol: "cUSDCv3",
    borrowToken: {
      address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      symbol: "USDC",
    },
    collateralTokens: [
      {
        address: "0x912CE59144191C1204E64559FE8253a0e49E6548",
        symbol: "ARB",
      },
      {
        address: "0xfc5A1A6EB076a2C7aD06eD22C90d7E710E35ad0a",
        symbol: "GMX",
      },
	  {
        address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
        symbol: "WETH",
      },
	  {
        address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f",
        symbol: "WBTC",
      },
	  {
        address: "0x5979D7b546E38E414F7E9822514be443A4800529",
        symbol: "wstETH",
      },
{
        address: "0x2416092f143378750bb29b79eD961ab195CcEea5",
        symbol: "ezETH",
      },
	  	{
        address: "0x57F5E098CaD7A3D1Eed53991D4d66C45C9AF7812",
        symbol: "wUSDM",
      },
    ],
  },
  {
    address: "0xd98Be00b5D27fc98112BdE293e487f8D4cA57d07",
    symbol: "cUSDTv3",
    borrowToken: {
      address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
      symbol: "USDT",
    },
    collateralTokens: [
      {
        address: "0x912CE59144191C1204E64559FE8253a0e49E6548",
        symbol: "ARB",
      },
      {
        address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
        symbol: "WETH",
      },
      {
        address: "0x5979D7b546E38E414F7E9822514be443A4800529",
        symbol: "wstETH",
      },
      {
        address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f",
        symbol: "WBTC",
      },
      {
        address: "0xfc5A1A6EB076a2C7aD06eD22C90d7E710E35ad0a",
        symbol: "GMX",
      },
    ],
  }
] as const
