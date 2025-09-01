// Ensure that this is imported from the proper network folder (../arb1 for arbitrum, ../eth for ethereum mainnet, etc)
import { allow, apply, exportToSafeTransactionBuilder } from "../arb1"
import { encodeBytes32String } from "../encode"
import * as fs from "fs/promises"
import * as path from "path"
import { fileURLToPath } from "url"

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ================================================
// Configuration (FILL THESE BEFORE RUNNING)
// ================================================

// 1) Roles Mod (Zodiac Roles) address added to the Safe
const ROLES_MOD = "0xREPLACE_WITH_ROLES_MOD_ADDRESS"

// 2) Role name for this mandate (encoded to bytes32)
const roleKey = encodeBytes32String("REPLACE_WITH_ROLE_NAME")

// ================================================
// Protocol configurations (relevant addresses for protocols to interact with)
// ================================================

// Morpho (ERC4626) vault + asset (USDC on Arbitrum)
const morphoVault = "0x64A651D825FC70Ebba88f2E1BAD90be9A496C4b9" // ERC4626 shares token
const morphoUnderlyingAsset = "0xaf88d065e77c8cC2239327C5EDb3A432268e5831" // USDC

// Fluid fTokens (USDC on Arbitrum)
const fluidUsdcFTokens: `0x${string}`[] = ["0x1A996cb54bb95462040408C06122D45D6Cdb6096"]

// Aave v3 tokens (USDC on Arbitrum)
// You can pass symbol or address. Using address avoids special symbols.
const aaveV3Tokens = ["USDC"] as ("USDC")[] // USDC symbol

// Nerite Stability Pools (for USND deposits)
const neriteStabilityPools: `0x${string}`[] = ["0xcd94b16e9a126fe61c944b1de024681fcfe05c4b"] // wstETH pool

// ================================================
// Compose permissions (all available protocols)
// ================================================

const permissions = [
// Morpho (ERC4626) deposit/withdraw/redeem for USDC vault
allow.morpho.deposit({ vault: morphoVault, asset: morphoUnderlyingAsset }),

// Fluid USDC fToken deposit/withdraw/redeem
allow.fluid.deposit({ fTokens: fluidUsdcFTokens }),

// Aave v3 deposit (USDC)
allow.aave_v3.deposit({ targets: aaveV3Tokens }),

// Nerite Stability Pool deposit and withdraw (USND)
allow.nerite.deposit({ pools: neriteStabilityPools }),
allow.nerite.withdraw({ pools: neriteStabilityPools }),
]

// ================================================
// Plan and export Safe Tx Builder JSON
// ================================================

const callsPromise = apply(roleKey, permissions, {
  address: ROLES_MOD,
  mode: "extend", // keep existing permissions; use "replace" to overwrite
  log: console.debug,
})

async function main() {
  const description = "Arbitrum: Enable Morpho (USDC), Fluid (USDC), Aave v3 (USDC)"
  const txBuilderJson = exportToSafeTransactionBuilder(await callsPromise, {
    description,
  })

  const filenameWithoutExtension = path.basename(__filename, path.extname(__filename))
  const filePath = `${__dirname}/json/txBuilder-${filenameWithoutExtension}.json`

  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, JSON.stringify(txBuilderJson, null, 2))
  console.log(`File written successfully to ${filePath}`)
}

main()

