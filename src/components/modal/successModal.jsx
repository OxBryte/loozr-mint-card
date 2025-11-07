import { Box, VStack, Image, Button } from '@chakra-ui/react'
import { PiCheckCircleThin } from 'react-icons/pi'
import { Link, useLocation } from 'react-router-dom'
import { getTransactionDetails } from '../../utils/near'
import { useEffect, useState } from 'react';

export default function SuccessModal() {

    const [details, setDetails] = useState('')

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const transactionHash = queryParams.get('transactionHashes');

    const fetchTransactionDetails = async () => {
        try {
            if (!transactionHash) {
                console.error('Transaction hash not found in URL.');
                return;
            }

            const transactionDetails = await getTransactionDetails(transactionHash);
            console.log('Transaction Details:', transactionDetails);
            setDetails(transactionDetails)

        } catch (error) {
            console.error('Error fetching transaction details:', error.message);
        }
    };

    const { tier } = details;

    useEffect(() => {
        fetchTransactionDetails();
    }, [transactionHash]);

    return (
        <Box w='420px' p='30px' bg='brand.200' rounded='25px'>
            <VStack w='full' align='center' gap='15px'>
                <Box color='green.500'>
                    <PiCheckCircleThin size={100} />
                </Box>
                <Box fontWeight='600' gap='5px' fontSize='14px' textAlign='center'>Congratulations <br /> You Successfullly Bought Card <br /> of {tier === 1 && 'HARMONY' || tier === 2 && 'MELODY' || tier === 3 && 'SYMPHONY' || tier === 4 && 'RHYTHM'} <Box as='span' color='#536079'> #TIER {tier}</Box> NFT!</Box>
                <Image w='140px' rounded={'16px'} src={
                    tier === 1 && '/tier1.gif' ||
                    tier === 2 && '/tier2.gif' ||
                    tier === 3 && '/tier3.gif' ||
                    tier === 4 && '/tier4.gif'
                } alt='' />
                <Button as='a' href='https://wallet.testnet.near.org/?tab=collectibles' target='_blank' color='white' px='25px' justify='center' py='16px' rounded='full' w='fit-content' bgGradient='linear(to-l, #8369F4, #F039E2 )' h='fit-content' fontSize={['12px', '']} _hover={{ bg: 'brand.300' }}>VIEW ITEM ON YOUR NEAR WALLET</Button>
                <Link to='/leaderboard'>
                    <Button color='white' px='25px' justify='center' py='16px' rounded='full' w='fit-content' bg='none' h='fit-content' fontSize={['12px', '']} _hover={{ bg: 'brand.300' }}>View Leaderboard</Button>
                </Link>
            </VStack>
        </Box>
    )
}
