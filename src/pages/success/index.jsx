import { Flex } from '@chakra-ui/react'
import SuccessModal from '../../components/modal/successModal'
import Layout from '../../components/page-layout/layput'
import ContainLayout from '../../components/page-layout/container'
import Navbar from '../../components/navbar'

export default function SuccessPage({ nft }) {
    return (
        <Layout navbar={false}>
            <ContainLayout>
                <Navbar />
                <Flex align='center' justify='center' w='full' h='90vh' >
                    <SuccessModal nft={nft} />
                </Flex>
            </ContainLayout>
        </Layout>
    )
}
