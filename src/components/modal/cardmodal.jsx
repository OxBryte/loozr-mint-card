import "buffer";
import {
  Box,
  Text,
  VStack,
  HStack,
  Image,
  Flex,
  Button,
} from "@chakra-ui/react";
import PriceLogic from "../priceLogic";
import { tokenId } from "../../utils/index";
import { useWalletSelector } from "../../context/WalletSelectorContext";
import { useWalletContext } from "../../context/WalletContext";

export default function CardModal({ setProcess, nft }) {
  const { selector, accountId } = useWalletSelector();
  const { account } = useWalletContext();

  const mintNFT = async (tierId) => {
    const wallet = await selector.wallet();
    setProcess(true);
    try {
      const result = await wallet.signAndSendTransaction({
        signerId: accountId,
        actions: [
          {
            type: "FunctionCall",
            params: {
              methodName: "nft_mint",
              args: {
                tier: tierId,
                token_id: `${tokenId(tierId, accountId)}`,
                receiver_id: accountId,
              },
              gas: 300000000000000,
              deposit: nft.priceInEth,
            },
          },
        ],
      });

      console.log("something happened herere:::::: ", result);

    } catch (err) {
      console.log("Catching errors baby!!! ", err);
    } finally {
      setProcess(false);
    }
  };


  return (
    <Box>
      <VStack
        w={["360px", "420px"]}
        p={["30px", "40px"]}
        gap={["0px", "20px"]}
        bg="brand.200"
        rounded="25px"
      >
        <Text fontSize="24px" textAlign="center" fontWeight="700">
          COLLECT YOUR NFT <br /> BEFORE END
        </Text>
        <Image w="160px" src={nft.image} alt="" />
        <VStack w="full" align="center" gap={["10px", "20px"]}>
          <Flex
            fontSize="18px"
            fontWeight="600"
            gap="5px"
            textTransform="uppercase"
          >
            CARD OF {nft.name} <Box color="#536079"> #TIER{nft.tier}</Box>
          </Flex>
          <HStack w="full" justify="space-between" align="center">
            <Text>Price</Text>
            <PriceLogic nft={nft} />
          </HStack>
          <HStack w="full" justify="space-between" align="center">
            <Text>Claimed</Text>
            <Flex>
              {nft.amountClaimed}
              <Box color="#536079">/{nft.totalCopies} claimed</Box>
            </Flex>
          </HStack>
          <Button
            onClick={() => account && mintNFT(nft.tier)}
            color="white"
            px="25px"
            justify="center"
            py="16px"
            rounded="full"
            w="full"
            bgGradient="linear(to-l, #8369F4, #F039E2 )"
            h="fit-content"
            fontSize={["12px", ""]}
            _hover={{ bg: "brand.300" }}
          >
            {account && "CLAIM NOW"}
          </Button>
        </VStack>
      </VStack>
    </Box>
  );
}
