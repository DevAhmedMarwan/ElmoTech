import { createBrowserRouter } from "react-router";
import Layout from './../Component/Layout/Layout';
import ErrorPages from "../Pages/ErrorPages";
import Home from "../Pages/Home";

const router = createBrowserRouter([{
    path : "/",
    element : <Layout />,
    errorElement : <ErrorPages />,
    children : [
        {
        index : true,
        element : <Home />
    },
]
}])

export default router