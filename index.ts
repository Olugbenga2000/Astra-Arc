import { AppKit } from "@circle-fin/app-kit";
import { createViemAdapterFromPrivateKey } from "@circle-fin/adapter-viem-v2";
import type { SendParams } from "@circle-fin/app-kit";
import {BridgeChain } from '@circle-fin/bridge-kit'
import { inspect } from "node:util";

const kit = new AppKit();

const sendTokens = async (chain: BridgeChain, recipientAddress: string, amount: string, token: string): Promise<void> => {
  const adapter = createViemAdapterFromPrivateKey({
    privateKey: process.env.PRIVATE_KEY as string,
  });

  const sendParams: SendParams = {
    from: { adapter, chain: chain },
    to: recipientAddress,
    amount: amount,
    token: token,
  };

  const estimate = await kit.estimateSend(sendParams);
  const result = await kit.send(sendParams);
  console.log(inspect(result, false, null, true));
};

void sendTokens(BridgeChain.Arc_Testnet, process.env.RECIPIENT_ADDRESS as string, "20.00", "USDC");