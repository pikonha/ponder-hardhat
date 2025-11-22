import { after, beforeEach, describe, it } from "node:test";

import { network, } from "hardhat"
import { NetworkConnection } from "hardhat/types/network";
import {
  Address,
  parseUnits,
  TestClient,
  WalletClient
} from "viem";
import { waitForTransactionReceipt, writeContract } from "viem/actions";

import { TokenAbi } from "../abis/token";

describe("Transfer", () => {
  let server: NetworkConnection;
  let client: TestClient;

  let token: Address = "0xC18360217D8F7Ab5e7c516566761Ea12Ce7F9D72";
  const alex: Address = "0xb8c2C29ee19D8307cb7255e1Cd9CbDE883A267d5"
  const bob: Address = "0x70997970c51812dc3a010c7d01b50e0d17dc79c8"

  beforeEach(async () => {
    server = await network.connect({
      network: "test",
    }) // Resets the blockchain state
    client = await server.viem.getTestClient();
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

    const response = await fetch("http://localhost:42069/graphql", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        query: `
          query Transfer($from: String!, $to: String!, $txHash: String!) {
            transfer(from: $from, to: $to, txHash: $txHash) {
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

    if (!response.ok) {
      const text = await response.text()
      throw new Error(`GraphQL request failed: ${response.status} ${response.statusText} - ${text}`)
    }

    const actual = await response.json()
    console.log({ actual })

    await new Promise((resolve) => setTimeout(resolve, 5 * 60 * 1000));
  })

  after(async () => {
    await server.close()
  })
})

