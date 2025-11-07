import { utils } from "near-api-js";

export const CONTRACT_NAME = "nft_lzr.near";

export const artworksData = [
  {
    tier: 1,
    name: 'Harmony',
    image: '/tier1.gif',
    percentage: 0,
    amountClaimed: 0,
    totalCopies: 10888,
    priceInNear: 4.00,
    priceInEth: utils.format.parseNearAmount("4"),
  },
  {
    tier: 2,
    name: 'Melody',
    image: '/tier2.gif',
    percentage: 0,
    amountClaimed: 0,
    totalCopies: 4888,
    priceInNear: 11.20,
    priceInEth: utils.format.parseNearAmount("11.20"),
  },
  {
    tier: 3,
    name: 'Symphony',
    image: '/tier3.gif',
    percentage: 0,
    amountClaimed: 0,
    totalCopies: 2888,
    priceInNear: 23.10,
    priceInEth: utils.format.parseNearAmount("23.10"),
  },
  {
    tier: 4,
    name: 'Rhythm',
    image: '/tier4.gif',
    percentage: 0,
    amountClaimed: 0,
    totalCopies: 160,
    priceInNear: 196.00,
    priceInEth: utils.format.parseNearAmount("196.00"),
  },
]