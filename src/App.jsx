import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

export default function App(){
  return (
    <Router>
      <Navbar />
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Landing/>}/>
          <Route path="/products" element={<ProductList/>}/>
          <Route path="/cart" element={<Cart/>}/>
        </Routes>
      </main>
    </Router>
  );
}
