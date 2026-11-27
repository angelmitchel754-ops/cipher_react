import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

function App (){
  return(
    <BrowserRouter>
      <div className="app-shell">
      <Header/>
      <Navbar/>
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/students" element={<Students/>} />
          <Route path="/courses" element={<Courses/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </div>
      <Footer/>
      </div>
    </BrowserRouter>
  );
}
export default App;