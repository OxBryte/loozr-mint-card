import { Box, Table, Tbody, Tr, Td, Thead, Th, VStack, Heading, Image, Flex } from '@chakra-ui/react'
import ContainLayout from '../page-layout/container'

export default function MemberPerk() {
    return (
        <Box my='100px'>
            <ContainLayout>
                <VStack align='left' gap='45px'>
                    <Heading fontSize={['32px', '40px']}>Membership Perks</Heading>
                    <Box w='full' overflowX={['scroll', 'none']} whiteSpace='nowrap'>
                        <Table variant='none' w={['750px', '100%']} >
                            <Thead>
                                <Tr borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Th fontSize='16px' fontWeight='800' px='0' py='20px'>Benefits</Th>
                                    <Th fontSize='16px' fontWeight='800' px='0' py='20px'>Tier 1</Th>
                                    <Th fontSize='16px' fontWeight='800' px='0' py='20px'>Tier 2</Th>
                                    <Th fontSize='16px' fontWeight='800' px='0' py='20px'>Tier 3</Th>
                                    <Th fontSize='16px' fontWeight='800' px='0' py='20px'>Tier 4</Th>
                                </Tr>
                            </Thead>
                            <Tbody fontWeight={400}>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Access Card NFT</Td>
                                    <Td px='0' py='20px'>Harmony</Td>
                                    <Td px='0' py='20px'>Melody</Td>
                                    <Td px='0' py='20px'>Symphony</Td>
                                    <Td px='0' py='20px'>Rhythm</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Seed Tokens Bought</Td>
                                    <Td px='0' py='20px'>80 LZR</Td>
                                    <Td px='0' py='20px'>240 LZR</Td>
                                    <Td px='0' py='20px'>500 LZR</Td>
                                    <Td px='0' py='20px'>4,000 LZR</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Exclusive Platform Ownership</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>$LZR Confirmed Airdrop</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Special Roles</Td>
                                    <Td px='0' py='20px'>LoozrFam</Td>
                                    <Td px='0' py='20px'>Buidler</Td>
                                    <Td px='0' py='20px'>Degen</Td>
                                    <Td px='0' py='20px'>OG Role</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Active Governance Participation</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Loozr DAO Council Membership</Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Verified Badge</Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Special Monthly Airdrops</Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Loozr AR Metaverse Access</Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'></Td>
                                    <Td px='0' py='20px'>Yes</Td>
                                </Tr>
                                <Tr fontSize='15px' borderBottom='1px' borderBottomColor='whiteAlpha.300'>
                                    <Td px='0' py='20px'>Mint Price</Td>
                                    <Td px='0' py='20px'>
                                        <Flex flexDirection='row' gap='10px' w='fit-content'>
                                            <Image src='/near_logo.svg' w={5} />
                                            4.00
                                        </Flex>
                                    </Td>
                                    <Td px='0' py='20px' display='flex' flexDirection='row' gap='10px' w='fit-content'>
                                        <Image src='/near_logo.svg' w={5} />
                                        11.20
                                    </Td>
                                    <Td px='0' py='20px'>
                                        <Flex flexDirection='row' gap='10px' w='fit-content'>
                                            <Image src='/near_logo.svg' w={5} />
                                            23.10
                                        </Flex>
                                    </Td>
                                    <Td px='0' py='20px'>
                                        <Flex flexDirection='row' gap='10px' w='fit-content'>
                                            <Image src='/near_logo.svg' w={5} />
                                            196.00
                                        </Flex>
                                    </Td>
                                </Tr>
                            </Tbody>
                        </Table>
                    </Box>
                </VStack>
            </ContainLayout>
        </Box>
    )
}
