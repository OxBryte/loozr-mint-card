import { useState, useEffect } from "react";
import { Buffer } from "buffer";
import { providers } from "near-api-js";
import { artworksData } from "../utils/constants";
import { calculatePercentage, transformHoldersArray } from '../utils/index';
import { getEnvConfig } from "../config/env";

const nearConfig = getEnvConfig(process.env.NODE_ENV || "development");
const provider = new providers.JsonRpcProvider({ url: nearConfig.nodeUrl });

const decodeResponse = (result) => {
  return JSON.parse(Buffer.from(result).toString());
}

export const useFetchArtworksData = () => {
  const [artworks, setArtworks] = useState([...artworksData]);

  useEffect(() => {
    const loadMetaData = async () => {
      try {
        const updatedArtworks = await Promise.all(
          artworksData.map(async (artwork) => {
            const res = await provider
              .query({
                request_type: "call_function",
                finality: "final",
                account_id: nearConfig.contractName,
                method_name: "nft_tier_metadata",
                args_base64: btoa(`{"tier": ${artwork.tier}}`)
              })
            const metadata = decodeResponse(res.result);

            const res2 = await provider
              .query({
                request_type: "call_function",
                finality: "final",
                account_id: nearConfig.contractName,
                method_name: "nft_tier_supply",
                args_base64: btoa(`{"tier": ${artwork.tier}}`)
              })

            const tierSupply = decodeResponse(res2.result)

            const percentageBought = calculatePercentage(metadata.copies, tierSupply);

            return {
              ...artwork,
              copies: metadata.copies,
              amountClaimed: tierSupply,
              percentage: percentageBought,
              totalCopies: metadata.copies,
            };
          })
        );

        setArtworks(updatedArtworks);
      } catch (err) {
        console.log("Error: ", err);
      }
    };

    loadMetaData();
  }, []);

  return artworks;
}

export const useFetchHolders = () => {
  const [holders, setHolders] = useState([]);

  useEffect(() => {
    const loadOnChainData = async () => {
      try {
        const result = await provider
          .query({
            request_type: "call_function",
            finality: "final",
            account_id: nearConfig.contractName,
            method_name: "nft_tokens",
            args_base64: btoa("{}")
          })
        const holders = decodeResponse(result.result);

        setHolders(transformHoldersArray(holders));
      } catch (err) {
        console.log(err);
      }
    };

    loadOnChainData();
  }, []);

  return holders;
}