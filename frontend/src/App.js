import { BrowserRouter,Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Products from './pages/products';
import OrderForm from './pages/OrderForm';
import TrackerOrder from './pages/TrackerOrder';
import AdminOrders from './pages/AdminOrders';

function App() {
  return (
    <div className="App">
      <h1>Bulk Ordering App</h1>
      {/* Other components and routes would go here */}
      <BrowserRouter>
        <nav style={{padding:10}}>
          <Link to="/products">Products</Link> | {' '}
          <Link to="/order">Place Oder</Link> | {' '}
          <Link to="/track">Track Order</Link> | {" "}
          <Link to="/admin">Admin</Link>
        </nav>
     
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path='/track' element={<TrackerOrder />} />
          <Route path='/admin' element={<AdminOrders />} />
      
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
