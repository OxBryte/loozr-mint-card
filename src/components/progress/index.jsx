import { Box } from "@chakra-ui/react";

const Progress = ({ percentage }) => {
    return (
        <Box h="3px" w="full" rounded="md" bg="brand.300" overflow="hidden">
            <Box bgGradient={["linear(to-l, #8369F4, #F039E2)"]} h="full" w={`${percentage}%`} rounded="md">
            </Box>
        </Box>
    )
}

export default Progress;