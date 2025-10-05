import { createBrowserRouter } from "react-router";
import Layout from './../Layout/Layout';
import ErrorPages from './../Pages/ErrorPages';
import Features from './../Pages/Features';
import Faq from './../Pages/Faq';
import Pricing from './../Pages/Pricing';
import Contact from './../Pages/Contact';
import Home from './../Pages/Home';

const router = createBrowserRouter([{
    path : "/",
    element : <Layout />,
    errorElement : <ErrorPages />,
    children : [
        {
        index : true,
        element : <Home />
    },
    {
        path : "/features",
        element : <Features />
    },
    {
        path : "/faq",
        element : <Faq />
    },
    {
        path : "/pricing",
        element : <Pricing />
    },
    {
        path : "/contact",
        element : <Contact />
    },
    {
        path : "*",
        element : <ErrorPages />
    },
]
}])

export default router