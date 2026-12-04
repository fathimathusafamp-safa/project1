import Navbar from "./components/navbar";
import Categories from "./components/categories";
import Banner from "./components/banner";
import Products from "./components/products";
import Footer from "./components/footer";
import "./App.css"
function App(){
  return(
    <div>
      <Navbar/>
      <Categories/>
      <Banner/>
      <Products/>
      <Footer/>
    </div>
  )
}
export default App;