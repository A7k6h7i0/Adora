import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTopButton } from './ScrollToTop';
import { TopBar } from './TopBar';

export function Layout() {
  return (
    <>
      <TopBar />
      <Header />
      <Outlet />
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
