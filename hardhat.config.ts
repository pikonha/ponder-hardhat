import { defineConfig } from "hardhat/config";
import hardhatNodeTestRunner from "@nomicfoundation/hardhat-node-test-runner";

export default defineConfig({
  plugins: [
    hardhatNodeTestRunner
  ],
  solidity: {
    version: "0.8.28",
  },
  networks: {
    test: {
      type: "edr-simulated",
      mining: {
        interval: 2000,
      },
      forking: {
        url: "https://ethereum-mainnet.core.chainstack.com/8e1f370a43c98263dd585122b7aa3445",
      }
    }
  }
});
