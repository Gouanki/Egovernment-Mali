export default function HorizontalNavbar() {
    return (
        <header id="page-header">
            <div className="content-header">
                <div className="space-x-1">
                    <button type="button" className="btn btn-sm btn-alt-secondary" data-toggle="layout" data-action="sidebar_toggle">
                        <i className="fa fa-fw fa-bars"></i>
                    </button>

                    <button type="button" className="btn btn-sm btn-alt-secondary" data-toggle="layout" data-action="header_search_on">
                        <i className="fa fa-fw fa-search"></i>
                    </button>

                    <div className="dropdown d-inline-block">
                        <button
                            type="button"
                            className="btn btn-sm btn-alt-secondary"
                            id="page-header-themes-dropdown"
                            data-bs-toggle="dropdown"
                            data-bs-auto-close="outside"
                            aria-haspopup="true"
                            aria-expanded="false"
                        >
                            <i className="fa fa-fw fa-wrench"></i>
                        </button>
                        <div className="dropdown-menu dropdown-menu-lg p-0" aria-labelledby="page-header-themes-dropdown">
                            <div className="bg-body-light rounded-top p-3">
                                <h5 className="h6 mb-0 text-center">Color Themes</h5>
                            </div>
                            <div className="p-3">
                                <div className="row g-0 text-center">
                                    <div className="col-2">
                                        <a className="text-default" data-toggle="theme" data-theme="default" href="javascript:void(0)">
                                            <i className="fa fa-2x fa-circle"></i>
                                        </a>
                                    </div>
                                    <div className="col-2">
                                        <a
                                            className="text-elegance"
                                            data-toggle="theme"
                                            data-theme="assets/css/themes/elegance.min.css"
                                            href="javascript:void(0)"
                                        >
                                            <i className="fa fa-2x fa-circle"></i>
                                        </a>
                                    </div>
                                    <div className="col-2">
                                        <a
                                            className="text-pulse"
                                            data-toggle="theme"
                                            data-theme="assets/css/themes/pulse.min.css"
                                            href="javascript:void(0)"
                                        >
                                            <i className="fa fa-2x fa-circle"></i>
                                        </a>
                                    </div>
                                    <div className="col-2">
                                        <a
                                            className="text-flat"
                                            data-toggle="theme"
                                            data-theme="assets/css/themes/flat.min.css"
                                            href="javascript:void(0)"
                                        >
                                            <i className="fa fa-2x fa-circle"></i>
                                        </a>
                                    </div>
                                    <div className="col-2">
                                        <a
                                            className="text-corporate"
                                            data-toggle="theme"
                                            data-theme="assets/css/themes/corporate.min.css"
                                            href="javascript:void(0)"
                                        >
                                            <i className="fa fa-2x fa-circle"></i>
                                        </a>
                                    </div>
                                    <div className="col-2">
                                        <a
                                            className="text-earth"
                                            data-toggle="theme"
                                            data-theme="assets/css/themes/earth.min.css"
                                            href="javascript:void(0)"
                                        >
                                            <i className="fa fa-2x fa-circle"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-body-light rounded-bottom p-3">
                                <div className="row g-sm text-center">
                                    <div className="col-6">
                                        <a className="dropdown-item fs-sm fw-medium mb-0" href="be_layout_api.html">
                                            <i className="fa fa-flask me-1 opacity-50"></i> Layout API
                                        </a>
                                    </div>
                                    <div className="col-6">
                                        <a className="dropdown-item fs-sm fw-medium mb-0" href="be_ui_color_themes.html">
                                            <i className="fa fa-paint-brush me-1 opacity-50"></i> Themes
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-x-1">
                    <div className="dropdown d-inline-block">
                        <button
                            type="button"
                            className="btn btn-sm btn-alt-secondary"
                            id="page-header-user-dropdown"
                            data-bs-toggle="dropdown"
                            aria-haspopup="true"
                            aria-expanded="false"
                        >
                            <i className="fa fa-user d-sm-none"></i>
                            <span className="d-none d-sm-inline-block fw-semibold">J. Smith</span>
                            <i className="fa fa-angle-down ms-1 opacity-50"></i>
                        </button>
                        <div className="dropdown-menu dropdown-menu-md dropdown-menu-end p-0" aria-labelledby="page-header-user-dropdown">
                            <div className="bg-body-light rounded-top px-2 py-3">
                                <h5 className="h6 mb-0 text-center">John Smith</h5>
                            </div>
                            <div className="p-2">
                                <a
                                    className="dropdown-item d-flex align-items-center justify-content-between space-x-1"
                                    href="be_pages_generic_profile.html"
                                >
                                    <span>Profile</span>
                                    <i className="fa fa-fw fa-user opacity-25"></i>
                                </a>
                                <a className="dropdown-item d-flex align-items-center justify-content-between" href="be_pages_generic_inbox.html">
                                    <span>Inbox</span>
                                    <i className="fa fa-fw fa-envelope-open opacity-25"></i>
                                </a>
                                <a
                                    className="dropdown-item d-flex align-items-center justify-content-between space-x-1"
                                    href="be_pages_generic_invoice.html"
                                >
                                    <span>Invoices</span>
                                    <i className="fa fa-fw fa-file opacity-25"></i>
                                </a>
                                <div className="dropdown-divider"></div>

                                <a
                                    className="dropdown-item d-flex align-items-center justify-content-between space-x-1"
                                    href="javascript:void(0)"
                                    data-toggle="layout"
                                    data-action="side_overlay_toggle"
                                >
                                    <span>Settings</span>
                                    <i className="fa fa-fw fa-wrench opacity-25"></i>
                                </a>

                                <div className="dropdown-divider"></div>
                                <a className="dropdown-item d-flex align-items-center justify-content-between space-x-1" href="op_auth_signin.html">
                                    <span>Sign Out</span>
                                    <i className="fa fa-fw fa-sign-out-alt opacity-25"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="dropdown d-inline-block">
                        <button
                            type="button"
                            className="btn btn-sm btn-alt-secondary"
                            id="page-header-notifications"
                            data-bs-toggle="dropdown"
                            aria-haspopup="true"
                            aria-expanded="false"
                        >
                            <i className="fa fa-flag"></i>
                            <span className="text-primary">&bull;</span>
                        </button>
                        <div className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0" aria-labelledby="page-header-notifications">
                            <div className="bg-body-light rounded-top px-2 py-3">
                                <h5 className="h6 mb-0 text-center">Notifications</h5>
                            </div>
                            <ul className="nav-items fs-sm my-2">
                                <li>
                                    <a className="text-dark d-flex py-2" href="javascript:void(0)">
                                        <div className="ms-3 me-2 flex-shrink-0">
                                            <i className="fa fa-fw fa-check text-success"></i>
                                        </div>
                                        <div className="flex-grow-1 pe-2">
                                            <p className="fw-medium mb-1">You’ve upgraded to a VIP account successfully!</p>
                                            <div className="text-muted">15 min ago</div>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a className="text-dark d-flex py-2" href="javascript:void(0)">
                                        <div className="ms-3 me-2 flex-shrink-0">
                                            <i className="fa fa-fw fa-exclamation-triangle text-warning"></i>
                                        </div>
                                        <div className="flex-grow-1 pe-2">
                                            <p className="fw-medium mb-1">Please check your payment info since we can’t validate them!</p>
                                            <div className="text-muted">50 min ago</div>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a className="text-dark d-flex py-2" href="javascript:void(0)">
                                        <div className="ms-3 me-2 flex-shrink-0">
                                            <i className="fa fa-fw fa-times text-danger"></i>
                                        </div>
                                        <div className="flex-grow-1 pe-2">
                                            <p className="fw-medium mb-1">Web server stopped responding and it was automatically restarted!</p>
                                            <div className="text-muted">4 hours ago</div>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a className="text-dark d-flex py-2" href="javascript:void(0)">
                                        <div className="ms-3 me-2 flex-shrink-0">
                                            <i className="fa fa-fw fa-exclamation-triangle text-warning"></i>
                                        </div>
                                        <div className="flex-grow-1 pe-2">
                                            <p className="fw-medium mb-1">Please consider upgrading your plan. You are running out of space.</p>
                                            <div className="text-muted">16 hours ago</div>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a className="text-dark d-flex py-2" href="javascript:void(0)">
                                        <div className="ms-3 me-2 flex-shrink-0">
                                            <i className="fa fa-fw fa-plus text-primary"></i>
                                        </div>
                                        <div className="flex-grow-1 pe-2">
                                            <p className="fw-medium mb-1">New purchases! +$250</p>
                                            <div className="text-muted">1 day ago</div>
                                        </div>
                                    </a>
                                </li>
                            </ul>
                            <div className="bg-body-light rounded-bottom p-2">
                                <a className="dropdown-item mb-0 text-center" href="javascript:void(0)">
                                    <i className="fa fa-fw fa-flag me-1 opacity-50"></i> View All
                                </a>
                            </div>
                        </div>
                    </div>

                    <button type="button" className="btn btn-sm btn-alt-secondary" data-toggle="layout" data-action="side_overlay_toggle">
                        <i className="fa fa-fw fa-stream"></i>
                    </button>
                </div>
            </div>
        </header>
    );
}
