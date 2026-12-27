import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './components/Home/HomePage';
import AddFormProduct from './components/AddProduct/FormProduct';
import ProductDetail from './components/ProductDetail/ProductDetail';
import FormUpdate from './components/UpdateProduct/FormUpdate';
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AddProduct" element={<AddFormProduct />} />
        <Route path="/blogs/:id" element={<ProductDetail />} />
        <Route path="/edit/:id" element={<FormUpdate />} />
      </Routes>

    </Router>

  )

}
export default App;