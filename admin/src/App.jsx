import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';
import Products from './pages/Products';
import ProductForm from './pages/ProductForm';
import Gallery from './pages/Gallery';
import Blogs from './pages/Blogs';
import BlogForm from './pages/BlogForm';
import Inquiries from './pages/Inquiries';
import Testimonials from './pages/Testimonials';

function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/new" element={<ProductForm />} />
                <Route path="/products/:id/edit" element={<ProductForm />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/blogs/new" element={<BlogForm />} />
                <Route path="/blogs/:id/edit" element={<BlogForm />} />
                <Route path="/inquiries" element={<Inquiries />} />
                <Route path="/testimonials" element={<Testimonials />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
