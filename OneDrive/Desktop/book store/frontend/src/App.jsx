import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./home/Home";
import About from "./components/about/About";
import Contact from "./contact/Contact";
import Cours from "./components/Cours";
import Courses from "./couress/Courses";
import Signup from "./components/Signup";
import Login from "./components/login";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";


function App() {
  const [authUser, setAuthUser] = useAuth()
    console.log(authUser);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cours" element={ authUser? <Courses/>: <Navigate to="/signup" />} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/signup" element={<Signup/>}/>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
