export interface DepositOptions {
  pools: `0x${string}`[]
}

export interface WithdrawOptions {
  pools: `0x${string}`[]
}

export interface CreateTroveOptions {
  markets?: ("wstETH" | "rsETH")[]
}

export interface CloseTroveOptions {
  markets?: ("wstETH" | "rsETH")[]
}

export interface AdjustInterestRateOptions {
  markets?: ("wstETH" | "rsETH")[]
}

export type arb1 = {
  deposit(options: DepositOptions): Promise<import("zodiac-roles-sdk").Permission[]>
  withdraw(options: WithdrawOptions): Promise<import("zodiac-roles-sdk").Permission[]>
  createTrove(options?: CreateTroveOptions): Promise<import("zodiac-roles-sdk").Permission[]>
  closeTrove(options?: CloseTroveOptions): Promise<import("zodiac-roles-sdk").Permission[]>
  adjustInterestRate(options?: AdjustInterestRateOptions): Promise<import("zodiac-roles-sdk").Permission[]>
}