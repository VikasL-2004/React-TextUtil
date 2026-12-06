
import React, { useState } from 'react';

export default function TextFrom(props) {

  // State to store the text entered by the user
  const [text, setText] = useState('');

  // Stores the original text before conversion
  const [originalText, setOriginalText] = useState('');

  // Stores text displayed in Preview
  const [previewText, setPreviewText] = useState('');


  // Convert text into UPPERCASE
  const handelUpClick = () => {

    if (text.trim().length === 0) {
      props.showAlert('Please enter some text first', 'warning');
      return;
    }

    setText(text.toUpperCase());

    props.showAlert('Text is converted to UpperCase', 'success');
  };


  // Convert text into lowercase
  const handelLowClick = () => {

    if (text.trim().length === 0) {
      props.showAlert('Please enter some text first', 'warning');
      return;
    }

    setText(text.toLowerCase());

    props.showAlert('Text is converted to LowerCase', 'success');
  };


  // Restore the original user-entered text
  const handelOrg = () => {

    if (originalText.trim().length === 0) {
      props.showAlert('No original text available', 'warning');
      return;
    }

    setText(originalText);

    props.showAlert('Original text is restored', 'success');
  };


  // Clear textarea, original text and preview
  const handelClear = () => {

    setText('');
    setOriginalText('');
    setPreviewText('');

    props.showAlert('Text is cleared', 'success');
  };


  // Update text whenever user types
  const Enter = (e) => {

    const newText = e.target.value;

    setText(newText);

    // Save the latest manually entered text
    // This value will not change during uppercase/lowercase conversion
    setOriginalText(newText);
  };


  // Preview the current text
  const Privew = () => {

    if (text.trim().length === 0) {

      props.showAlert(
        'Please enter your text before preview.',
        'danger'
      );

      return;
    }

    setPreviewText(text);

    props.showAlert('Text is previewed', 'success');
  };


  // Remove preview text
  const pRemove = () => {

    setPreviewText('');

    props.showAlert('Preview removed', 'success');
  };


  // Calculate total words
  const wordCount = text.trim() === ''
    ? 0
    : text.trim().split(/\s+/).length;


  // Estimate reading time (200 words per minute)
  const readingTime = wordCount * 0.3;


  return (
    <>

      {/* Heading */}
      <h3
        style={{
          textAlign: 'center',
          color: props.mode === 'dark'
            ? 'rgb(161 166 166)'
            : '#212529'
        }}
      >
        {props.heading}
      </h3>


      {/* Textarea */}
      <div
        className="form-field"
        style={{
          marginTop: '20px',
          alignItems: 'center'
        }}
      >

        <textarea
          className="form-control"
          id="exampleFormControlTextarea2"
          value={text}
          rows="8"
          placeholder="Enter your text here..."

          style={{
            width: '100%',
            backgroundColor: props.mode === 'dark'
              ? '#495057'
              : 'white',

            color: props.mode === 'dark'
              ? 'white'
              : 'black'
          }}

          onChange={Enter}
        />

      </div>


      {/* Text operation buttons */}
      <div
        className="my-2"
        style={{
          width: '100%',
          display: 'flex',
          minHeight: '100px',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: props.mode === 'dark'
            ? '#495057'
            : 'darkgray',
          borderRadius: '20px',
          flexWrap: 'wrap',
          gap: '10px',
          padding: '15px'
        }}
      >

        {/* Uppercase button */}
        <button
          type="button"
          className="btn btn-success"
          onClick={handelUpClick}
        >
          Upper Case
        </button>


        {/* Lowercase button */}
        <button
          type="button"
          className="btn btn-success"
          onClick={handelLowClick}
        >
          Lower Case
        </button>


        {/* Original text button */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handelOrg}
        >
          Original
        </button>


        {/* Clear button */}
        <button
          type="button"
          className="btn btn-danger"
          onClick={handelClear}
        >
          Clear
        </button>


        {/* Preview button */}
        <button
          type="button"
          className="btn btn-primary"
          onClick={Privew}
        >
          Preview
        </button>

      </div>


      {/* Text summary */}
      <div
        className="info my-3"
        style={{
          color: props.mode === 'dark' ? 'white' : 'black'
        }}
      >

        <h4>Your Text Summary Is Here</h4>

        <p>
          {text.length} Characters, {wordCount} Words
        </p>

        <p>
          Estimated Reading Time: {readingTime.toFixed(2)} Seconds
        </p>


        {/* Preview section */}
        <div>

          <h2>Preview Of Your Text</h2>

          <div
            className="preview my-2 p-3"
            style={{
              minHeight: '80px',
              border: '1px solid gray',
              borderRadius: '10px',

              backgroundColor: props.mode === 'dark'
                ? '#353e3e'
                : '#f8f9fa',

              color: props.mode === 'dark'
                ? 'white'
                : 'black',

              whiteSpace: 'pre-wrap'
            }}
          >

            {/* Display preview text */}
            {previewText || 'Nothing to preview yet.'}

          </div>


          {/* Remove preview button */}
          <button
            type="button"
            className="btn btn-secondary my-2"
            onClick={pRemove}
            disabled={!previewText}
          >
            Remove Preview
          </button>

        </div>

      </div>

    </>
  );
}
