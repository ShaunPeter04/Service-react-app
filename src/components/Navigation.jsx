import React from 'react'

const Navigation = () => {
    return (
        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary border-opacity-25 py-3">
                <div className="container">
                    {/* Brand */}
                    <a className="navbar-brand fw-bold text-uppercase d-flex align-items-center" href="/" style={{ letterSpacing: '1px' }}>
                        <i className="bi bi-car-front-fill me-2 text-primary fs-4"></i>
                        <span>Auto<span className="text-primary">Manager</span></span>
                    </a>

                    {/* Toggles */}
                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Nav Links */}
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav ms-auto align-items-lg-center gap-2 mt-3 mt-lg-0">
                            <a className="btn btn-primary ms-lg-2 px-3 dynamic-nav-btn" href="/">
                                <i className="bi bi-plus-circle me-1"></i> Register Service
                            </a>
                            <a className="nav-link px-3" href="/search">Search Request</a>
                            <a className="nav-link px-3" href="/view">View Requests</a>
                            <a className="nav-link px-3 text-danger-hover" href="/delete">Delete Request</a>
                            {/* Highlighted Primary Action */}

                        </div>
                    </div>
                </div>
            </nav>

        </div >
    )
}

export default Navigation