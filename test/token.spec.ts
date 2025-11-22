import { after, before, beforeEach, describe, it } from "node:test";

import { network, } from "hardhat"
import { NetworkConnection } from "hardhat/types/network";
// import { transfer } from "ponder:schema"
// import { db } from "ponder:api"

describe("Transfer", () => {
  let server: NetworkConnection;

  beforeEach(async () => {
    server = await network.connect() // It resets the blockchain state
  })

  it("should create a transfer", async () => {
    // const actual = await db.query.transfer.findFirst({
    //   where: eq(transfer.txHash, "0x123"),
    // })
  })

  after(async () => {
    await server.close()
  })
})

