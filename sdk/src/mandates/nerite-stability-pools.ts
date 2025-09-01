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
const ROLES_MOD = "0x99c9aFcF82bCFd72d313943d526D175C60Bf5Ff4"

// 2) Role name for this mandate (encoded to bytes32)
const roleKey = encodeBytes32String("nerite-stability-pools")

// ================================================
// Nerite Protocol Configuration
// ================================================

// Nerite Stability Pools on Arbitrum
const WSTETTH_STABILITY_POOL = "0xcd94b16e9a126fe61c944b1de024681fcfe05c4b"
const RSETH_STABILITY_POOL = "0xafb439c47b3f518a7d8ef3b82f70df30d84e51ee"

// ================================================
// Compose permissions
// ================================================

// ================================================
// Plan and export Safe Tx Builder JSON
// ================================================

const getPermissions = async () => {
  const permissions = [
    // Nerite wstETH Stability Pool deposit and withdraw
    ...await allow.nerite.deposit({ pools: [WSTETTH_STABILITY_POOL] }),
    ...await allow.nerite.withdraw({ pools: [WSTETTH_STABILITY_POOL] }),
    
    // Nerite rsETH Stability Pool deposit and withdraw
    ...await allow.nerite.deposit({ pools: [RSETH_STABILITY_POOL] }),
    ...await allow.nerite.withdraw({ pools: [RSETH_STABILITY_POOL] }),
    
    // Nerite Trove operations for both wstETH and rsETH collateral
    ...await allow.nerite.createTrove({ markets: ["wstETH", "rsETH"] }),      // Create new Troves with wstETH and rsETH collateral
    ...await allow.nerite.closeTrove({ markets: ["wstETH", "rsETH"] }),       // Close existing Troves and repay debt
    ...await allow.nerite.adjustInterestRate({ markets: ["wstETH", "rsETH"] }), // Adjust Trove interest rates
  ]
  
  return apply(roleKey, permissions, {
    address: ROLES_MOD,
    mode: "replace", // overwrite existing permissions to ensure all are included
    log: console.debug,
  })
}

async function main() {
  const description = "Arbitrum: Complete Nerite Protocol permissions for wstETH and rsETH markets - Stability Pools + Trove operations"
  
  // Get the permissions and apply them
  const resolvedCalls = await getPermissions()
  
  const txBuilderJson = exportToSafeTransactionBuilder(resolvedCalls, {
    description,
  })

  const filenameWithoutExtension = path.basename(__filename, path.extname(__filename))
  const filePath = `${__dirname}/json/txBuilder-${filenameWithoutExtension}.json`

  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, JSON.stringify(txBuilderJson, null, 2))
  console.log(`✅ Safe Transaction Builder JSON generated successfully!`)
  console.log(`📁 File location: ${filePath}`)
  console.log(``)
  console.log(`🔧 Next steps:`)
  console.log(`1. Replace ROLES_MOD address: ${ROLES_MOD}`)
  console.log(`2. Upload the JSON file to Safe Transaction Builder`)
  console.log(`3. Review and execute the transaction to grant permissions`)
  console.log(``)
  console.log(`📋 Permissions granted:`)
  console.log(``)
  console.log(`🏦 STABILITY POOL OPERATIONS:`)
  console.log(`• USND token approval for wstETH Stability Pool`)
  console.log(`• Deposit USND to wstETH Stability Pool`)
  console.log(`• Withdraw USND from wstETH Stability Pool`)
  console.log(`• USND token approval for rsETH Stability Pool`)
  console.log(`• Deposit USND to rsETH Stability Pool`)
  console.log(`• Withdraw USND from rsETH Stability Pool`)
  console.log(``)
  console.log(`🏠 TROVE OPERATIONS (wstETH market):`)
  console.log(`• wstETH token approval for Trove creation`)
  console.log(`• Create new Trove with wstETH collateral (mint USND)`)
  console.log(`• Close existing Trove (repay USND debt, withdraw collateral)`)
  console.log(`• Adjust interest rate on existing Troves`)
  console.log(`• USND token approvals for debt repayment and fees`)
  console.log(``)
  console.log(`🏠 TROVE OPERATIONS (rsETH market):`)
  console.log(`• rsETH token approval for Trove creation`)
  console.log(`• Create new Trove with rsETH collateral (mint USND)`)
  console.log(`• Close existing Trove (repay USND debt, withdraw collateral)`)
  console.log(`• Adjust interest rate on existing Troves`)
  console.log(`• USND token approvals for debt repayment and fees`)
}

main()