import {allow, apply, exportToSafeTransactionBuilder} from '../eth'
import { encodeBytes32String } from '..'
import * as fs from 'fs/promises'
import * as path from 'path'
import { fileURLToPath } from 'url'

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const gtc = "0xDe30da39c46104798bB5aA3fe8B9e0e1F348163F"

const permissions = [
   // Allowances for Enzyme Blue Vaults (Avantgarde DeFi Yield Vault)
  allow.enzymeBlue.deposit({vaults: ["0x0f41351921ede8e61071f48fed253d96760720dd"]}),


    // Take quotes on Myso with GTC .
    allow.myso.takeQuote({underlyingTokens: [gtc]})
  
] 

// Calculates the calls for patching the current role configuration to the new permissions.
const ROLES_MOD = "0x6d00F1F6448dbB1072bDAaC11EB1D4B68a50508e"
const roleKey = encodeBytes32String('gitcoin-treasury')
const callsPromise = apply(roleKey, permissions, {
  address: ROLES_MOD,
  mode: 'extend', // keep the current permissions and add the new ones
  log: console.debug
})

// Log the JSON that can be uploaded to the Safe Transaction Builder app for execution
async function logSafeTransactionBuilder(calls: ReturnType<typeof apply>) {
    // Make sure to update this every time. 
    const description = "Add Enzyme Blue and MysoV3"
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
