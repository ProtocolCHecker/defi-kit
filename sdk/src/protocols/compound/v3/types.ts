import comets from "./_ethInfo"

export type Comet = (typeof comets)[number]
export type Collateral = (typeof comets)[number]["collateralTokens"][number]
export type BorrowToken = (typeof comets)[number]["borrowToken"]
export type Token = Collateral | BorrowToken

// export type Collateral = {
//   address: string
//   symbol: string
// }

// export type BorrowToken = {
//   address: string
//   symbol: string
// }

// export type Comet = {
//   address: string
//   symbol: string
//   borrowToken: BorrowToken
//   collateralTokens: Collateral[]
// }

// export type Token = Collateral | BorrowToken
