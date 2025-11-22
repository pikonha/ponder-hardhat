import { after, beforeEach, describe, it } from "node:test";
import assert from "node:assert";

import { network, } from "hardhat"
import { NetworkConnection } from "hardhat/types/network";
import {
  Address,
  getAddress,
  parseUnits,
  TestClient,
  WalletClient
} from "viem";
import { waitForTransactionReceipt, writeContract, getContractEvents } from "viem/actions";

import { TokenAbi } from "../abis/token";

describe("Transfer", () => {
  let server: NetworkConnection;
  let client: WalletClient;

  let token: Address = getAddress("0xC18360217D8F7Ab5e7c516566761Ea12Ce7F9D72")
  const alex: Address = getAddress("0xb8c2C29ee19D8307cb7255e1Cd9CbDE883A267d5")
  const bob: Address = getAddress("0x70997970c51812dc3a010c7d01b50e0d17dc79c8")

  beforeEach(async () => {
    server = await network.connect({
      network: "test",
    }) // Resets the blockchain state
    client = await server.viem.getWalletClient(alex);
  })

  it("should create a transfer", async () => {
    await server.networkHelpers.impersonateAccount(alex);
    const txHash = await writeContract(client, {
      account: alex,
      chain: client.chain,
      address: token,
      abi: TokenAbi,
      functionName: "transfer",
      args: [bob, parseUnits("1", 18)],
    })
    await waitForTransactionReceipt(client, { hash: txHash });

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const response = await fetch("http://localhost:42069/graphql", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        query: `
          query Transfer($txHash: String!, $from: String!, $to: String!) {
            transfer(txHash: $txHash, from: $from, to: $to) {
              amount
              from
              to
              txHash
            }
          }
        `,
        variables: {
          txHash: txHash,
          from: alex,
          to: bob,
        },
      }),
    })

    const actual = await response.json()

    assert.deepStrictEqual(actual?.data, { transfer: { amount: "1000000000000000000", from: alex, to: bob, txHash: txHash } })

  })

  after(async () => {
    await server.close()
  })
})

