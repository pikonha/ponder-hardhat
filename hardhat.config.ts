import { defineConfig } from "hardhat/config";
import hardhatNodeTestRunner from "@nomicfoundation/hardhat-node-test-runner";
import hardhatToolboxViem from "@nomicfoundation/hardhat-toolbox-viem";
import hardhatNetworkHelpers from "@nomicfoundation/hardhat-network-helpers";

export default defineConfig({
  plugins: [
    hardhatNodeTestRunner,
    hardhatToolboxViem,
    hardhatNetworkHelpers
  ],
  solidity: {
    version: "0.8.28",
  },
  networks: {
    test: {
      url: "http://localhost:8545",
      type: "http",

      // type: "edr-simulated",
      // mining: {
      //   interval: 2000,
      // },
      // forking: {
      //   url: "https://ethereum-mainnet.core.chainstack.com/8e1f370a43c98263dd585122b7aa3445",
      // }
    }
  }
});
