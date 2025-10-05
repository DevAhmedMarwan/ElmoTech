import { Outlet } from 'react-router'
import Header from './../Component/Header';
import Footer from './../Component/Footer';

export default function Layout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
