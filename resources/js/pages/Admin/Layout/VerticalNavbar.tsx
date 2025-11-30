import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

interface VerticalNavbarProps {
    user?: {
        id: number;
        name: string;
        email: string;
        role: string;
        institution?: {
            id: number;
            name: string;
        };
    };
    permissions?: {
        can_manage_users: boolean;
        can_manage_institutions: boolean;
        can_manage_services: boolean;
        can_view_all_applications: boolean;
        can_assign_applications: boolean;
        can_process_applications: boolean;
        can_generate_reports: boolean;
    };
}

export default function VerticalNavbar({ user, permissions }: VerticalNavbarProps) {
    const page = usePage().props as { url?: string };
    const url: string = page.url || window.location.pathname;
    const [menuOpen, setMenuOpen] = useState<string | null>(null);
    const [userClickedMenu, setUserClickedMenu] = useState(false);

    //this make sure the correct menu is open on first render (based on current URL)
    useEffect(() => {
        // Only auto-open menu if permissions are loaded and user hasn't manually clicked any menu
        if (permissions && !userClickedMenu) {
            if ((url.startsWith('/admin/employees') || url.startsWith('/admin/citizens')) && permissions.can_manage_users) setMenuOpen('user');
            else if (url.startsWith('/admin/locations') && permissions.can_manage_institutions) setMenuOpen('location');
            else if (url.startsWith('/admin/institutions') && permissions.can_manage_institutions) setMenuOpen('institution');
            else if (url.startsWith('/admin/service') && permissions.can_manage_services) setMenuOpen('services');
            else if (url.startsWith('/admin/applications') && (permissions.can_process_applications || permissions.can_assign_applications))
                setMenuOpen('applications');
            else if (url.startsWith('/admin/diplomas') && permissions.can_manage_services) setMenuOpen('diploma');
            else if (url.startsWith('/admin/appointments') && user?.role === 'admin') setMenuOpen('appointment');
            else if (url.startsWith('/admin/workflows') && permissions.can_assign_applications) setMenuOpen('workflow');
            else setMenuOpen(null);
        }
    }, [url, permissions, userClickedMenu]);
    // 👇 this makes sure the right menu stays open after navigation
    const handleMenu = (menu: string) => {
        setUserClickedMenu(true);
        setMenuOpen((prev) => (prev === menu ? null : menu));
    };

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            router.post('/logout');
        }
    };
    return (
        <nav id="sidebar">
            {/* <!-- Sidebar Content --> */}
            <div className="sidebar-content">
                {/* <!-- Side Header --> */}
                <div className="content-header justify-content-lg-center">
                    {/* <!-- Logo --> */}
                    <div className="text-center">
                        <a href="#">
                            <img src="/clients/images/Mali.svg" alt="logo" className="img-fluid d-block mx-auto w-25" />
                        </a>
                    </div>
                    {/* <!-- END Logo --> */}

                    {/* <!-- Options --> */}
                    <div>
                        <button type="button" className="btn btn-sm btn-alt-danger d-lg-none" data-toggle="layout" data-action="sidebar_close">
                            <i className="fa fa-fw fa-times"></i>
                        </button>
                        {/* <!-- END Close Sidebar --> */}
                    </div>
                    {/* <!-- END Options --> */}
                </div>
                {/* <!-- END Side Header -->

          <!-- Sidebar Scrolling --> */}
                <div className="js-sidebar-scroll">
                    {/* <!-- Side User --> */}
                    <div className="content-side content-side-user px-0 py-0">
                        {/* <!-- Visible only in mini mode --> */}
                        <div className="smini-visible-block animated fadeIn px-3">
                            <img className="img-avatar img-avatar32" src="assets/media/avatars/avatar15.jpg" alt="" />
                        </div>
                        {/* <!-- END Visible only in mini mode --> */}

                        {/* <!-- Visible only in normal mode --> */}
                        <div className="smini-hidden mx-auto text-center">
                            <a className="img-link" href="/settings/profile">
                                <img
                                    className="img-avatar"
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&color=7F9CF5&background=EBF4FF`}
                                    alt=""
                                />
                            </a>
                            <ul className="list-inline mt-3 mb-0">
                                <li className="list-inline-item">
                                    <a className="link-fx text-dual fs-sm fw-semibold text-uppercase" href="/settings/profile">
                                        {user?.name || 'User'}
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    {/* <!-- Layout API, functionality initialized in Template._uiApiLayout() --> */}
                                    <a className="link-fx text-dual" data-toggle="layout" data-action="dark_mode_toggle" href="javascript:void(0)">
                                        <i className="fa fa-moon"></i>
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <button className="link-fx text-dual btn btn-link p-0" onClick={handleLogout} title="Logout">
                                        <i className="fa fa-sign-out-alt"></i>
                                    </button>
                                </li>
                            </ul>
                        </div>
                        {/* <!-- END Visible only in normal mode --> */}
                    </div>
                    {/* <!-- END Side User -->

            <!-- Side Navigation --> */}
                    <div className="content-side content-side-full">
                        <ul className="nav-main">
                            {/* Dashboard */}
                            <li className="nav-main-item">
                                <Link className={`nav-main-link ${url === '/admin/dashboard' ? 'active' : ''}`} href="/admin/dashboard">
                                    <i className="nav-main-link-icon fa fa-house-user"></i>
                                    <span className="nav-main-link-name">Dashboard</span>
                                </Link>
                            </li>
                            {/* User Management - Only for admins */}
                            {permissions?.can_manage_users && (
                                <li onClick={() => handleMenu('user')} className={`nav-main-item ${menuOpen === 'user' ? 'open' : ''}`}>
                                    <Link
                                        aria-expanded={url.startsWith('/admin/employees') || url.startsWith('/admin/citizens') ? 'true' : 'false'}
                                        className={`nav-main-link nav-main-link-submenu ${url.startsWith('/admin/employees') || url.startsWith('/admin/citizens') ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-user"></i>
                                        <span className="nav-main-link-name">User Management</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link className={`nav-main-link ${url === '/admin/employees' ? 'active' : ''}`} href="/admin/employees">
                                                <span className="nav-main-link-name">Employees</span>
                                            </Link>
                                        </li>
                                        <li className="nav-main-item">
                                            <Link className={`nav-main-link ${url === '/admin/citizens' ? 'active' : ''}`} href="/admin/citizens">
                                                <span className="nav-main-link-name">Citizens</span>
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                            )}
                            {/* Location Management - Only for admins */}
                            {permissions?.can_manage_institutions && (
                                <li onClick={() => handleMenu('location')} className={`nav-main-item ${menuOpen === 'location' ? 'open' : ''}`}>
                                    <Link
                                        className={`nav-main-link nav-main-link-submenu ${url === '/admin/locations' ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        aria-expanded="false"
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-location-dot"></i>
                                        <span className="nav-main-link-name">Location Management</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link className={`nav-main-link ${url === '/admin/locations' ? 'active' : ''}`} href="/admin/locations">
                                                <span className="nav-main-link-name">All Locations</span>
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                            )}
                            {/* Institution Management - Only for admins */}
                            {permissions?.can_manage_institutions && (
                                <li onClick={() => handleMenu('institution')} className={`nav-main-item ${menuOpen === 'institution' ? 'open' : ''}`}>
                                    <Link
                                        className={`nav-main-link nav-main-link-submenu ${url === '/admin/institutions' ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        aria-expanded={url === '/admin/institutions' ? 'true' : 'false'}
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-building"></i>
                                        <span className="nav-main-link-name">Institution Management</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link
                                                className={`nav-main-link ${url === '/admin/institutions' ? 'active' : ''}`}
                                                href="/admin/institutions"
                                            >
                                                <span className="nav-main-link-name">All Institutions</span>
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                            )}
                            {/* Service Management - Only for admins */}
                            {permissions?.can_manage_services && (
                                <li onClick={() => handleMenu('services')} className={`nav-main-item ${menuOpen === 'services' ? 'open' : ''}`}>
                                    <Link
                                        className={`nav-main-link nav-main-link-submenu ${url.startsWith('/admin/service') ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        aria-expanded={url.startsWith('/admin/service') ? 'true' : 'false'}
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-briefcase"></i>
                                        <span className="nav-main-link-name">Service Management</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link
                                                className={`nav-main-link ${url === '/admin/service-categories' ? 'active' : ''}`}
                                                href="/admin/service-categories"
                                            >
                                                <span className="nav-main-link-name">Service Categories</span>
                                            </Link>
                                        </li>
                                        <li className="nav-main-item">
                                            <Link className={`nav-main-link ${url === '/admin/services' ? 'active' : ''}`} href="/admin/services">
                                                <span className="nav-main-link-name">All Services</span>
                                            </Link>
                                        </li>
                                        <li className="nav-main-item">
                                            <Link
                                                className={`nav-main-link ${url === '/admin/service-form' ? 'active' : ''}`}
                                                href="/admin/service-form"
                                            >
                                                <span className="nav-main-link-name">Service Forms</span>
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                            )}
                            {/* Application Processing - For officers and agents */}
                            {(permissions?.can_process_applications || permissions?.can_assign_applications) && (
                                <li
                                    onClick={() => handleMenu('applications')}
                                    className={`nav-main-item ${menuOpen === 'applications' ? 'open' : ''}`}
                                >
                                    <Link
                                        className={`nav-main-link nav-main-link-submenu ${url.startsWith('/admin/applications') ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        aria-expanded={url.startsWith('/admin/applications') ? 'true' : 'false'}
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-file-alt"></i>
                                        <span className="nav-main-link-name">Application Processing</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link
                                                className={`nav-main-link ${url === '/admin/applications' ? 'active' : ''}`}
                                                href="/admin/applications"
                                            >
                                                <span className="nav-main-link-name">My Applications</span>
                                            </Link>
                                        </li>
                                        {permissions?.can_assign_applications && (
                                            <li className="nav-main-item">
                                                <Link
                                                    className={`nav-main-link ${url === '/admin/workflows' ? 'active' : ''}`}
                                                    href="/admin/workflows"
                                                >
                                                    <span className="nav-main-link-name">Workflow Management</span>
                                                </Link>
                                            </li>
                                        )}
                                    </ul>
                                </li>
                            )}
                            {/* Diploma Management - Only for admins */}
                            {permissions?.can_manage_services && (
                                <li onClick={() => handleMenu('diploma')} className={`nav-main-item ${menuOpen === 'diploma' ? 'open' : ''}`}>
                                    <Link
                                        className={`nav-main-link nav-main-link-submenu ${url === '/admin/diplomas' ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        aria-expanded={url === '/admin/diplomas' ? 'true' : 'false'}
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-certificate"></i>
                                        <span className="nav-main-link-name">Diploma Management</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link className={`nav-main-link ${url === '/admin/diplomas' ? 'active' : ''}`} href="/admin/diplomas">
                                                <span className="nav-main-link-name">All Diplomas</span>
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                            )}
                            {/* Appointment Management - Only for admins */}
                            {user?.role === 'admin' && (
                                <li onClick={() => handleMenu('appointment')} className={`nav-main-item ${menuOpen === 'appointment' ? 'open' : ''}`}>
                                    <Link
                                        className={`nav-main-link nav-main-link-submenu ${url === '/admin/appointments' ? 'active' : ''}`}
                                        data-toggle="submenu"
                                        aria-haspopup="true"
                                        aria-expanded={url === '/admin/appointments' ? 'true' : 'false'}
                                        href="#"
                                    >
                                        <i className="nav-main-link-icon fa fa-calendar-check"></i>
                                        <span className="nav-main-link-name">Appointment Management</span>
                                    </Link>
                                    <ul className="nav-main-submenu">
                                        <li className="nav-main-item">
                                            <Link
                                                className={`nav-main-link ${url === '/admin/appointments' ? 'active' : ''}`}
                                                href="/admin/appointments"
                                            >
                                                <span className="nav-main-link-name">All Appointments</span>
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                            )}
                        </ul>
                    </div>
                    {/* <!-- END Side Navigation --> */}
                </div>
            </div>
            {/* <!-- END Sidebar Scrolling -->   */}
        </nav>
    );
}
