import ReactDom from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import About from "./pages/About/About";
import Contacts from "./pages/Contects/Contects";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";

function App() {
  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About />} />
      <Route path="/contacts" element={<Contacts />} />
    </Routes>
    </BrowserRouter>

  )
}

export default App;