
// Import React Router Link for navigation
import { Link } from 'react-router-dom';

// Import React and PropTypes
import React from 'react';
import PropTypes from 'prop-types';

export default function Navbar(props) {

  return (

    // Navbar background changes according to light/dark mode
    <nav
      className={`navbar navbar-expand-lg ${
        props.mode === 'dark'
          ? 'bg-dark navbar-dark'
          : 'bg-light navbar-light'
      }`}
    >

      <div className="container-fluid">

        {/* Brand name */}
        <Link className="navbar-brand" to="/">
          {props.bran}
        </Link>

        {/* Mobile navbar toggle button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar menu */}
        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            {/* Home link */}
            <li className="nav-item">
              <Link className="nav-link" to="/">
                {props.ome}
              </Link>
            </li>

            {/* About link */}
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                {props.lick}
              </Link>
            </li>

          </ul>

          {/* Color changer form */}
          <form
            className="d-flex align-items-center"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              props.changeColor();
            }}
          >

            {/* Background color input */}
            <input
              className="form-control"
              id="editableTags"
              placeholder="Enter Color"
              value={props.userColor}
              onChange={(e) => props.setUserColor(e.target.value)}

              style={{
                border: '1px solid #ced4da',
                borderRadius: '4px',
                width: '110px',
                fontSize: '14px',

                backgroundColor:
                  props.mode === 'dark'
                    ? 'rgb(161 166 166)'
                    : 'white',

                color: 'black'
              }}
            />

            {/* Apply custom background color */}
            <button
              type="submit"
              className="btn btn-outline-success mx-2"
            >
              Apply
            </button>

            {/* Dark/light mode switch */}
            <div
              className={`form-check form-switch mx-3 text-${
                props.mode === 'light' ? 'dark' : 'light'
              }`}
            >

              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="switchCheckDefault"

                checked={props.mode === 'dark'}
                onChange={props.togelMode}
              />

              <label
                className="form-check-label"
                htmlFor="switchCheckDefault"
              >
                {props.Text}
              </label>

            </div>

          </form>

        </div>
      </div>
    </nav>
  );
}


// Define expected prop types
Navbar.propTypes = {

  ome: PropTypes.string,
  lick: PropTypes.string,
  bran: PropTypes.string,

  userColor: PropTypes.string,
  setUserColor: PropTypes.func,
  changeColor: PropTypes.func,

  togelMode: PropTypes.func,
  mode: PropTypes.string,
  Text: PropTypes.string

};


// Default prop values
Navbar.defaultProps = {

  ome: 'Home',
  lick: 'About',
  bran: 'TextUtil',
  mode: 'light',
  Text: 'Light',
  userColor: ''

};
