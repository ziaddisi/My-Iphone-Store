import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Categories from "../pages/Categories";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import Profile from "../pages/Profile";
import ProtectedRoute from "../components/ProtectedRoute";
import Checkout from "../pages/Checkout";
import Success from "../pages/Success";
import Orders from "../pages/Orders";
import Dashboard from "../admin/Dashboard";
import AdminProducts from "../admin/AdminProducts";
import AdminCategories from "../admin/AdminCategories";
import AdminOrders from "../admin/AdminOrders";
import AdminUsers from "../admin/AdminUsers";
import About from "../pages/About";
import CategoryProducts from "../pages/CategoryProducts";
import NotFound from "../pages/NotFound";
import AdminRoute from "../components/AdminRoute";




function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
  path="/login"
  element={<Login />}
/>

<Route
  path="/register"
  element={<Register />}
/>
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/checkout"
  element={
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  }
/>

<Route
  path="/success"
  element={<Success />}
/>
<Route
  path="/orders"
  element={
    <ProtectedRoute>
      <Orders />
    </ProtectedRoute>
  }
/>
<Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />

<Route
  path="/admin/products"
  element={<AdminRoute><AdminProducts /></AdminRoute>}
/>

<Route
  path="/admin/categories"
  element={<AdminRoute><AdminCategories /></AdminRoute>}
/>

<Route
  path="/admin/orders"
  element={<AdminRoute><AdminOrders /></AdminRoute>}
/>

<Route
  path="/admin/users"
  element={<AdminRoute><AdminUsers /></AdminRoute>}
/>
<Route
  path="/about"
  element={<About />}
/>
<Route
  path="/category/:categoryName"
  element={<CategoryProducts />}
/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;