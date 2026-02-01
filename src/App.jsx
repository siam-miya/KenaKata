
import { BrowserRouter, Route, Routes } from "react-router";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import ErrorPage from "./components/ErrorPage";
import Shoe from "./pages/Shoe";
import SignUp from "./pages/SignUp";
const App = () => {
  return (
   <>
 <BrowserRouter>
    <Routes>
       <Route path="/" element={<MainLayout/>}>
       <Route index={true} element={<Home />} />
       <Route path="/about" element={<About />} />
       <Route path="/Shoe" element={<Shoe />} />
       <Route path="/contact" element={<Contact />} />
       <Route path="/signUp" element={<SignUp />} />
       </Route>
      <Route path="*" element={<ErrorPage/>}/>
    </Routes>
  </BrowserRouter>,
   </>
  )
}

export default App
