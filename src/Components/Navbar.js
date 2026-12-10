import { Link } from 'react-router-dom';
import React from 'react';
import PropTypes from 'prop-types';

// Quick background colors shown as round swatches
const PRESET_COLORS = [
  { name: 'Blush', value: '#ffe5ec' },
  { name: 'Sky', value: '#e0f7fa' },
  { name: 'Mint', value: '#e8f5e9' },
  { name: 'Sand', value: '#fff3cd' },
  { name: 'Lavender', value: '#ede7f6' }
];

export default function Navbar({
  home = 'Home',
  aboutLabel = 'About',
  brand = 'TextUtil',
  mode = 'light',
  modeLabel = 'Light',
  userColor = '',
  setUserColor,
  changeColor,
  applyColor,
  resetColor,
  toggleMode
}) {
  const isDark = mode === 'dark';

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        isDark ? 'bg-dark navbar-dark' : 'bg-light navbar-light'
      }`}
    >
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          {brand}
        </Link>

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

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                {home}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                {aboutLabel}
              </Link>
            </li>
          </ul>

          {/* Preset color swatches */}
          <div
            className="d-flex align-items-center gap-2 me-3"
            role="group"
            aria-label="Background color presets"
          >
            {PRESET_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                title={c.name}
                aria-label={`Use ${c.name} background`}
                onClick={() => applyColor(c.value)}
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: c.value,
                  border: '1px solid #adb5bd',
                  padding: 0,
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>

          {/* Custom color form */}
          <form
            className="d-flex align-items-center"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              changeColor();
            }}
          >
            <input
              className="form-control"
              id="editableTags"
              placeholder="Enter Color"
              aria-label="Background color"
              value={userColor}
              onChange={(e) => setUserColor(e.target.value)}
              style={{
                border: '1px solid #ced4da',
                borderRadius: '4px',
                width: '110px',
                fontSize: '14px',
                backgroundColor: isDark ? 'rgb(161 166 166)' : 'white',
                color: 'black'
              }}
            />

            <button type="submit" className="btn btn-outline-success mx-2">
              Apply
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={resetColor}
            >
              Reset
            </button>

            <div
              className={`form-check form-switch mx-3 text-${
                isDark ? 'light' : 'dark'
              }`}
            >
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="switchCheckDefault"
                checked={isDark}
                onChange={toggleMode}
              />
              <label className="form-check-label" htmlFor="switchCheckDefault">
                {modeLabel}
              </label>
            </div>
          </form>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  home: PropTypes.string,
  aboutLabel: PropTypes.string,
  brand: PropTypes.string,
  mode: PropTypes.string,
  modeLabel: PropTypes.string,
  userColor: PropTypes.string,
  setUserColor: PropTypes.func.isRequired,
  changeColor: PropTypes.func.isRequired,
  applyColor: PropTypes.func.isRequired,
  resetColor: PropTypes.func.isRequired,
  toggleMode: PropTypes.func.isRequired
};
