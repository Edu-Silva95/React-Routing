import { Outlet } from 'react-router-dom';
import MainNavigation from '../components/MainNavigation';

function RootLayout() {
  return (
    <div>
      <MainNavigation />
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;