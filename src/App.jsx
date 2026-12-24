import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './components/Home/HomePage';
import AddFormProduct from './components/AddProduct/FormProduct';
import ProductDetail from './components/ProductDetail/ProductDetail';
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AddProduct" element={<AddFormProduct />} />
        <Route path="/blogs/:id" element={<ProductDetail />} />
      </Routes>

    </Router>

  )

}
export default App;