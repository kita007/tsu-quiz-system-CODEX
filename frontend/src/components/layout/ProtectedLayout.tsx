import { Outlet } from 'react-router-dom';
import Header from './Header';

const ProtectedLayout = () => (
  <div className="flex min-h-screen flex-col bg-slate-100">
    <Header />
    <main className="flex-1 px-4 py-8">
      <div className="mx-auto max-w-content">
        <Outlet />
      </div>
    </main>
  </div>
);

export default ProtectedLayout;
