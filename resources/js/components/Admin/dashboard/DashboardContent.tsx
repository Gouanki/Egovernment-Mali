export default function DashboardContent() {
    return (
        <>
            <div className="row">
                <div className="col-xl-3 col-6">
                    <a className="block-rounded block-link-shadow block text-end" href="javascript:void(0)">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-shopping-bag fa-2x opacity-25"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">1500</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Sales</div>
                            </div>
                        </div>
                    </a>
                </div>
                <div className="col-xl-3 col-6">
                    <a className="block-rounded block-link-shadow block text-end" href="javascript:void(0)">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-wallet fa-2x opacity-25"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">$780</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Earnings</div>
                            </div>
                        </div>
                    </a>
                </div>
                <div className="col-xl-3 col-6">
                    <a className="block-rounded block-link-shadow block text-end" href="javascript:void(0)">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-envelope-open fa-2x opacity-25"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">15</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Messages</div>
                            </div>
                        </div>
                    </a>
                </div>
                <div className="col-xl-3 col-6">
                    <a className="block-rounded block-link-shadow block text-end" href="javascript:void(0)">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-users fa-2x opacity-25"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">4252</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Online</div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">
                                Sales <small>This week</small>
                            </h3>
                            <div className="block-options">
                                <button
                                    type="button"
                                    className="btn-block-option"
                                    data-toggle="block-option"
                                    data-action="state_toggle"
                                    data-action-mode="demo"
                                >
                                    <i className="si si-refresh"></i>
                                </button>
                                <button type="button" className="btn-block-option">
                                    <i className="si si-wrench"></i>
                                </button>
                            </div>
                        </div>
                        <div className="block-content bg-body-light p-1">
                            <canvas id="js-chartjs-dashboard-lines" style={{ height: '290px' }}></canvas>
                        </div>
                        <div className="block-content">
                            <div className="row items-push">
                                <div className="col-sm-4 text-sm-start col-6 text-center">
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">This Month</div>
                                    <div className="fs-4 fw-semibold">720</div>
                                    <div className="fw-semibold text-success">
                                        <i className="fa fa-caret-up"></i> +16%
                                    </div>
                                </div>
                                <div className="col-sm-4 text-sm-start col-6 text-center">
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">This Week</div>
                                    <div className="fs-4 fw-semibold">160</div>
                                    <div className="fw-semibold text-danger">
                                        <i className="fa fa-caret-down"></i> -3%
                                    </div>
                                </div>
                                <div className="col-sm-4 text-sm-start col-12 text-center">
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Average</div>
                                    <div className="fs-4 fw-semibold">24.3</div>
                                    <div className="fw-semibold text-success">
                                        <i className="fa fa-caret-up"></i> +9%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">
                                Earnings <small>This week</small>
                            </h3>
                            <div className="block-options">
                                <button
                                    type="button"
                                    className="btn-block-option"
                                    data-toggle="block-option"
                                    data-action="state_toggle"
                                    data-action-mode="demo"
                                >
                                    <i className="si si-refresh"></i>
                                </button>
                                <button type="button" className="btn-block-option">
                                    <i className="si si-wrench"></i>
                                </button>
                            </div>
                        </div>
                        <div className="block-content bg-body-light p-1">
                            <canvas id="js-chartjs-dashboard-lines2" style={{ height: '290px' }}></canvas>
                        </div>
                        <div className="block-content">
                            <div className="row items-push">
                                <div className="col-sm-4 text-sm-start col-6 text-center">
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">This Month</div>
                                    <div className="fs-4 fw-semibold">$ 6,540</div>
                                    <div className="fw-semibold text-success">
                                        <i className="fa fa-caret-up"></i> +4%
                                    </div>
                                </div>
                                <div className="col-sm-4 text-sm-start col-6 text-center">
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">This Week</div>
                                    <div className="fs-4 fw-semibold">$ 1,525</div>
                                    <div className="fw-semibold text-danger">
                                        <i className="fa fa-caret-down"></i> -7%
                                    </div>
                                </div>
                                <div className="col-sm-4 text-sm-start col-12 text-center">
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Balance</div>
                                    <div className="fs-4 fw-semibold">$ 9,352</div>
                                    <div className="fw-semibold text-success">
                                        <i className="fa fa-caret-up"></i> +35%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-md-4">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-3 text-center">
                                <div className="mb-3">
                                    <i className="fa fa-envelope-open fa-4x opacity-25"></i>
                                </div>
                                <div className="fs-4 fw-semibold">9.25k Subscribers</div>
                                <div className="text-muted">Your main list is growing!</div>
                                <div className="pt-3">
                                    <a className="btn btn-primary" href="javascript:void(0)">
                                        <i className="fa fa-cog me-1 opacity-50"></i> Manage list
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-3 text-center">
                                <div className="mb-3">
                                    <i className="fa fab fa-twitter fa-4x opacity-25"></i>
                                </div>
                                <div className="fs-4 fw-semibold">+36 followers</div>
                                <div className="text-muted">You are doing great!</div>
                                <div className="pt-3">
                                    <a className="btn btn-primary" href="javascript:void(0)">
                                        <i className="fa fa-users me-1 opacity-50"></i> Check them out
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-3 text-center">
                                <div className="mb-3">
                                    <i className="fa fa-check fa-4x opacity-25"></i>
                                </div>
                                <div className="fs-4 fw-semibold">Business Plan</div>
                                <div className="text-muted">This is your current active plan</div>
                                <div className="pt-3">
                                    <a className="btn btn-primary" href="javascript:void(0)">
                                        <i className="fa fa-arrow-up me-1 opacity-50"></i> Upgrade to VIP
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-md-6">
                    <a className="block-rounded block-link-shadow block overflow-hidden" href="javascript:void(0)">
                        <div className="block-content block-content-full">
                            <i className="si si-briefcase fa-2x opacity-25"></i>
                            <div className="row g-5 py-3">
                                <div className="border-end col-6 text-end">
                                    <div>
                                        <div className="fs-3 fw-semibold">16</div>
                                        <div className="fs-sm fw-semibold text-uppercase text-muted">Projects</div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div>
                                        <div className="fs-3 fw-semibold">2</div>
                                        <div className="fs-sm fw-semibold text-uppercase text-muted">Active</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
                <div className="col-md-6">
                    <a className="block-rounded block-link-shadow block overflow-hidden" href="javascript:void(0)">
                        <div className="block-content block-content-full">
                            <div className="text-end">
                                <i className="si si-users fa-2x opacity-25"></i>
                            </div>
                            <div className="row g-5 py-3">
                                <div className="border-end col-6 text-end">
                                    <div>
                                        <div className="fs-3 fw-semibold text-info">63250</div>
                                        <div className="fs-sm fw-semibold text-uppercase text-muted">Accounts</div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div>
                                        <div className="fs-3 fw-semibold text-success">97%</div>
                                        <div className="fs-sm fw-semibold text-uppercase text-muted">Active</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
            <div className="row">
                <div className="col-md-4 col-xl-2 col-6">
                    <a className="block-rounded block-link-shadow block text-center" href="be_pages_generic_inbox.html">
                        <div className="block-content ribbon ribbon-bookmark ribbon-primary ribbon-left">
                            <div className="ribbon-box">15</div>
                            <p className="my-3">
                                <i className="si si-envelope-letter fa-2x"></i>
                            </p>
                            <p className="fw-semibold">Inbox</p>
                        </div>
                    </a>
                </div>
                <div className="col-md-4 col-xl-2 col-6">
                    <a className="block-rounded block-link-shadow block text-center" href="be_pages_generic_profile.html">
                        <div className="block-content">
                            <p className="my-3">
                                <i className="si si-user fa-2x"></i>
                            </p>
                            <p className="fw-semibold">Profile</p>
                        </div>
                    </a>
                </div>
                <div className="col-md-4 col-xl-2 col-6">
                    <a className="block-rounded block-link-shadow block text-center" href="be_pages_forum_categories.html">
                        <div className="block-content ribbon ribbon-bookmark ribbon-primary ribbon-left">
                            <div className="ribbon-box">3</div>
                            <p className="my-3">
                                <i className="si si-bubbles fa-2x"></i>
                            </p>
                            <p className="fw-semibold">Forum</p>
                        </div>
                    </a>
                </div>
                <div className="col-md-4 col-xl-2 col-6">
                    <a className="block-rounded block-link-shadow block text-center" href="be_pages_generic_search.html">
                        <div className="block-content">
                            <p className="my-3">
                                <i className="si si-magnifier fa-2x"></i>
                            </p>
                            <p className="fw-semibold">Search</p>
                        </div>
                    </a>
                </div>
                <div className="col-md-4 col-xl-2 col-6">
                    <a className="block-rounded block-link-shadow block text-center" href="be_comp_charts.html">
                        <div className="block-content">
                            <p className="my-3">
                                <i className="si si-bar-chart fa-2x"></i>
                            </p>
                            <p className="fw-semibold">Live Stats</p>
                        </div>
                    </a>
                </div>
                <div className="col-md-4 col-xl-2 col-6">
                    <a className="block-rounded block-link-shadow block text-center" href="javascript:void(0)">
                        <div className="block-content">
                            <p className="my-3">
                                <i className="si si-settings fa-2x"></i>
                            </p>
                            <p className="fw-semibold">Settings</p>
                        </div>
                    </a>
                </div>
            </div>
        </>
    );
}
