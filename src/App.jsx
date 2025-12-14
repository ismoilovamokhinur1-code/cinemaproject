import { Route, Routes } from "react-router-dom";
import { Home, Movies, Subscriptions, Support } from "./pages";
import { FooterSide, Header_Backgraund } from "./components";
// import { SinglePage } from "./pages/SinglePage";
import { ImgInformation } from "./pages/ImgInformation";
import { Header } from "./components/Header/Header";

function App() {
  return (
    <>
      <div className="bg-[#141414] h-full w-[400px] md:w-full">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie" element={<Movies />} />
          {/* <Route path="/movie/:id" element={<SinglePage/>}/> */}
          <Route path="/movie/:id" element={<ImgInformation />} />
          <Route path="/support" element={<Support />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
