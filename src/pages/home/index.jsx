import CardGroup from '../../components/card'
import Faqs from '../../components/faqs'
import HeroSection from '../../components/hero'
import Mint from '../../components/mint'
import Layout from '../../components/page-layout/layput'
import MemberPerk from '../../components/perk'
import NFTModal from '../../components/modal'
import { useState } from 'react'
import Footer from '../../components/footer'

export default function Home() {

  const [isModal, setIsModal] = useState(false)

  return (
    <>
      {/* {
        isModal === true ? (
          <NFTModal setIsModal={setIsModal} />
        ) : ( */}
          <Layout navbar={false}>
            <HeroSection />
            <CardGroup />
            <Mint />
            <MemberPerk />
            <Faqs />
            <Footer />
          </Layout>
        {/* )
      } */}
    </>
  )
}
