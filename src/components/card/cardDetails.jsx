import { Box, VStack, Text, Flex, Image, Stack, SimpleGrid, useToast } from '@chakra-ui/react'
import ContainLayout from '../page-layout/container'
import CountdownTimer from '../countdown/countDown'
import { IoCheckmarkSharp } from 'react-icons/io5'
import { HiOutlineXMark } from 'react-icons/hi2'
import Navbar from '../navbar'
import { useEffect, useState } from 'react'
import CardModal from '../modal/cardmodal'
import Loading from '../modal/loading'
import SuccessModal from '../modal/successModal'
import { useLocation, useParams } from 'react-router-dom'
import Progress from '../progress'
import PriceLogic from '../priceLogic'
import { useWalletContext } from "../../context/WalletContext";
import { useWalletSelector } from "../../context/WalletSelectorContext";

export default function CardDetails() {
  const { modal } = useWalletSelector();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const targetQueryParam = 'transactionHashes';
  const hasQueryParam = queryParams.has(targetQueryParam);

  const { artworks, account } = useWalletContext();

  const [process, setProcess] = useState(false)
  const [done, setDone] = useState(false)
  const [dialog, setModal] = useState(false)
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const toast = useToast()


  const { tier } = useParams();
  const [nft, setNft] = useState(null);

  useEffect(() => {

    // Set the target time for enabling the button this


    // Set the target time for enabling the button
    const targetTime = new Date('2023-10-27 9:00:00 UTC').getTime();


    const interval = setInterval(() => {
      const currentTime = new Date().getTime();
      if (currentTime >= targetTime) {
        setIsButtonDisabled(false);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);


  const handleSignIn = () => {
    modal.show();
  };

  useEffect(() => {
    let nft = artworks.find((nft) => nft.tier === parseInt(tier));

    if (nft) {
      setNft(nft);
    }
  }, [tier]);

  if (hasQueryParam) {
    setTimeout(() => {
      toast({
        title: "Your Mint was Successful.",
        description: "You will be redirected to a leaderboard.",
        status: "success",
        duration: 5000, // Display the toast for 5 seconds
        isClosable: true,
      });
    }, 0);
    setTimeout(() => {
      window.location.href = `/success?${queryParams}`;
    }, 3000);
  }

  return (
    <Box position="relative">
      <ContainLayout>
        <Navbar />
        {nft ? (
          <Stack
            direction={["column", "row"]}
            gap={["20px", "100px"]}
            align={["center", "flex-start"]}
            justify="center"
            my="70px"
          >
            <VStack p="10px" align="left" gap="20px" w="280px">
              <Flex
                fontSize="18px"
                fontWeight="700"
                gap="5px"
                textTransform="uppercase"
              >
                CARD OF {nft.name} <Box color="brand.300"> #TIER{nft.tier}</Box>
              </Flex>
              <Progress percentage={nft.percentage} />
              <Flex justify="space-between" align="center">
                <Text>{nft.percentage}%</Text>
                <Flex>
                  {nft.amountClaimed}
                  <Box color="brand.300">/{nft.totalCopies} claimed</Box>
                </Flex>
              </Flex>
              <Flex gap="10px" w="full" justify="space-between">
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
                <Box bg="brand.300" w="4px" h="1px" rounded="full" />
              </Flex>
              <Box rounded="20px" overflow="hidden">
                <Image w="280px" src={nft.image} alt="" />
              </Box>
            </VStack>
            <VStack gap="20px" align="left">
              <VStack w="full" align="left" gap="0">
                <Text color="brand.300" fontWeight="500">
                  Price
                </Text>
                <PriceLogic nft={nft} />
              </VStack>
              <Box
                onClick={!isButtonDisabled ? () => (account ? setModal(true) : handleSignIn()) : undefined}
                px="40px"
                py="12px"
                fontWeight={600}
                rounded="full"
                cursor="pointer"
                bg={account ? "" : "brand.300"}
                bgGradient={account && "linear(to-l, #8369F4, #F039E2)"}
                _hover={{ bg: "brand.200" }}
                w="fit-content"
                h="fit-content"
                fontSize={["14px", ""]}
                isDisabled={isButtonDisabled}
                _disabled={{ cursor: "not-allowed", opacity: "0.6" }}
              >
                {account ? "CLAIM NOW" : "Connect wallet"}
              </Box>
              <VStack align="left">
                <Text fontWeight={600}>Public Mint Starts:</Text>
                <CountdownTimer />
              </VStack>
              <VStack align="left" gap="24px">
                <Text
                  className="custom-font"
                  fontSize={["12px", "14px"]}
                  bgGradient="linear(to-l, #8369F4, #F039E2 )"
                  bgClip="text"
                  fontWeight="500"
                  letterSpacing={4.8}
                >
                  COLLECTION BENEFITS
                </Text>
                {(nft.tier === 1 && (
                  <VStack align="left" gap="20px">
                    <SimpleGrid columns={[1, 2]} gap="20px" align="top">
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Flex gap="8px">
                          <Image
                            src='/tier1.gif'
                            w={5}
                          />
                          4.00 (NFT Price)
                        </Flex>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Text>Card of {nft.name} (Access Card NFT)</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Text>80LZR Seed Tokens Bought </Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Text>Confirmed Airdrop</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Text>LoozrFam Role (Special Roles)</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Text>Exclusive Platform Ownership</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="green.500">
                          <IoCheckmarkSharp size={16} />
                        </Box>
                        <Text>Active Governance Participation</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="red.500">
                          <HiOutlineXMark size={16} />
                        </Box>
                        <Text>Loozr DAO Council Membership</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="red.500">
                          <HiOutlineXMark size={16} />
                        </Box>
                        <Text>Every 4 Month Token Drop (48 months)</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="red.500">
                          <HiOutlineXMark size={16} />
                        </Box>
                        <Text>Verified Badge</Text>
                      </Flex>
                      <Flex
                        w="258px"
                        bg="brand.200"
                        align="center"
                        gap="20px"
                        rounded="14px"
                        px="18px"
                        py="16px"
                      >
                        <Box color="red.500">
                          <HiOutlineXMark size={16} />
                        </Box>
                        <Text>Loozr AR Metaverse Access</Text>
                      </Flex>
                    </SimpleGrid>
                  </VStack>
                )) ||
                  (nft.tier === 2 && (
                    <VStack align="left" gap="20px">
                      <SimpleGrid columns={[1, 2]} gap="20px" align="top">
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Flex gap="8px">
                            <Image
                              src='/tier2.gif'
                              w={5}
                            />
                            11.20 (NFT Price)
                          </Flex>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Card of {nft.name} (Access Card NFT)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>240LZR Seed Tokens Bought </Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Confirmed Airdrop</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Buidler Role (Special Roles)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Exclusive Platform Ownership</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Active Governance Participation</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Loozr DAO Council Membership</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="red.500">
                            <HiOutlineXMark size={16} />
                          </Box>
                          <Text>Every 4 Month Token Drop (48 months)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="red.500">
                            <HiOutlineXMark size={16} />
                          </Box>
                          <Text>Verified Badge</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="red.500">
                            <HiOutlineXMark size={16} />
                          </Box>
                          <Text>Loozr AR Metaverse Access</Text>
                        </Flex>
                      </SimpleGrid>
                    </VStack>
                  )) ||
                  (nft.tier === 3 && (
                    <VStack align="left" gap="20px">
                      <SimpleGrid columns={[1, 2]} gap="20px" align="top">
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Flex gap="8px">
                            <Image
                              src='/tier3.gif'
                              w={5}
                            />
                            23.10 (NFT Price)
                          </Flex>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Card of {nft.name} (Access Card NFT)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>500LZR Seed Tokens Bought </Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Confirmed Airdrop</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Buidler Role (Special Roles)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Exclusive Platform Ownership</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Active Governance Participation</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Loozr DAO Council Membership</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Every 4 Month Token Drop (48 months)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Verified Badge</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="red.500">
                            <HiOutlineXMark size={16} />
                          </Box>
                          <Text>Loozr AR Metaverse Access</Text>
                        </Flex>
                      </SimpleGrid>
                    </VStack>
                  )) ||
                  (nft.tier === 4 && (
                    <VStack align="left" gap="20px">
                      <SimpleGrid columns={[1, 2]} gap="20px" align="top">
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Flex gap="8px">
                            <Image
                              src='/tier4.gif'
                              w={5}
                            />
                            196.00 (NFT Price)
                          </Flex>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Card of {nft.name} (Access Card NFT)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>4,000LZR Seed Tokens Bought </Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Confirmed Airdrop</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>OG Role (Special Roles)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Exclusive Platform Ownership</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Active Governance Participation</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Loozr DAO Council Membership</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Every 4 Month Token Drop (48 months)</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Verified Badge</Text>
                        </Flex>
                        <Flex
                          w="258px"
                          bg="brand.200"
                          align="center"
                          gap="20px"
                          rounded="14px"
                          px="18px"
                          py="16px"
                        >
                          <Box color="green.500">
                            <IoCheckmarkSharp size={16} />
                          </Box>
                          <Text>Loozr AR Metaverse Access</Text>
                        </Flex>
                      </SimpleGrid>
                    </VStack>
                  ))}
              </VStack>
            </VStack>
          </Stack>
        ) : (
          <Flex
            w="full"
            h="50vh"
            color="brand.300"
            align="center"
            justify="center"
          >
            Invalid URL
          </Flex>
        )}
      </ContainLayout>
      {dialog && (
        <>
          <Flex
            align="center"
            justify="center"
            position="fixed"
            top="0"
            left="0"
            backdropFilter="blur(20px)"
            w="100%"
            h="100vh"
            overflow="hidden"
          >
            {(!process && (
              <Box
                w="100%"
                h="100%"
                position="fixed"
                overflow="hidden"
                onClick={() => setModal(false)}
                zIndex={-1}
              />
            )) ||
              (done && (
                <Box
                  w="100%"
                  h="100%"
                  position="fixed"
                  overflow="hidden"
                  onClick={() => setModal(false)}
                  zIndex={-1}
                />
              ))}
            {process ? (
              // <><Loading /></>
              <>{done ? <SuccessModal nft={nft} /> : <Loading />}</>
            ) : (
              <CardModal
                nft={nft}
                setProcess={setProcess}
                hasQueryParam={hasQueryParam}
              />
            )}
          </Flex>
        </>
      )}
    </Box>
  );
}
