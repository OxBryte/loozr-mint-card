import ContainLayout from '../page-layout/container'
import Navbar from '../navbar'
import { VStack, Text, Box, Heading, Table, Thead, Tr, Th, Td, Tbody, InputGroup, Input, InputLeftElement, Stack, TableContainer } from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'
import { useState } from 'react'
import { useFetchHolders } from "../../hooks/useFetchOnchainData";

export default function Leaderboard() {
  const holders = useFetchHolders();
  const [inputText, setInputText] = useState("");

  const inputHandler = (e) => {
    const lowerCase = e.target.value.toLowerCase();
    setInputText(lowerCase);
  };

  const filteredData = holders.filter((el) => {
    //if no input the return the original
    if (inputText === "") {
      return true;
    }
    //return the item which contains the user input
    else {
      return el.holder.toLowerCase().includes(inputText);
    }
  });

  return (
    <>
      <ContainLayout>
        <Navbar />
        <VStack my="50px" gap="20px">
          <VStack gap="16px" align="left" justify="left" w="full">
            <Text
              className="custom-font"
              fontSize={["10px", "14px"]}
              bgGradient="linear(to-l, #8369F4, #F039E2 )"
              bgClip="text"
              fontWeight="500"
              letterSpacing={4.8}
            >
              LOOZR AR ACCESS CARD NFT
            </Text>
            <Stack
              direction={["column", "row"]}
              align={["left", "center"]}
              gap="20px"
              justify="space-between"
            >
              <Heading fontWeight="800" fontSize={["26px", "38"]}>
                Leaderboard
              </Heading>
              <Box>
                <InputGroup bg="brand.600" rounded="full" color="brand.300">
                  <InputLeftElement>
                    <SearchIcon />
                  </InputLeftElement>
                  <Input
                    type="text"
                    value={inputText}
                    onChange={inputHandler}
                    placeholder="Search holder"
                    _placeholder={{ color: "brand.300" }}
                    border="none"
                    rounded="full"
                    w={["full", "250px"]}
                  />
                </InputGroup>
              </Box>
            </Stack>
          </VStack>
        </VStack>
      </ContainLayout>
      <Box py="50px" bg="brand.200">
        <ContainLayout>
          <VStack align="left" w="full">
            <TableContainer>
              <Table variant="striped" colorScheme="whiteAlpha">
                <Thead>
                  <Tr>
                    <Th isNumeric>#</Th>
                    <Th>NFT Holder</Th>
                    <Th>NFT Tier</Th>
                    <Th>Tier Number</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {filteredData.length === 0 ? (
                    <Tr>
                      <Td colSpan={5} py="30px" textAlign="center">
                        Not found
                      </Td>
                    </Tr>
                  ) : (
                    <>
                      {filteredData.map((item, index) => (
                        <Tr key={index}>
                          <Td isNumeric>{index + 1}</Td>
                          <Td>{item.holder}</Td>
                          <Td>{item.tierDescription}</Td>
                          <Td>TIER {item.tier === 'Harmony' && '1' || item.tier === 'Melody' && '2' || item.tier === 'Symphony' && '3' || item.tier === 'Rhythm' && '4' }</Td>
                        </Tr>
                      ))}
                    </>
                  )}
                </Tbody>
              </Table>
            </TableContainer>
          </VStack>
        </ContainLayout>
      </Box>
    </>
  );
}
