import { createContext, useContext } from "react";

const WalletContext = createContext();

export const useWalletContext = () => useContext(WalletContext);

export function WalletProvider({ children, artworks, account }) {
  return (
    <WalletContext.Provider value={{artworks, account}}>
      {children}
    </WalletContext.Provider>
  );
}