import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Users from "./components/Users";
import Bhargavi from "./components/Bhargavi";

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/Bhargavi" element={<Bhargavi />} />

      </Routes>
    </BrowserRouter>
    
    
  );
}
export default App;