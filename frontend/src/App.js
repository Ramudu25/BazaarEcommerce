import logo from './logo.svg';
import './App.css';
import  {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from "./Components/Register/Register"
import Login from "./Components/Login/Login"
import Home from "./Components/Home/Home"
import "bootstrap-icons/font/bootstrap-icons.css"
import Selectedcategory from './Components/Selectedcategory/Selectedcategory';
import Singleproduct from './Components/Singleproduct/Singleproduct';
import Cart from './Components/Cart/Cart';
import CarttextProvider from './Components/Cartcontext/Cartcontect';
import SearchResults from './Components/SearchResults/SearchResults';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';

function App() {
  return (
    <CarttextProvider>
      <BrowserRouter>
      
        <Routes>
          <Route path='/' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route element={<ProtectedRoute/>}>
          <Route path='/home' element={<Home/>}/>
          <Route path='/selectedcategory' element={<Selectedcategory/>}/>
          <Route path='/singleproduct/:table/:id' element={<Singleproduct/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/search' element={<SearchResults/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
      </CarttextProvider>
  );
}

export default App;
