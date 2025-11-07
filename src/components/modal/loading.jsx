import {  Spinner, Text, VStack } from '@chakra-ui/react'

export default function Loading() {
    return (
        <>
            <VStack gap='30px' bg='brand.200' p='40px'  w='270px' h='270px' align='center' justify='center' rounded='25px'>
                <Spinner
                    thickness='4px'
                    speed='0.65s'
                    emptyColor='gray.200'
                    color='#8369F4'
                    size='xl'
                />
                {/* <Text color='brand.300'>Claiming NFT...</Text> */}
                <Text color='brand.300'>redirecting...</Text>
            </VStack>
        </>
    )
}
