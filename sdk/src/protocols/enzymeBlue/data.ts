import { EnzymeBlueVaultData } from "./types";

export const enzymeBlueVaults: Record<`0x${string}`, EnzymeBlueVaultData> = {
    '0x684ab039b51d1f0d1711e8f643ce12bab3234a9f' : {
        vaultAddress: '0x684ab039b51d1f0d1711e8f643ce12bab3234a9f',
        comptrollerAddress: '0x64dC11FE1083899852E9Ab7d231113b3aEc7dea5',
        denominationAsset: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
        name: 'Gitcoin Stables Vault'
    },
    '0x39dd8968b472031ca74b1c68ee4dbf58d4982227': {
        vaultAddress: '0x39dd8968b472031ca74b1c68ee4dbf58d4982227',
        comptrollerAddress: '0x32A6b94a9eD4956d9C1918E8C18677821374b86c',
        denominationAsset: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2',
        name: 'Gitcoin Eth Vault'
    },
    '0x0f41351921ede8e61071f48fed253d96760720dd': {
        vaultAddress: '0x0f41351921ede8e61071f48fed253d96760720dd',
        comptrollerAddress: '0xcAa917a00D6Cd4C847f6b07B9845bAb76F164a41',
        denominationAsset: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
        name: 'Avantgarde DeFi Yield Vault'
    }
} 