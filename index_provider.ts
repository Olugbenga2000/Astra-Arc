import { AppKit } from "@circle-fin/app-kit";
import { createViemAdapterFromProvider } from "@circle-fin/adapter-viem-v2";
import type { EIP1193Provider } from "viem";
import type { SendParams } from "@circle-fin/app-kit";
import {BridgeChain } from '@circle-fin/bridge-kit'
import { inspect } from "node:util";


declare global {
  interface Window {
    ethereum?: EIP1193Provider;
  }
}


const kit = new AppKit();

const sendTokens = async (chain: BridgeChain, recipientAddress: string, amount: string, token: string): Promise<void> => {
  // Check if running in browser environment
  if (typeof window === 'undefined') {
    throw new Error("This code must be run in a browser environment");
  }

  // Check if wallet provider is available
  if (!window.ethereum) {
    throw new Error("No wallet provider found");
  }

  const adapter = await createViemAdapterFromProvider({
    provider: window.ethereum!,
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