import { Box } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import '../../../src/App.css'


export default function Footer() {
    return (
        <>
            <Box as='footer' className=" w-full txty !bg-[#11151D] relative px-6 lg:px-20 z-30 pb-0">
                <Box className=" w-full grid grid-cols-1 lg:grid-cols-4 gap-12 pb-4 !pt-12" >
                    <Box className=" w-full " >
                        <Link to="/" className="logo ">
                            <img className="logo-light md:w-auto w-[40%] md:h-10 " src='./loozr_logo.svg' alt="Home" />
                        </Link>
                        <p className=" font-medium mt-6 text-base txt text-[#536079] tracking-[0.4px]  " >Social music streaming and DeFi platform for creators and music lovers. </p>
                    </Box>
                    <Box className=" w-full flex flex-col lg:items-start  " >
                        <p className=" font-bold text-white text-lg lg:h-10 " >Product</p>
                        <Box className=" font-medium mt-3 lg:mt-6  text-base txt text-[#536079]  " >
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/loozr-products/music-fi" className=" font-medium  text-base txt text-[#536079]  " >MusicFi</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/loozr-products/social-fi" className=" font-medium  text-base txt text-[#536079]  " >SocialFI</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/loozr-products/audio-video-streaming" className=" font-medium  text-base txt text-[#536079]  " >Audio/Video Streaming</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/" className=" font-medium  text-base txt text-[#536079]  " >Music NFT Marketplace</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/loozr-products/loozrverse" className=" font-medium  text-base txt text-[#536079]  " >LOOZRverse</Link>
                            </Box>
                        </Box>
                    </Box>
                    <Box className=" w-full hidden lg:flex flex-col items-start  " >
                        <p className=" font-bold text-white text-lg h-10 " >QUICK LINKS</p>
                        <Box className=" font-medium mt-6 content text-base txt text-[#536079]  " >
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="" to="/login" className=" font-medium content text-base txt text-[#536079]  " >Launch Testnet</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/infrastructure/loozr-ecosystem" className=" font-medium  text-base txt text-[#536079]  " >Loozr Ecosystem</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/infrastructure/loozr-applications" className=" font-medium  text-base txt text-[#536079]  " >Loozr Applications</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/" className=" font-medium  text-base txt text-[#536079]  " >LiteDOC</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/tokenomics" className=" font-medium  text-base txt text-[#536079]  " >Tokenomics</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/roadmap" className=" font-medium  text-base txt text-[#536079]  " >Roadmap</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/team" className=" font-medium  text-base txt text-[#536079]  " >Team</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://docs.loozr.io/frequently-asked-questions" className=" font-medium  text-base txt text-[#536079]  " >FAQ</Link>
                            </Box>
                        </Box>
                    </Box>
                    <Box className=" w-full hidden lg:flex flex-col items-start " >
                        <p className=" font-bold text-white text-lg h-10 " >SOCIALS</p>
                        <Box className=" font-medium mt-6  text-base txt text-[#536079]  " >
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://twitter.com/officialloozr" className=" font-medium  text-base txt text-[#536079]  " > Twitter </Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://discord.gg/loozr" className=" font-medium  text-base txt text-[#536079]  " > Discord  </Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://t.me/officialloozr" className=" font-medium  text-base txt text-[#536079]  " > Telegram</Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://medium.com/@officialloozr" className=" font-medium  text-base txt text-[#536079]  " > Medium </Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://www.instagram.com/officialloozr/" className=" font-medium  text-base txt text-[#536079]  " > Instagram  </Link>
                            </Box>
                            <Box className=" flex items-center mt-2 " >
                                <Box className="w-fit" >
                                    <Box className=" w-1 h-1 rounded-full bg-[#536079] mr-3 " />
                                </Box>
                                <Link target="_blank" to="https://www.tiktok.com/@officialloozr" className=" font-medium  text-base txt text-[#536079]  " > Tiktok</Link>
                            </Box>
                        </Box>
                    </Box>
                </Box>
                <Link to="mailto:mail@loozr.io">
                    <Box className=" flex items-center lg:my-6 lg:mb-[50px] my-4 " >
                        <Box className=" w-8 h-8 rounded-full border border-[#fff] flex justify-center items-center " >
                            <svg className=" my-auto mx-auto " width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.3617 0C11.2557 0 12.1157 0.353333 12.7483 0.987333C13.3817 1.62 13.7357 2.47333 13.7357 3.36667V8.63333C13.7357 10.4933 12.2223 12 10.3617 12H3.77568C1.91501 12 0.402344 10.4933 0.402344 8.63333V3.36667C0.402344 1.50667 1.90834 0 3.77568 0H10.3617ZM11.1157 3.46667C10.9757 3.45933 10.8423 3.50667 10.7417 3.6L7.73568 6C7.34901 6.32067 6.79501 6.32067 6.40234 6L3.40234 3.6C3.19501 3.44667 2.90834 3.46667 2.73568 3.64667C2.55568 3.82667 2.53568 4.11333 2.68834 4.31333L2.77568 4.4L5.80901 6.76667C6.18234 7.06 6.63501 7.22 7.10901 7.22C7.58168 7.22 8.04234 7.06 8.41501 6.76667L11.4223 4.36L11.4757 4.30667C11.635 4.11333 11.635 3.83333 11.4683 3.64C11.3757 3.54067 11.2483 3.48 11.1157 3.46667Z" fill="white" />
                            </svg>
                        </Box>
                        <p className=" font-semibold text-base text-white ml-2 txt " >mail@loozr.io</p>
                    </Box>
                </Link>
                <Box className=" w-full border-t border-[#536079] mt-4 py-8 lg:flex-row flex-col flex lg:justify-between  "  >
                    <p className=" font-medium !text-sm txt text-[#536079]  " >© 2023 Loozr - All Rights Reserved.</p>
                    <Box className=" flex lg:flex-row flex-col lg:mt-0 mt-2 lg:items-start gap-2 lg:gap-5 " >
                        {/* <p className=" font-medium !text-sm txt text-[#536079]  " >Cookie policy</p> */}
                        <p className=" font-medium !text-sm txt text-[#536079]  " >Privacy policy</p>
                        <p className=" font-medium !text-sm txt text-[#536079]  " >Terms of service</p>
                    </Box>
                </Box>
            </Box>
        </>
    )
}
