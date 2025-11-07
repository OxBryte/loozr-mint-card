import Leaderboard from '../../components/leaderboard'
import Layout from '../../components/page-layout/layput'

export default function LeaderBoard() {
    return (
        <>
            <Layout navbar={false}>
                <Leaderboard />
            </Layout>
        </>
    )
}
