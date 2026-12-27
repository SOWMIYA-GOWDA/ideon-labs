import { domAnimation, LazyMotion } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Home } from "./pages/Home";

export function App() {
  return (
    <BrowserRouter>
      <LazyMotion features={domAnimation} strict>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </LazyMotion>
    </BrowserRouter>
  );
}

export default App;
