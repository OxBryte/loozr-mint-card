import { Box, Heading, Stack, Text, VStack, Accordion, AccordionIcon, AccordionPanel, AccordionButton, AccordionItem } from '@chakra-ui/react'
import ContainLayout from '../page-layout/container'

export default function Faqs() {
    return (
        <Box my='100px'>
            <ContainLayout>
                <VStack gap='70px'>
                    <VStack position='relative' w='full'>
                        {/* <Box position='absolute' top={['-8', '-16']} left={['9%', '30%']} opacity='0.04'>
                            <Text fontSize={['42px', '90px']} fontWeight={800} className='outlineStyle'>ANSWER</Text>
                        </Box> */}
                        <Text className='custom-font' fontSize={['10px', '18px']} bgGradient='linear(to-l, #8369F4, #F039E2 )' bgClip='text' fontWeight='500' letterSpacing={5.8}>NEED HELP WITH ANSWERS?</Text>
                        <Heading fontWeight={700} fontSize={['32px', '48px']} className='custom-font' >FREQUENTLY ASKED!</Heading>
                    </VStack>
                    <Stack direction={['column', 'row']} justify='space-between' gap='50px' align={['center', 'flex-start']} w='full'>
                        <Text w={['300px', '500px']}>
                            Haven&apos;t found what you&apos;re looking for? Try emailing <Box as='span' bgGradient='linear(to-l, #8369F4, #F039E2 )' bgClip='text'>support@loozr.io</Box> — we&apos;re here to help.
                        </Text>

                        <Accordion defaultIndex={[0]} w={['335px', '540px']}>
                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            What is the Loozr AR Access Card NFT collection?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    The Loozr AR Access Card NFT collection represents the initial release of our immersive real-world augmented reality LOOZRverse ecosystem. These unique NFTs grant early backers ownership and investment opportunities in Loozr, a community-driven social music streaming and DeFi platform for creators and music enthusiasts.
                                </AccordionPanel>
                            </AccordionItem>

                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            Why has Loozr chosen to crowdfund its Seed Round through NFTs?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    Loozr has decided to embrace community participation by crowdfunding its Seed Round through NFTs to involve and empower our early backers. This approach allows us to offer complete ownership and early investment opportunities to the community, fostering a more inclusive and decentralized platform.
                                </AccordionPanel>
                            </AccordionItem>
                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            What benefits do Loozr AR Access Card NFT holders enjoy?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    As an early backer and holder of the Loozr AR Access Card NFT, you will receive a confirmed airdrop, active participation in Loozr&apos;s governance and decision-making processes (based on the NFT tier you possess), and a range of exciting rewards and earnings. These perks are designed to recognize and reward our early supporters.
                                </AccordionPanel>
                            </AccordionItem>
                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            How is Loozr approaching project support from early backers?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    Loozr upholds fundamental principles when seeking project support from early backers. These principles include demonstrating a long-term perspective, contributing value to the project and network, ensuring transparency in funding rounds, and preventing the concentration of stake in a single entity to avoid undue control. These measures lay the groundwork for the success of the Loozr platform.
                                </AccordionPanel>
                            </AccordionItem>
                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            What makes Loozr different from other music streaming platforms?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    Loozr stands out for its community-driven approach, where the community actively participates in the platform&apos;s governance and development. The use of blockchain technology ensures transparency and fair revenue distribution, benefitting both creators and fans.
                                </AccordionPanel>
                            </AccordionItem>
                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            Will the Loozr AR Access Card NFT collection have limited availability?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    Yes, the Loozr AR Access Card NFT collection will have limited availability during the Genesis Release. Early backers should secure their NFTs during this period to ensure their participation and exclusive benefits.
                                </AccordionPanel>
                            </AccordionItem>
                            <AccordionItem py='20px' borderTop='none' borderBottom='1px' borderBottomColor='brand.300'>
                                <h2>
                                    <AccordionButton px='0px' mx='0'>
                                        <Box as="span" flex='1' textAlign='left' fontSize='18px' fontWeight='700'>
                                            How can I stay updated on Loozr&apos;s progress and developments?
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel px='0px' mx='0' pb={4} color='brand.500' fontWeight={300} lineHeight='1.8'>
                                    You can follow Loozr&apos;s official social media channels, join the community forums, and subscribe to our newsletter for regular updates, announcements, and insights into our journey towards revolutionizing the music and creator industry.
                                </AccordionPanel>
                            </AccordionItem>
                        </Accordion>
                    </Stack>
                </VStack>
            </ContainLayout>
        </Box>
    )
}
