import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from './routes/Home.jsx';
import ProductsPage from './routes/Products.jsx';
import RootLayout from "./routes/Root.jsx";
import ErrorPage from "./routes/Error.jsx";
import ProductDetailPage from "./routes/ProductDetail.jsx";

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:productId', element: <ProductDetailPage /> }
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;