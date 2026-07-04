
import './App.css';
import AddNewProduct from './Components/productform/AddNewProduct';
import Productslist from './Pages/Productslist';
import Dashboard from './Components/Dashboard';
import HighestSaleProduct from './Components/Stats/HighestSaleProduct';
import LogIn from './Pages/LogIn';
import LowStockProducts from './Components/Stats/LowStockProducts';
import OutOfStockProducts from './Components/Stats/OutOfStockProducts';

import SignIn from './Pages/SignIn';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TotalStock from './Components/Stats/TotalStock';
import Categories from './Pages/Categories';
import Orders from './Pages/Orders';
import Suppliers from './Pages/Suppliers';
import Users from './Pages/Users';
import Profile from './Pages/Profile';
import { CategoryProvider } from './Components/Context/CategoryContext';
import { OrderProvider } from './Components/Context/OrderContext';
import { SupplierProvider } from './Components/Context/SupplierContext';

function App() {
  return (
    <>
    <CategoryProvider>
      <OrderProvider>
        <SupplierProvider>
    <Router>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path='/login' element= {<LogIn/>}/>
        <Route path= '/dashboard' element={<Dashboard/>}/>

        <Route path='/productslist' element = {<Productslist/>}/>
        <Route path='/categories' element = {<Categories/>}/>
        <Route path='/orders' element = {<Orders/>}/>
        <Route path='/suppliers' element = {<Suppliers/>}/>
        <Route path='/users' element = {<Users/>}/>
        <Route path='/profile' element = {<Profile/>}/>

      </Routes>

    </Router>
    </SupplierProvider>
    </OrderProvider>
    </CategoryProvider>

    
    
    
    </>
  );
}

export default App;
