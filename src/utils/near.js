import { Buffer } from "buffer";
import { providers } from "near-api-js";
import { CONTRACT_NAME } from "./constants";
import { getEnvConfig } from "../config/env";

const nearConfig = getEnvConfig(process.env.NODE_ENV || "development");

export async function getTransactionDetails(transactionHash, accountId = CONTRACT_NAME) {
  try {
    const provider = new providers.JsonRpcProvider({ url: nearConfig.nodeUrl });
    const status = await provider.txStatus(transactionHash, accountId);
    if (status && status.transaction && status.transaction.actions) {
      const actions = status.transaction.actions;

        const decodedData = Buffer.from(actions[0].FunctionCall.args, 'base64').toString('utf-8');
        const jsonData = JSON.parse(decodedData);

        return jsonData;
    } else {
      throw new Error('Transaction details not found.');
    }
  } catch (error) {
    throw new Error(`Error fetching transaction details: ${error.message}`);
  }
}