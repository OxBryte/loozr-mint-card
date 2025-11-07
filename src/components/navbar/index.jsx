import { Flex, Image, Box, UnorderedList, ListItem, VStack, Drawer, useDisclosure, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerBody, Menu, MenuButton, MenuList, MenuItem, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { GiHamburgerMenu } from 'react-icons/gi'
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md'
import { Link } from "react-router-dom";
import { useWalletSelector } from "../../context/WalletSelectorContext";
import { useWalletContext } from "../../context/WalletContext";

function Navbar() {
  const { modal, selector, accountId } = useWalletSelector();
  const { account } = useWalletContext();
  const [about, setAbout] = useState(false)
  const [community, setCommunity] = useState(false)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [tab, setTab] = useState(false)
  const [tab2, setTab2] = useState(false)
  const [tab3, setTab3] = useState(false)
  const [menuDropdown, setMenuDropdown] = useState(false)
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  useEffect(() => {
    // Set the target time for enabling the button
    const targetTime = new Date('2023-10-27 9:00:00 UTC').getTime();

    const interval = setInterval(() => {
      const currentTime = new Date().getTime();
      if (currentTime >= targetTime) {
        setIsButtonDisabled(false);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSignIn = () => {
    modal.show();
  };

  const handleSignOut = async () => {
    const wallet = await selector.wallet();

    wallet.signOut().catch((err) => {
      console.log("Failed to sign out");
      console.error(err);
    });
  };

  return (
    <Box as="nav" py="12px">
      <Flex align="center" justify="space-between">
        <Box>
          <Link to="/">
            <Image
              width="100px"
              src='/loozr_logo.svg'
              alt="Loozr logo"
            />
          </Link>
        </Box>
        <UnorderedList
          listStyleType="none"
          gap="24px"
          justifyContent="space-between"
          alignItems="center"
          display={{ base: "none", md: "flex" }}
          fontSize="13px"
          fontWeight="500"
          color="white"
        >
          <ListItem>
            <Link to="/">Products</Link>
          </ListItem>
          <ListItem>
            <Link to="/">Ecosystem</Link>
          </ListItem>
          <ListItem>
            <Link to="/">Applications</Link>
          </ListItem>
          <ListItem>
            <Box position="relative">
              <Flex
                onClick={() => {
                  about ? setAbout(false) : setAbout(true);
                }}
                cursor="pointer"
                align="center"
                gap="6px"
              >
                About
                {about ? (
                  <MdKeyboardArrowUp size={15} />
                ) : (
                  <MdKeyboardArrowDown size={15} />
                )}
              </Flex>
              {about && (
                <VStack
                  align="center"
                  gap="0"
                  position="absolute"
                  top="40px"
                  bg="brand.200"
                  color="white"
                  fontSize="12px"
                  fontWeight="600"
                  zIndex="100"
                  w="180px"
                  boxShadow="xl"
                >
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    LiteDoc
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Tokenomics
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Roadmap
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Team
                  </Box>
                </VStack>
              )}
            </Box>
          </ListItem>
          <ListItem cursor="pointer">
            <Link to="/nftdetails">Blog</Link>
          </ListItem>
          <ListItem>
            <Box position="relative">
              <Flex
                onClick={() => {
                  community ? setCommunity(false) : setCommunity(true);
                }}
                cursor="pointer"
                align="center"
                gap="6px"
              >
                Join community
                {community ? (
                  <MdKeyboardArrowUp size={15} />
                ) : (
                  <MdKeyboardArrowDown size={15} />
                )}
              </Flex>
              {community && (
                <VStack
                  align="center"
                  gap="0"
                  position="absolute"
                  top="40px"
                  bg="brand.200"
                  color="white"
                  fontSize="12px"
                  fontWeight="600"
                  zIndex="100"
                  w="180px"
                  boxShadow="xl"
                >
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Join on Twitter
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Join Telegram
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Join Discord
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Join on Instagram
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Follow on Tiktok
                  </Box>
                  <Box
                    w="full"
                    textAlign="center"
                    py="20px"
                    _hover={{
                      borderBottom: "1px",
                      borderBottomColor: "whiteAlpha.300",
                      color: "white",
                    }}
                  >
                    Watch on Youtube
                  </Box>
                </VStack>
              )}
            </Box>
          </ListItem>
          <ListItem>
            <Menu>
              <MenuButton
                px="30px"
                py="12px"
                fontWeight={600}
                rounded="full"
                cursor="pointer"
                bgGradient="linear(to-l, #8369F4, #F039E2 )"
                w="fit-content"
                h="fit-content"
                fontSize={["12px", ""]}
                onClick={!isButtonDisabled ? () => account ? setMenuDropdown(true) : handleSignIn() : undefined}
              >
                {account ? accountId : "Connect wallet"}
              </MenuButton>
              {menuDropdown && (
                <MenuList bg="brand.200" border="none" mt="5px" py="0">
                  <MenuItem
                    as="a"
                    href="/leaderboard"
                    py="10px"
                    px="12px"
                    _hover={{ bg: "brand.300" }}
                  >
                    Leaderboard
                  </MenuItem>
                  <MenuItem
                    py="10px"
                    px="12px"
                    _hover={{ bg: "brand.300" }}
                    onClick={handleSignOut}
                  >
                    Logout
                  </MenuItem>
                </MenuList>
              )}
            </Menu>
          </ListItem>
        </UnorderedList>
        <Box onClick={() => onOpen()} display={{ base: "flex", md: "none" }}>
          <GiHamburgerMenu size={30} />
        </Box>
      </Flex>
      <Drawer onClose={onClose} isOpen={isOpen} size="full">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody bg="brand.100">
            <Box className=" w-full gap-y-4 flex flex-col !text-white px-6 pt-14 ">
              <Link className="txt text-[14px] !font-medium  " to="/product">
                Products
              </Link>
              <Link className="txt text-[14px] !font-medium   " to="">
                Ecosystem
              </Link>
              <Link className="txt text-[14px] !font-medium  " to="">
                Features
              </Link>
              <li className="nav-item relative flex flex-col ">
                <Box
                  role="button"
                  onClick={() => setTab2((prev) => !prev)}
                  className="txt text-[14px] !font-medium mt-[3px]  flex items-center "
                >
                  About
                  <svg
                    className={tab2 ? " ml-2 rotate-180 " : " ml-2 "}
                    width="8"
                    height="4"
                    viewBox="0 0 8 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.103374 0.103374C0.228676 -0.0219278 0.424753 -0.0333189 0.562923 0.0692008L0.602508 0.103374L3.64706 3.14776L6.69161 0.103374C6.81691 -0.0219278 7.01299 -0.0333189 7.15116 0.0692008L7.19074 0.103374C7.31605 0.228676 7.32744 0.424753 7.22492 0.562923L7.19074 0.602508L3.89663 3.89663C3.77132 4.02193 3.57525 4.03332 3.43708 3.9308L3.39749 3.89663L0.103374 0.602508C-0.034458 0.464676 -0.034458 0.241206 0.103374 0.103374Z"
                      fill="#D9D9D9"
                    />
                  </svg>
                </Box>
                {tab2 && (
                  <Box className=" font-semibold z-20 flex flex-col py-3 px-4  ">
                    <Link
                      onClick={() => setTab2(false)}
                      target="_blank"
                      to="https://docs.loozr.io/"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      LiteDOC
                    </Link>
                    <Link
                      onClick={() => setTab2(false)}
                      target="_blank"
                      to="#https://docs.loozr.io/tokenomics"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Tokenomics
                    </Link>
                    <Link
                      onClick={() => setTab2(false)}
                      target="_blank"
                      to="https://docs.loozr.io/roadmap"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Roadmap
                    </Link>
                    <Link
                      onClick={() => setTab2(false)}
                      target="_blank"
                      to="https://docs.loozr.io/team"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Team
                    </Link>
                  </Box>
                )}
              </li>
              <Link
                className="txt text-[14px] !font-medium  "
                to="https://medium.com/@officialloozr"
              >
                Blog
              </Link>
              <li className="nav-item relative flex flex-col ">
                <Box
                  role="button"
                  onClick={() => setTab((prev) => !prev)}
                  className="txt text-[14px] !font-medium mt-[3px]  flex items-center "
                >
                  Join community
                  <svg
                    className={tab ? " ml-2 rotate-180 " : " ml-2 "}
                    width="8"
                    height="4"
                    viewBox="0 0 8 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.103374 0.103374C0.228676 -0.0219278 0.424753 -0.0333189 0.562923 0.0692008L0.602508 0.103374L3.64706 3.14776L6.69161 0.103374C6.81691 -0.0219278 7.01299 -0.0333189 7.15116 0.0692008L7.19074 0.103374C7.31605 0.228676 7.32744 0.424753 7.22492 0.562923L7.19074 0.602508L3.89663 3.89663C3.77132 4.02193 3.57525 4.03332 3.43708 3.9308L3.39749 3.89663L0.103374 0.602508C-0.034458 0.464676 -0.034458 0.241206 0.103374 0.103374Z"
                      fill="#D9D9D9"
                    />
                  </svg>
                </Box>
                {tab && (
                  <div className=" font-semibold z-20 flex flex-col py-3 px-4  ">
                    <Link
                      onClick={() => setTab(false)}
                      target="_blank"
                      to="https://twitter.com/officialloozr"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Join on Twitter
                    </Link>
                    <Link
                      onClick={() => setTab(false)}
                      target="_blank"
                      to="https://t.me/officialloozr"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Join Telegram
                    </Link>
                    <Link
                      onClick={() => setTab(false)}
                      target="_blank"
                      to="https://discord.gg/loozr"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Join Discord
                    </Link>
                    <Link
                      onClick={() => setTab(false)}
                      target="_blank"
                      to="https://www.instagram.com/officialloozr/"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Join on Instagram
                    </Link>
                    <Link
                      onClick={() => setTab(false)}
                      target="_blank"
                      to="https://www.tiktok.com/@officialloozr"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Follow on Tiktok
                    </Link>
                    <Link
                      onClick={() => setTab(false)}
                      target="_blank"
                      to="https://www.youtube.com/@loozr_"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Watch Youtube
                    </Link>
                  </div>
                )}
              </li>
              <li className="nav-item relative flex flex-col ">
                <Box
                  px="30px"
                  py="12px"
                  fontWeight={600}
                  rounded="full"
                  cursor="pointer"
                  bgGradient="linear(to-l, #8369F4, #F039E2 )"
                  w="fit-content"
                  h="fit-content"
                  fontSize={["12px", ""]}
                  onClick={!isButtonDisabled ? () => account ? setTab3((prev) => !prev) : handleSignIn() : undefined}
                >
                  {account ? accountId : "Connect wallet"}
                </Box>
                {tab3 && (
                  <div className=" font-semibold z-20 flex flex-col py-3 px-4  ">
                    <Link
                      onClick={() => setTab3(false)}
                      to="/leaderboard"
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Leaderboard
                    </Link>
                    <Text
                      onClick={handleSignOut}
                      className=" text-white text-base border-b border-[#5360791A] py-3 outline-none "
                    >
                      Logout
                    </Text>
                  </div>
                )}
              </li>
            </Box>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}

export default Navbar;