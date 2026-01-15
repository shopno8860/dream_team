import { useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/hero/Hero";
import Players from "./components/Players/Players";
import Newsletter from "./components/Newsletter/Newsletter";
import Footer from "./components/Footer/Footer";


const App = () => {
  const [coins, setCoins] = useState(0);

  const handleClaimCoin = () => {
    setCoins(prev => prev + 1_000_000);
  };

  return (
    <>
      <Header coins={coins} />
      <Hero onClaimCoin={handleClaimCoin} />

      {/* pass coin & setter */}
      <Players coins={coins} setCoins={setCoins} />

      <Newsletter />
      <Footer />
    </>
  );
};

export default App;
