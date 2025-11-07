import { useEffect, useState, useCallback } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { providers } from "near-api-js";
import "./App.css";
import Home from "./pages/home";
import NFTDetails from "./pages/details";
import LeaderBoard from "./pages/leaderboard";
import { useFetchArtworksData } from "./hooks/useFetchOnchainData";
import SuccessPage from "./pages/success";
import { WalletProvider } from "./context/WalletContext";
import { useWalletSelector } from "./context/WalletSelectorContext";

function App() {
  const artworks = useFetchArtworksData();
  const { selector, accountId } = useWalletSelector();
  const [account, setAccount] = useState(null);
  const cursor = document.querySelector(".cursor");
  const cursor2 = document.querySelector(".cursor2");
  console.log(artworks);

  document.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    cursor.style.cssText =
      cursor2.style.cssText = `left: ${clientX}px; top: ${clientY}px;`;
  });

  const getAccount = useCallback(async () => {
    if (!accountId) {
      return null;
    }

    const { network } = selector.options;
    const provider = new providers.JsonRpcProvider({ url: network.nodeUrl });

    return provider
      .query({
        request_type: "view_account",
        finality: "final",
        account_id: accountId,
      })
      .then((data) => ({
        ...data,
        account_id: accountId,
      }));
  }, [accountId, selector]);

  useEffect(() => {
    if (!accountId) {
      return setAccount(null);
    }

    getAccount().then((nextAccount) => {
      setAccount(nextAccount);
    });
  }, [accountId, getAccount]);

  return (
    <WalletProvider artworks={artworks} account={account}>
      <div>
        <div className="cursor"></div>
        <div className="cursor2"></div>
      </div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nft/:tier" element={<NFTDetails />} />
          <Route path="/success" element={<SuccessPage nft />} />
          <Route path="/leaderboard" element={<LeaderBoard />} />
        </Routes>
      </Router>
    </WalletProvider>
  );
}

export default App;
