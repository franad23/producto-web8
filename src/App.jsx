import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import LoginPage from './pages/login'
import AdminPage from './pages/admin'
import ProtectedRoutes from './pages/protectedRoutes'
import HomePage from './pages/home'
import ProductDetail from './pages/productDetail'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<HomePage />} path='/'/>
        <Route element={<LoginPage />} path='/login'/>
        <Route element={<ProductDetail />} path='/product/:prod'/>
        <Route element={<ProtectedRoutes/>}>
          <Route element={<AdminPage/>} path='/admin'/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
