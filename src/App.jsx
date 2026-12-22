import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './components/Home/HomePage';
import AddFormProduct from './components/AddProduct/FormProduct';
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AddProduct" element={<AddFormProduct />} />
      </Routes>

    </Router>

  )

}
export default App;