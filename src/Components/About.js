import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ITEMS = [
  {
    title: 'Analyze Your text',
    heading: 'Text Analysis',
    body: 'TextUtil gives you a way to analyze your text quickly and efficiently. It shows the word count, character count, sentence count, line count and your longest word.'
  },
  {
    title: 'Free to use',
    heading: 'Word and Character Counter',
    body: 'TextUtil is a free character counter tool that provides instant character count and word count statistics for a given text. It is suitable for writing text with a word or character limit.'
  },
  {
    title: 'Browser Compatible',
    heading: 'Browser Compatible',
    body: 'This word counter works in modern web browsers such as Chrome, Firefox, Edge, Safari and Opera. It suits counting characters for social posts, blogs, books, essays and more.'
  }
];

export default function About({ mode }) {
  const isDark = mode === 'dark';

  const style = {
    backgroundColor: isDark ? '#212529' : 'white',
    color: isDark ? 'white' : 'black',
    border: isDark ? '1px solid #555' : '1px solid #dee2e6'
  };

  // Indexes of the accordion items that are open
  const [openItems, setOpenItems] = useState([0]);

  const toggleItem = (index) => {
    setOpenItems((open) =>
      open.includes(index) ? open.filter((i) => i !== index) : [...open, index]
    );
  };

  const expandAll = () => setOpenItems(ITEMS.map((_, i) => i));
  const collapseAll = () => setOpenItems([]);

  const allOpen = openItems.length === ITEMS.length;
  const allClosed = openItems.length === 0;

  return (
    <div className="container my-3">
      <h2 style={{ color: style.color }}>About TextUtil</h2>

      <p style={{ color: style.color }}>
        TextUtil is a simple React application that helps users manipulate,
        convert and preview their text.
      </p>

      <div className="d-flex flex-wrap gap-2 my-3">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={expandAll}
          disabled={allOpen}
        >
          Expand all
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={collapseAll}
          disabled={allClosed}
        >
          Collapse all
        </button>
        <Link className="btn btn-success ms-auto" to="/">
          Try TextUtil
        </Link>
      </div>

      <div className="accordion my-3">
        {ITEMS.map((item, index) => (
          <details
            key={item.title}
            className="accordion-item"
            open={openItems.includes(index)}
            style={style}
          >
            <summary
              className="accordion-header"
              style={style}
              onClick={(e) => {
                // Let React control open/close so Expand all works
                e.preventDefault();
                toggleItem(index);
              }}
            >
              {item.title}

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

            <div className="accordion-body" style={style}>
              <strong>{item.heading}</strong>
              <p>{item.body}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
