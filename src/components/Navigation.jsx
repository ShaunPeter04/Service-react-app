import React from 'react'
import { Link } from 'react-router-dom'

const Navigation = () => {
    return (
        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary border-opacity-25 py-3">
                <div className="container">
                    {/* Brand */}
                    <Link className="navbar-brand fw-bold text-uppercase d-flex align-items-center" to="/" style={{ letterSpacing: '1px' }}>
                        <i className="bi bi-car-front-fill me-2 text-primary fs-4"></i>
                        <span>Auto<span className="text-primary">Manager</span></span>
                    </Link>

                    {/* Toggles */}
                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Nav Links */}
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav ms-auto align-items-lg-center gap-2 mt-3 mt-lg-0">
                            <Link className="btn btn-primary ms-lg-2 px-3 dynamic-nav-btn" to="/">
                                <i className="bi bi-plus-circle me-1"></i> Register Service
                            </Link>
                            <Link className="nav-link px-3" to="/search">Search Request</Link>
                            <Link className="nav-link px-3" to="/view">View Requests</Link>
                            <Link className="nav-link px-3 text-danger-hover" to="/delete">Delete Request</Link>
                            {/* Highlighted Primary Action */}

                        </div>
                    </div>
                </div>
            </nav>

        </div >
    )
}

export default Navigation