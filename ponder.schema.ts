import { Address, Hash } from "viem";
import { onchainTable, primaryKey } from "ponder";

export const transfer = onchainTable("transfer", (t) => ({
  txHash: t.text().$type<Hash>().notNull(),
  from: t.text().$type<Address>().notNull(),
  to: t.text().$type<Address>().notNull(),
  amount: t.bigint().notNull(),
}), (table) => ({
  pk: primaryKey({ columns: [table.txHash, table.from, table.to] })
}));
