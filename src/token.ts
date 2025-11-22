import { ponder } from "ponder:registry";
import { transfer } from "ponder:schema";
import { getAddress } from "viem";

ponder.on("Token:Transfer", async ({ event, context }) => {
  await context.db.insert(transfer).values({
    txHash: event.transaction.hash,
    from: getAddress(event.args.from),
    to: getAddress(event.args.to),
    amount: event.args.value,
  });
});
