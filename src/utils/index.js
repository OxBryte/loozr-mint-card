import { artworksData } from "./constants"; 

export const tokenId = (tireId, accountId) => {
  const currentTimeStamp = Date.parse(new Date()) / 1000;
  const tokenId = `${accountId}-${tireId}-${currentTimeStamp}`;
  return tokenId;
}

export const calculatePercentage = (valOne, valTwo) => {
  if (valTwo > valOne) {
    throw new Error('Right operand cannot be greater than left operand');
  }

  const percentage = (valTwo / valOne) * 100;
  return percentage.toFixed(2);
}

const getPriceFromArtName = (artName) => {
  const artwork = artworksData.find((element) => element.name === artName);

  if (!artwork){
    return 0;
  }

  return artwork.price;
}

export const transformHoldersArray = (inputArray) => {
  const transformedArray = [];

  for (const item of inputArray) {
    const transformedItem = {
      holder: item.owner_id,
      tier: item.metadata.title,
      tierDescription: item.metadata.description,
      artwork: item.metadata.media,
      amount: getPriceFromArtName(item.metadata.title),
    };

    transformedArray.push(transformedItem);
  }

  return transformedArray;
}