import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function VerticalNavbar() {
    const page = usePage().props as { url?: string };
    const url: string = page.url || window.location.pathname;
    const [menuOpen, setMenuOpen] = useState<string | null>(null);

    //this make sure the correct menu is open on first render (based on current URL)
    useEffect(() => {
        if (url.startsWith('/admin/users')) setMenuOpen('user');
        else if (url.startsWith('/admin/locations')) setMenuOpen('location');
        else if (url.startsWith('/admin/institutions')) setMenuOpen('institution');
        else if (url.startsWith('/admin/service')) setMenuOpen('services');
        else if (url.startsWith('/admin/diplomas')) setMenuOpen('diploma');
        else if (url.startsWith('/admin/appointments')) setMenuOpen('appointment');
        else if (url.startsWith('/admin/workflows')) setMenuOpen('workflow');
        else setMenuOpen(null);
    }, [url]);
    // 👇 this makes sure the right menu stays open after navigation
    const handleMenu = (menu: string) => {
        setMenuOpen((prev) => (prev === menu ? null : menu));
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
                            <a className="img-link" href="be_pages_generic_profile.html">
                                <img className="img-avatar" src="assets/media/avatars/avatar15.jpg" alt="" />
                            </a>
                            <ul className="list-inline mt-3 mb-0">
                                <li className="list-inline-item">
                                    <a className="link-fx text-dual fs-sm fw-semibold text-uppercase" href="be_pages_generic_profile.html">
                                        J. Smith
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    {/* <!-- Layout API, functionality initialized in Template._uiApiLayout() --> */}
                                    <a className="link-fx text-dual" data-toggle="layout" data-action="dark_mode_toggle" href="javascript:void(0)">
                                        <i className="fa fa-moon"></i>
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a className="link-fx text-dual" href="op_auth_signin.html">
                                        <i className="fa fa-sign-out-alt"></i>
                                    </a>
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
                            {/* User  */}
                            <li onClick={() => handleMenu('user')} className={`nav-main-item ${menuOpen === 'user' ? 'open' : ''}`}>
                                <Link
                                    aria-expanded={url === '/admin/users' ? 'true' : 'false'}
                                    className={`nav-main-link nav-main-link-submenu ${url === '/admin/users' ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-user"></i>
                                    <span className="nav-main-link-name">User</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/users' ? 'active' : ''}`} href="/admin/users">
                                            <span className="nav-main-link-name">List</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            {/* Location */}
                            <li onClick={() => handleMenu('location')} className={`nav-main-item ${menuOpen === 'location' ? 'open' : ''}`}>
                                <Link
                                    className={`nav-main-link nav-main-link-submenu ${url === '/admin/locations' ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    aria-expanded="false"
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-location-dot"></i>
                                    <span className="nav-main-link-name">Location</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/locations' ? 'active' : ''}`} href="/admin/locations">
                                            <span className="nav-main-link-name">Location List</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            {/* Institutions */}
                            <li onClick={() => handleMenu('institution')} className={`nav-main-item ${menuOpen === 'institution' ? 'open' : ''}`}>
                                <Link
                                    className={`nav-main-link nav-main-link-submenu ${url === '/admin/institutions' ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    aria-expanded={url === '/admin/institutions' ? 'true' : 'false'}
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-building"></i>
                                    <span className="nav-main-link-name">Institutions</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/institutions' ? 'active' : ''}`} href="/admin/institutions">
                                            <span className="nav-main-link-name">Institution List</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            {/* Services */}
                            <li onClick={() => handleMenu('services')} className={`nav-main-item ${menuOpen === 'services' ? 'open' : ''}`}>
                                <Link
                                    className={`nav-main-link nav-main-link-submenu ${url.startsWith('/admin/service') ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    aria-expanded={url.startsWith('/admin/service') ? 'true' : 'false'}
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-briefcase"></i>
                                    <span className="nav-main-link-name">Services</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link
                                            className={`nav-main-link ${url === '/admin/service-categories' ? 'active' : ''}`}
                                            href="/admin/service-categories"
                                        >
                                            <span className="nav-main-link-name">Service Category</span>
                                        </Link>
                                    </li>
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/services' ? 'active' : ''}`} href="/admin/services">
                                            <span className="nav-main-link-name">Service List</span>
                                        </Link>
                                    </li>
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/service-form' ? 'active' : ''}`} href="/admin/service-form">
                                            <span className="nav-main-link-name">Service Form</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            {/* Diploma */}
                            <li onClick={() => handleMenu('diploma')} className={`nav-main-item ${menuOpen === 'diploma' ? 'open' : ''}`}>
                                <Link
                                    className={`nav-main-link nav-main-link-submenu ${url === '/admin/diplomas' ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    aria-expanded={url === '/admin/diplomas' ? 'true' : 'false'}
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-certificate"></i>
                                    <span className="nav-main-link-name">Diploma</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/diplomas' ? 'active' : ''}`} href="/admin/diplomas">
                                            <span className="nav-main-link-name">Diploma List</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            {/* Appointment */}
                            <li onClick={() => handleMenu('appointment')} className={`nav-main-item ${menuOpen === 'appointment' ? 'open' : ''}`}>
                                <Link
                                    className={`nav-main-link nav-main-link-submenu ${url === '/admin/appointments' ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    aria-expanded={url === '/admin/appointments' ? 'true' : 'false'}
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-calendar-check"></i>
                                    <span className="nav-main-link-name">Appointment</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/appointments' ? 'active' : ''}`} href="/admin/appointments">
                                            <span className="nav-main-link-name">Appointment List</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            {/* Application Processing */}
                            <li onClick={() => handleMenu('workflow')} className={`nav-main-item ${menuOpen === 'workflow' ? 'open' : ''}`}>
                                <Link
                                    className={`nav-main-link nav-main-link-submenu ${url === '/admin/workflows' ? 'active' : ''}`}
                                    data-toggle="submenu"
                                    aria-haspopup="true"
                                    aria-expanded={url === '/admin/workflows' ? 'true' : 'false'}
                                    href="#"
                                >
                                    <i className="nav-main-link-icon fa fa-tasks"></i>
                                    <span className="nav-main-link-name">Application Processing</span>
                                </Link>
                                <ul className="nav-main-submenu">
                                    <li className="nav-main-item">
                                        <Link className={`nav-main-link ${url === '/admin/workflows' ? 'active' : ''}`} href="/admin/workflows">
                                            <span className="nav-main-link-name">Process Applications</span>
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                    {/* <!-- END Side Navigation --> */}
                </div>
            </div>
            {/* <!-- END Sidebar Scrolling -->   */}
        </nav>
    );
}
