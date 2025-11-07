import { Box, Flex, Stack, Text, VStack } from "@chakra-ui/react";
import ContainLayout from "../page-layout/container";


export default function Mint() {
  return (
    <Box bg='#8369F4'>
      <ContainLayout>
        <VStack align='left' w='full' py='70px' px='20px'>
          <Text letterSpacing={4.8} className='custom-font' fontSize={['10px', '14px']}>EASY STEPS</Text>
          <Text fontWeight={800} fontSize={['36px', '46px']} >How To Mint?</Text>
          <Stack direction={['column', 'row']} gap={['20px', '100px']} justify='space-between'>
            <Flex align='center' gap='16px'>
              <Text fontSize='74px' fontWeight={800} className='outlineStyle'>1</Text>
              <Text fontSize={18} fontWeight='600' mt='6px'>Connect Your <br /> Wallet</Text>
            </Flex>
            <Flex align='center' gap='16px'>
              <Text fontSize='74px' fontWeight={800} className='outlineStyle'>2</Text>
              <Text fontSize={18} fontWeight='600' mt='6px'>Select Your <br /> NFT Tier</Text>
            </Flex>
            <Flex align='center' gap='16px'>
              <Text fontSize='74px' fontWeight={800} className='outlineStyle'>3</Text>
              <Text fontSize={18} fontWeight='600' mt='6px'>Confirm the <br /> Transaction</Text>
            </Flex>
            <Flex align='center' gap='16px'>
              <Text fontSize='74px' fontWeight={800} className='outlineStyle'>4</Text>
              <Text fontSize={18} fontWeight='600' mt='6px'>Recieve your <br />NFTs</Text>
            </Flex>
          </Stack>
        </VStack>
      </ContainLayout>
    </Box>
  )
}
