import { Box, SimpleGrid } from "@chakra-ui/react";
import ContainLayout from "../page-layout/container";
import SingleCard from "./card";
import { useWalletContext } from "../../context/WalletContext";

export default function CardGroup() {
  const {artworks} = useWalletContext();
    return (
      <Box bg="brand.200" py="70px" minH="855px" id="collection">
        <ContainLayout>
          <SimpleGrid
            columns={[1, 2, 3, 4]}
            p="10px"
            gap="20px"
            justifyItems="center"
          >
            {artworks.map((item) => (
              <SingleCard key={item.tier} card={item} />
            ))}
          </SimpleGrid>
        </ContainLayout>
      </Box>
    );
}
