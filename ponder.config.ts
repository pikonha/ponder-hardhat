import { createConfig, DatabaseConfig } from "ponder";

import { TokenAbi } from "./abis/token";

export default createConfig({
  database: {
    kind: "pglite",
  },
  chains: {
    test: {
      id: 31337,
      rpc: "http://localhost:8545",
      disableCache: true,
    }
  },
  contracts: {
    Token: {
      abi: TokenAbi,
      chain: {
        test: {
          address: "0xC18360217D8F7Ab5e7c516566761Ea12Ce7F9D72",
          startBlock: "latest",
        }
      }
    },
  },
});
