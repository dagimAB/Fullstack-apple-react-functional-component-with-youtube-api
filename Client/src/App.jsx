import "./commonResource/css/styles.css";
import "./commonResource/css/bootstrap.css";
import "./style/styles.css";
import Main from "./components/MainSection/Main.jsx";
import Mac from "./components/Pages/Mac.jsx";
import Iphone from "./components/Pages/Iphone.jsx";
import Ipad from "./components/Pages/Ipad.jsx";
import Watch from "./components/Pages/Watch.jsx";
import Tv from "./components/Pages/Tv.jsx";
import Music from "./components/Pages/Music.jsx";
import Support from "./components/Pages/Support.jsx";
import Cart from "./components/Pages/Cart.jsx";
import Search from "./components/Pages/Search.jsx";
import Four04 from "./components/Four04.jsx";

import { Route, Routes } from "react-router-dom";
import SharedLayout from "./components/SharedLayout/SharedLayout.jsx";
import SharedVideo from "./components/SharedVideo/SharedVideo.jsx";
import Product from "./components/Product.jsx";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route path="/" element={<SharedVideo />}>
            <Route path="/" element={<Main />} />
            <Route path="/mac/" element={<Mac />} />
            <Route path="/iphone/" element={<Iphone />} />
            <Route path="/iphone/:id" element={<Product />} />
            <Route path="/ipad" element={<Ipad />} />
            <Route path="/watch/" element={<Watch />} />
            <Route path="/tv/" element={<Tv />} />
            <Route path="/music" element={<Music />} />
            <Route path="/support/" element={<Support />} />
            <Route path="/search/" element={<Search />} />
            <Route path="/cart/" element={<Cart />} />
            <Route path="*" element={<Four04 />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
