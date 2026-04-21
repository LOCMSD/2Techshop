import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'swiper/css';

// bootstrap css
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';


// fonts and icons
import '././assets/css/icofont.min.css';
import '././assets/css/animate.css';
import '././assets/css/style.min.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home/Home.jsx';
import Shop from './pages/Shop/Shop.jsx';
import SingleProduct from './pages/Shop/SingleProduct.jsx';
import Blog from './pages/Blog/Blog.jsx';
import SingleBlog from './pages/Blog/SingleBlog.jsx';
import About from './pages/AboutPage/About.jsx';
import Contact from './pages/ContactPage/Contact.jsx';
import CartPage from './pages/Shop/CartPage.jsx';
import CheckoutPage from './pages/Shop/CheckoutPage.jsx';
import Signup from './components/Signup.jsx';
import Login from './components/Login.jsx';
import ErrorPage from './components/ErrorPage.jsx';
import PrivateRoute from './PrivateRoute/PrivateRoute.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import ProductManagement from './pages/Admin/ProductManagement.jsx';
import Admin from './pages/Admin/Admin.jsx';

// cate page
import WashingMachine from './pages/Shop/shopPage/WashingMachine.jsx';
import InductionCooker from './pages/Shop/shopPage/InductionCooker.jsx';
import WaterPurifier from './pages/Shop/shopPage/WaterPurifier.jsx';
import RiceCooker from './pages/Shop/shopPage/Ricecooker.jsx';
import AirConditioner from './pages/Shop/shopPage/AirConditioner.jsx';
import Tivi from './pages/Shop/shopPage/Tivi.jsx';
import Fridge from './pages/Shop/shopPage/Fridge.jsx';
import LoginAdmin from './pages/Admin/Login.jsx';
import UserManagement from './pages/Admin/UserManagement.jsx';
import Printer from './pages/Shop/shopPage/Printer.jsx';
import Speaker from './pages/Shop/shopPage/Speaker.jsx';
import OrderManagement from './pages/Admin/OrderManagement.jsx';
import AirPurifier from './pages/Shop/shopPage/AirPurifier.jsx';
import WaterHeater from './pages/Shop/shopPage/WaterHeater.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    errorElement: <ErrorPage />,
    children:[
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/shop",
        element: <Shop/>,
        errorElement: <ErrorPage />,
      },
      // ----------------------------------------------------
      {
        path: "/washingmachine",
        element: <WashingMachine/>,
      },

      {
        path: "/inductioncooker",
        element: <InductionCooker/>,
      },

      {
        path: "/waterpurifier",
        element: <WaterPurifier/>,
      },

      {
        path: "/ricecooker",
        element: <RiceCooker/>,
      },

      {
        path: "/airconditioner",
        element: <AirConditioner/>,
      },

      {
        path: "/tivi",
        element: <Tivi/>,
      },
      {
        path: "/fridge",
        element: <Fridge/>,
      },
      {
        path: "/speaker",
        element: <Speaker/>,
      },
      {
        path: "/printer",
        element: <Printer/>,
      },
      {
        path: "/airpurifier",
        element: <AirPurifier/>,
      },
      {
        path: "/waterheater",
        element: <WaterHeater/>,
      },
      // ------------------------------------------------0

      {
        path: "shop/:id",
        element: <SingleProduct/>
      },
      {
        path: "/blog",
        element: <Blog/>
      },
      {
        path: "/blog/:id",
        element: <SingleBlog/>
      },
      {
        path: "/about",
        element: <About/>
      },
      {
        path: "/contact",
        element: <Contact/>
      },
      {
        path: "/cart-page",
        element: <PrivateRoute><CartPage/></PrivateRoute>
      },
      // -----------------------------------------------------------
      {
        path: "/admin",
        element: <Admin />,
      },
      {
        path: "/loginadmin",
        element: <LoginAdmin />,
      },
      {
        path: "admin/products",
        element: <ProductManagement/>
      },
      {
        path: "admin/users",
        element: <UserManagement />
      },
      {
        path: "admin/orders",
        element: <OrderManagement />
      }
      
    ]
  },
  
  {
    path: "/sign-up",
    element: <Signup/>
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/check-out",
    element: <CheckoutPage/>
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider>
     <RouterProvider router={router} />
  </AuthProvider>
)
