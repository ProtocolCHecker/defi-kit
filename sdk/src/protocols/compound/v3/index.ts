import { NotFoundError } from "../../../errors"
import ethComets from "./_ethInfo"
import arb1Comets from "./_arb1Info"
import { Comet, Token, BorrowToken } from "./types"
import { deposit, borrow } from "./actions"

const findCometFactory = (comets: readonly Comet[]) => (symbolOrAddress: string): Comet => {
  const symbolAddressLower = symbolOrAddress.toLowerCase()
  const comet = comets.find(
    (comet) =>
      comet.symbol.toLowerCase() === symbolAddressLower ||
      comet.address.toLowerCase() === symbolAddressLower
  )
  if (!comet) {
    throw new NotFoundError(`Comet not found: ${symbolOrAddress}`)
  }
  return comet
}

const findCometByBorrowTokenFactory = (comets: readonly Comet[]) => (symbolOrAddress: string): Comet => {
  const symbolAddressLower = symbolOrAddress.toLowerCase()
  const comet = comets.find(
    (comet) =>
      comet.borrowToken.symbol.toLowerCase() === symbolAddressLower ||
      comet.borrowToken.address.toLowerCase() === symbolAddressLower
  )
  if (!comet) {
    throw new NotFoundError(`Comet not found: ${symbolOrAddress}`)
  }
  return comet
}

const findTokenByComet = (comet: Comet, symbolOrAddress: string): Token => {
  const symbolAddressLower = symbolOrAddress.toLowerCase()
  const tokens = [comet.borrowToken, ...comet.collateralTokens]
  const token = tokens.find(
    (token) =>
      token.symbol.toLowerCase() === symbolAddressLower ||
      token.address.toLowerCase() === symbolAddressLower
  )
  if (!token) {
    throw new NotFoundError(
      `Token not found for ${symbolOrAddress} in comet ${comet.symbol}`
    )
  }
  return token
}

// ETH network
export const eth = {
  deposit: async ({
    targets,
    tokens,
  }: {
    targets: (Comet["symbol"] | Comet["address"])[]
    tokens?: (Token["address"] | Token["symbol"])[]
  }) => {
    const findComet = findCometFactory(ethComets)
    return targets.flatMap((target) => {
      const comet = findComet(target)
      const resolvedTokens = tokens?.map((token) =>
        findTokenByComet(comet, token)
      )
      return deposit(comet, resolvedTokens)
    })
  },

  borrow: async ({
    targets,
  }: {
    targets: (BorrowToken["symbol"] | BorrowToken["address"])[]
  }) => {
    const findCometByBorrowToken = findCometByBorrowTokenFactory(ethComets)
    return targets.flatMap((target) => borrow(findCometByBorrowToken(target)))
  },
}

// ARB1 network
export const arb1 = {
  deposit: async ({
    targets,
    tokens,
  }: {
    targets: (Comet["symbol"] | Comet["address"])[]
    tokens?: (Token["address"] | Token["symbol"])[]
  }) => {
    const findComet = findCometFactory(arb1Comets)
    return targets.flatMap((target) => {
      const comet = findComet(target)
      const resolvedTokens = tokens?.map((token) =>
        findTokenByComet(comet, token)
      )
      return deposit(comet, resolvedTokens)
    })
  },

  borrow: async ({
    targets,
  }: {
    targets: (BorrowToken["symbol"] | BorrowToken["address"])[]
  }) => {
    const findCometByBorrowToken = findCometByBorrowTokenFactory(arb1Comets)
    return targets.flatMap((target) => borrow(findCometByBorrowToken(target)))
  },
}
