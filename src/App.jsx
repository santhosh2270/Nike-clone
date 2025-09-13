import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Home";
import Signin from "./components/Signin";
import { headerLogo } from "./assets/images";

const App = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="relative z-10 w-full">
       <nav>
      <Link to="/" className="flex justify-between items-center max-container padding-x py-8 absolute z-10 w-full">
          <img
            src={headerLogo}
            alt="logo"
            width={129}
            height={29}
            className="m-0 w-[129px] h-[29px]"
          />
        </Link>
        
    </nav>
     <>
      {location.pathname !== '/' && (
        <Link
          to="/"
          className="absolute right-8 top-8 z-[999] bg-blue-500 text-black font-bold px-4 py-2 border border-gray-300 rounded-md hover:bg-blue-300 hover:text-white transition"
        >
          Explore Now
        </Link>
      )}
    </>

  
      <main className={isHome ? "" : "mt-16"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<Signin />} />
         
        </Routes>
      </main>
    </div>
  );
};

export default App;