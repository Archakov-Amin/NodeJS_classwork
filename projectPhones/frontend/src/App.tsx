import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // <-- Импорт футера
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ProductDetails from './pages/ProductDetails';
import CreateProduct from './pages/CreateProduct';
import EditProduct from './pages/EditProduct';
import InfoPage from './pages/InfoPage'; // <-- Импорт универсальной страницы

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      
      {/* Обертка на весь экран (flex-col прижимает футер вниз) */}
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        {/* main занимает всё свободное пространство (flex-grow) */}
        <main className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/product/edit/:id" element={<EditProduct />} />
            <Route path="/create" element={<CreateProduct />} />
            
            {/* Информационные роуты */}
            <Route path="/delivery" element={<InfoPage />} />
            <Route path="/warranty" element={<InfoPage />} />
            <Route path="/about" element={<InfoPage />} />
            <Route path="/contacts" element={<InfoPage />} />
            
            {/* Роут для страницы 404 (если ничего не совпало) */}
            <Route path="*" element={<div className="text-center py-20 text-2xl text-zinc-500">404 - Страница не найдена</div>} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;