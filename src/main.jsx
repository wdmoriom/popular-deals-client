import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from './component/Layout/RootLayout.jsx';
import Home from './component/Home/Home.jsx';
import AllProducts from './component/AllProducts/AllProducts.jsx';
import Register from './component/Register/Register.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import MyProducts from './component/MyProduts/MyProducts.jsx';
import MyBits from './component/MyBits/MyBits.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component : RootLayout,
    children : [
      {
        index : true,
        Component: Home
      },
      {
        path : 'allproducts',
        Component : AllProducts
      },
      {
        path : 'register',
        Component : Register
      },
      {
        path :   'myProducts',
        element : <MyProducts></MyProducts>
      },
      {
        path : 'myBits',
        element : <MyBits></MyBits>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthProvider>
      <RouterProvider router={router} />
  </AuthProvider>
  </StrictMode>,
)
