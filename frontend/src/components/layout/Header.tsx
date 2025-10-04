import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { Bars3Icon, ArrowRightOnRectangleIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { Link, NavLink } from 'react-router-dom';
import classNames from 'classnames';
import { useAuth } from '../../store/auth-context';

const navItems = [
  { name: 'แดชบอร์ด', to: '/dashboard' },
  { name: 'ทำข้อสอบสุ่ม', to: '/dashboard#quick-actions' }
];

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="bg-white/80 backdrop-blur shadow-sm sticky top-0 z-40">
      <div className="mx-auto flex max-w-content items-center justify-between px-4 py-4">
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-white font-bold">
            ต
          </div>
          <span className="text-lg font-semibold text-slate-900">ติวสอบ มสธ.</span>
        </Link>

        {isAuthenticated ? (
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                className={({ isActive }) =>
                  classNames('transition hover:text-primary', {
                    'text-primary': isActive
                  })
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                <UserCircleIcon className="h-6 w-6 text-primary" />
                <span>{user?.firstName}</span>
              </Menu.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right rounded-lg bg-white shadow-xl ring-1 ring-slate-100 focus:outline-none">
                  <div className="px-4 py-3 text-sm text-slate-500">
                    <p className="font-semibold text-slate-700">{user?.firstName} {user?.lastName}</p>
                    <p>{user?.email}</p>
                  </div>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={logout}
                        className={classNames(
                          'flex w-full items-center gap-2 px-4 py-2 text-sm font-medium text-left text-danger',
                          active ? 'bg-danger/10' : ''
                        )}
                      >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" /> ออกจากระบบ
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          </nav>
        ) : (
          <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
            <NavLink to="/login" className="text-slate-600 hover:text-primary">
              เข้าสู่ระบบ
            </NavLink>
            <NavLink
              to="/register"
              className="rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-white shadow-lg shadow-primary/20"
            >
              เริ่มใช้งานฟรี
            </NavLink>
          </nav>
        )}

        <Menu as="div" className="relative md:hidden">
          <Menu.Button className="rounded-lg bg-slate-100 p-2 text-slate-600">
            <Bars3Icon className="h-6 w-6" />
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-xl ring-1 ring-slate-100 focus:outline-none">
              <div className="px-4 py-3 text-sm text-slate-500">
                {isAuthenticated ? (
                  <>
                    <p className="font-semibold text-slate-700">{user?.firstName} {user?.lastName}</p>
                    <p>{user?.email}</p>
                  </>
                ) : (
                  <p className="font-semibold text-slate-700">ยินดีต้อนรับ</p>
                )}
              </div>
              {isAuthenticated ? (
                <div className="py-1">
                  {navItems.map((item) => (
                    <Menu.Item key={item.name}>
                      {({ active }) => (
                        <NavLink
                          to={item.to}
                          className={classNames(
                            'block px-4 py-2 text-sm font-medium text-slate-600',
                            active ? 'bg-primary/10 text-primary' : ''
                          )}
                        >
                          {item.name}
                        </NavLink>
                      )}
                    </Menu.Item>
                  ))}
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={logout}
                        className={classNames(
                          'flex w-full items-center gap-2 px-4 py-2 text-sm font-semibold text-danger',
                          active ? 'bg-danger/10' : ''
                        )}
                      >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" /> ออกจากระบบ
                      </button>
                    )}
                  </Menu.Item>
                </div>
              ) : (
                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <NavLink
                        to="/login"
                        className={classNames(
                          'block px-4 py-2 text-sm font-medium text-slate-600',
                          active ? 'bg-primary/10 text-primary' : ''
                        )}
                      >
                        เข้าสู่ระบบ
                      </NavLink>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <NavLink
                        to="/register"
                        className={classNames(
                          'block px-4 py-2 text-sm font-medium text-primary',
                          active ? 'bg-primary/10' : ''
                        )}
                      >
                        เริ่มใช้งานฟรี
                      </NavLink>
                    )}
                  </Menu.Item>
                </div>
              )}
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </header>
  );
};

export default Header;
