import { Box, Image, VStack, Flex, Text, Button } from '@chakra-ui/react'
import { useState } from 'react'
import { Link } from 'react-router-dom';
import Progress from '../progress'
import PriceLogic from '../priceLogic';

export default function SingleCard({ card }) {

    const [coordinates, setCoordinates] = useState(false);

    const handleMouseIn = () => {
        setCoordinates(true);
    };
    const handleMouseOut = () => {
        setCoordinates(false);
    };

    return (
      <Box onMouseEnter={handleMouseIn} onMouseLeave={handleMouseOut}>
        <VStack p="10px" align="left" gap="20px" maxW="276px">
          <Link to={`/nft/${card.tier}`}>
            <Box
              rounded="20px"
              overflow="hidden"
              _hover={{ transform: "scale(1.03)" }}
            >
              <Image w="240px" src={card.image} alt="" />
            </Box>
          </Link>
          <Flex
            fontSize="16px"
            fontWeight="700"
            gap="5px"
            textTransform="uppercase"
          >
            CARD OF {card.name} <Box color="brand.300"> #TIER{card.tier}</Box>
          </Flex>
          <Progress percentage={card.percentage} />
          <Flex justify="space-between" align="center" fontSize="14.5px">
            <Text>{card.percentage}%</Text>
            <Flex>
              {card.amountClaimed}
              <Box color="brand.300">/{card.totalCopies} claimed</Box>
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
          <VStack w="full" align="left" gap="0">
            <Text color="brand.300" fontWeight="500" fontSize="14.5px">
              Price
            </Text>
            <PriceLogic nft={card} />
          </VStack>
          <Box display={["block", "none"]}>
            <Link to={`/nft/${card.tier}`}>
              <Button
                color="white"
                px="25px"
                w="full"
                justify="center"
                py="16px"
                rounded="full"
                bgGradient="linear(to-l, #8369F4, #F039E2 )"
                h="fit-content"
                fontSize={["12px", ""]}
                _hover={{ bg: "brand.300" }}
              >
                CLAIM NOW
              </Button>
            </Link>
          </Box>
          {coordinates && (
            <Box display={["none", "Block"]}>
              <Link to={`/nft/${card.tier}`}>
                <Button
                  color="white"
                  px="25px"
                  w="full"
                  justify="center"
                  py="16px"
                  rounded="full"
                  bgGradient="linear(to-l, #8369F4, #F039E2 )"
                  h="fit-content"
                  fontSize={["12px", ""]}
                  _hover={{ bg: "brand.300" }}
                >
                  CLAIM NOW
                </Button>
              </Link>
            </Box>
          )}
        </VStack>
      </Box>
    );
}
