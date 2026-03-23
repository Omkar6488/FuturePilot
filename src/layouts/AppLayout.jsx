import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function AppLayout() {
  return (
    <div className="app-shell min-h-screen">
      <Sidebar />
      <main className="px-4 py-4 lg:ml-60 lg:px-5">
        <div className="mx-auto max-w-[1500px]">
          <Navbar />
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
