import {allow, apply, exportToSafeTransactionBuilder} from '../eth'
import { encodeBytes32String } from '..'
import * as fs from 'fs/promises'
import * as path from 'path'
import { fileURLToPath } from 'url'

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const comp = "0xc00e94cb662c3520282e6f5717214004a7f26888"

const permissions = [
    // Deposit on CompoundV3 with USDT or USDc
    allow.compound_v3.deposit({tokens: ["USDC"], targets: ["cUSDCv3"]}),
    // allow.compound_v3.deposit({tokens: ["USDT"], targets: ["cUSDTv3"]}),

    // Take quotes on Myso with COMP.
    // TODO: Evaluate cUSDC and cUSDT.
    allow.myso.takeQuote({underlyingTokens: [comp]})
  
] 

// Calculates the calls for patching the current role configuration to the new permissions.
const ROLES_MOD = "0xA071b3d57D6F772cf9EB49EF945F56370966d50A"
const roleKey = encodeBytes32String('compound-treasury')
const callsPromise = apply(roleKey, permissions, {
  address: ROLES_MOD,
  mode: 'extend', // keep the current permissions and add the new ones
  log: console.debug
})

// Log the JSON that can be uploaded to the Safe Transaction Builder app for execution
async function logSafeTransactionBuilder(calls: ReturnType<typeof apply>) {
    // Make sure to update this every time. 
    const description = "Add Compound V3 and MysoV3"
    const txBuilderJson = exportToSafeTransactionBuilder(await callsPromise, { description })
    const filenameWithoutExtension = path.basename(__filename, path.extname(__filename))
    const filePath = `${__dirname}/json/txBuilder-${filenameWithoutExtension}.json`

    // Create directory if it doesn't exist
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    
    // Write the file
    await fs.writeFile(filePath, JSON.stringify(txBuilderJson, null, 2))
    console.log(`File written successfully to ${filePath}`)
}

logSafeTransactionBuilder(callsPromise)
