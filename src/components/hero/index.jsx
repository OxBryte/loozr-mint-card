import { Box, Flex, Heading, Image, Stack, Text, VStack } from '@chakra-ui/react'
import Navbar from '../navbar'
import ContainLayout from '../page-layout/container'
import CountdownTimerMain from '../countdown/countdownMain'
import { FiArrowDownLeft } from 'react-icons/fi'


export default function HeroSection() {
    return (
        <>
            <Box minH='65vh' position='relative'>
                <Box zIndex='-1000' position='absolute' top={['30%', '45%']} left='12%' opacity='0.04'>
                    <Text fontSize='100px' fontWeight={800} className='outlineStyle' >AR NFT AR NFT AR NFT AR NFT</Text>
                </Box>
                <ContainLayout>
                    <Navbar />
                    <Stack direction={['column', 'row']} gap='30px' justify='space-between' h='full' align='center' my='30px' px={['18px','40px']}>
                        <VStack gap='20px' align='left'>
                            <CountdownTimerMain />
                            <Text className='custom-font' fontSize={['10px', '14px']} bgGradient='linear(to-l, #8369F4, #F039E2 )' bgClip='text' fontWeight='500' letterSpacing={4.8}>MINT LIVE - PUBLIC MINT HAPPENING LIVE.</Text>
                            <Heading fontSize={['32px', '58px']} fontWeight='800'>Loozr AR Access <br /> Card Collection.</Heading>
                            <Flex gap={['20px','40px']} justify='space-between' flexDirection={['column', 'row']}>
                                <Box as='a' href='#collection' scrollBehavior='smooth' px={[ '16px', '30px']} py='12px' fontWeight={600} rounded='full' cursor='pointer' bgGradient='linear(to-l, #8369F4, #F039E2 )' w='fit-content' h='fit-content' fontSize={['12px', '']}>View collection</Box>
                                <Text color='#9EAAC0' w={['' ,'240px']} fontSize={['14px' ,'14px']}>Be an Early Backer and own a limited Loozr AR Access Card NFT for exclusive access, rewards & privileges in the Loozr ecosystem.</Text>
                            </Flex>
                        </VStack>
                        <VStack>
                            <Box w={['360px', '400px']} position='relative'>
                                <Image src='./loozr-gif.gif' alt='' />
                                <Box w='130px' position='absolute' top='66%' left='1-%'>
                                    <Box position='relative' className='rotating-text'>
                                        <Image src='./text_spinner.svg' alt='' />
                                    </Box>
                                    <Box position='absolute' color='brand.100' left='39%' top='39%'>
                                        <FiArrowDownLeft size={30} />
                                    </Box>
                                </Box>
                            </Box>
                        </VStack>
                    </Stack>
                </ContainLayout>
            </Box >
        </>
    )
}
