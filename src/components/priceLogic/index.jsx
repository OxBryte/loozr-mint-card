import { Box, Flex, Image, Spinner, Text } from '@chakra-ui/react'
import { useState } from 'react';

export default function PriceLogic({ nft }) {

    const [calcAmount, setCalcAmount] = useState()
    const apiUrl = 'https://api.coingecko.com/api/v3/simple/price?ids=near&vs_currencies=usd';

    async function getNearTokenPrice() {
        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            const nearPrice = data.near.usd;

            return nearPrice;
        } catch (error) {
            console.error('Error fetching Near token price:', error);
        }
    }

    async function calculateNearAmount(targetPrice) {
        const nearPrice = await getNearTokenPrice();
        if (nearPrice) {
            const nearAmount = targetPrice * nearPrice;
            return nearAmount;
        }
    }

    const targetPrice = nft.priceInNear; // Desired price in USD
    calculateNearAmount(targetPrice)
        .then(nearAmount => {
            // console.log(`To get a price of $${targetPrice}, you will need approximately ${nearAmount.toFixed(2)} NEAR tokens.`);
            setCalcAmount(`${nearAmount.toFixed(2)}`)
        })
        .catch(error => {
            console.error('Error calculating Near token amount:', error);
        });


    return (
        <Box>
            <Flex align='center' gap='10px'>
                <Text fontSize='28px' fontWeight='800'>{nft.priceInNear}</Text>
                <Image src='/near_logo.svg' w={5} />
                <Text color='brand.300'> ≈ {
                    calcAmount ? (
                        <>
                            {calcAmount}
                        </>
                    ) : (
                        <Spinner thickness='2px' speed='0.65s' emptyColor='brand.100' color='brand.700' size='md' />
                    )
                } USD</Text>
            </Flex>
        </Box>
    )
}
