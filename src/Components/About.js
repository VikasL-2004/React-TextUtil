
import React from 'react';

export default function About(props) {

  // Check whether dark mode is enabled
  const isDark = props.mode === 'dark';

  // Common styling for About page
  const mode = {
    backgroundColor: isDark ? '#212529' : 'white',
    color: isDark ? 'white' : 'black',
    border: isDark ? '1px solid #555' : '1px solid #dee2e6'
  };


  return (
    <>

      {/* About heading */}
      <div className="container my-3">

        <h2 style={{ color: mode.color }}>
          About TextUtil
        </h2>

        <p style={{ color: mode.color }}>
          TextUtil is a simple React application that helps users
          manipulate, convert and preview their text.
        </p>


        {/* Accordion container */}
        <div className="accordion my-3">

          {/* Accordion Item 1 */}
          <details
            className="accordion-item"
            name="accordionExample"
            open
            style={mode}
          >

            <summary
              className="accordion-header"
              style={mode}
            >
              Accordion Item #1

              <svg
                className="accordion-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>

            </summary>

            <div
              className="accordion-body"
              style={mode}
            >
              <strong>Text Conversion</strong>

              <p>
                TextUtil allows you to convert text into uppercase
                and lowercase and restore your original text.
              </p>
            </div>

          </details>


          {/* Accordion Item 2 */}
          <details
            className="accordion-item"
            name="accordionExample"
            style={mode}
          >

            <summary
              className="accordion-header"
              style={mode}
            >
              Accordion Item #2

              <svg
                className="accordion-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>

            </summary>

            <div
              className="accordion-body"
              style={mode}
            >
              <strong>Word and Character Counter</strong>

              <p>
                TextUtil calculates the total number of words
                and characters in your text.
              </p>
            </div>

          </details>


          {/* Accordion Item 3 */}
          <details
            className="accordion-item"
            name="accordionExample"
            style={mode}
          >

            <summary
              className="accordion-header"
              style={mode}
            >
              Accordion Item #3

              <svg
                className="accordion-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>

            </summary>

            <div
              className="accordion-body"
              style={mode}
            >
              <strong>Text Preview</strong>

              <p>
                Users can preview their converted text and
                remove the preview whenever required.
              </p>
            </div>

          </details>

        </div>

      </div>

    </>
  );
}
