export default function Footer() {
    return (
        <footer id="page-footer">
            <div className="content py-3">
                <div className="row fs-sm">
                    <div className="col-sm-6 order-sm-2 text-sm-end py-1 text-center">
                        Crafted with <i className="fa fa-heart text-danger"></i> by{' '}
                        <a className="fw-semibold" href="https://pixelcave.com" target="_blank">
                            pixelcave
                        </a>
                    </div>
                    <div className="col-sm-6 order-sm-1 text-sm-start py-1 text-center">
                        <a className="fw-semibold" href="https://pixelcave.com/products/codebase" target="_blank">
                            Codebase 5.7
                        </a>{' '}
                        &copy; <span data-toggle="year-copy"></span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
