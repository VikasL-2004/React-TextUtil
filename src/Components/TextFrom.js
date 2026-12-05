
import React, { useState } from 'react'

export default function TextFrom(props) {
  const handelUpClick = () => {
    let newText = text.toUpperCase();
    console.log("UpperCase");
    setText(newText);
    props.showAlert("Text is converted to UpperCase", "success");
  }

  const handelLowClick = () => {
    let newText = text.toLowerCase();
    console.log("LowerCase");
    setText(newText);
    props.showAlert("Text is converted to LowerCase", "success");
  }

  const handelOrg = () => {
    console.log("Original");
    setText(originalText);
    props.showAlert("Text is converted to Original", "success");
  }

  const handelClear = () => {
    let newText = '';
    console.log("Clear ");
    setText(newText);
    props.showAlert("Text is cleared", "success");
  }

  const Enter = (e) => {
    setText(e.target.value);
    console.log("User Entering Text");
    setOriginalText(e.target.value);
  }

  const Privew = () => {
    setPreviewText(text);

    if (text.trim().length === 0) {
      props.showAlert("Please enter your text before preview.", "danger");
    } else {
      console.log("Text is previewed");
      props.showAlert("Text is previewed", "success");
    }
  }

  const pRemove = () => {
    setPreviewText('');
  }

  const [text, setText] = useState('');
  const [originalText, setOriginalText] = useState('');
  const [previewText, setPreviewText] = useState('');

  return (
    <>
      <h3 style={{
        textAlign: 'center',
        color: props.mode === 'dark' ? 'rgb(161 166 166)' : 'dark'
      }}>
        {props.heading}
      </h3>

      <div className="form-field" style={{ marginTop: '20px', alignItems: 'center' }}>
        <textarea
          className="form-control"
          id="exampleFormControlTextarea2"
          value={text}
          rows="8"
          placeholder="Enter your text here..."
          style={{
            width: '100%',
            backgroundColor: props.mode === 'dark' ? 'rgb(161 166 166)' : 'white',
            color: props.mode === 'dark' ? 'white' : 'black'
          }}
          onChange={Enter}
        />
      </div>

      <div className="btn my-2" style={{
        width: '100%',
        display: 'flex',
        height: '100px',
        alignItems: 'center',
        backgroundColor: 'darkgray',
        borderRadius: '30px'
      }}>
        <div className="btn-group" style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-around'
        }}>
          <button type="button" className="btn-solid theme-primary mx-2"
            style={{ borderRadius: '20px', backgroundColor: '#65705a9f', color: 'white', height: '50px' }}
            onClick={handelUpClick}>Upper Case</button>

          <button type="button" className="btn-solid theme-secondary mx-2"
            style={{ borderRadius: '20px', backgroundColor: '#65705a9f', color: 'white', height: '50px' }}
            onClick={handelLowClick}>Lower Case</button>

          <button type="button" className="btn-outline theme-primary mx-2"
            style={{ borderRadius: '20px', backgroundColor: '#65705a9f', color: 'white', height: '50px' }}
            onClick={handelOrg}>Original</button>

          <button type="button" className="btn-outline theme-secondary mx-2"
            style={{ borderRadius: '20px', backgroundColor: '#65705a9f', color: 'white', height: '50px' }}
            onClick={handelClear}>clear</button>

          <button type="button" className="btn-outline theme-secondary mx-2"
            style={{ borderRadius: '20px', backgroundColor: '#65705a9f', color: 'white', height: '50px' }}
            onClick={Privew}>Preview</button>
        </div>
      </div>

      <div className="info my-2">
        <h4>Your Text Summary Is Here</h4>

        <p>
          {text.length} Characters, {text.trim() === '' ? 0 : text.trim().split(/\s+/).length} Words
        </p>

        <p>
          Time You Like get to read The Text: {(text.trim() === '' ? 0 : text.trim().split(/\s+/).length * 0.08)} Seconds
        </p>

        <span>
          <h2>Preview Of Your Text</h2>

          <div className="privew my-2">
            {previewText}

            <button className="privewRemove"
              style={{
                borderRadius: '20px',
                backgroundColor: '#65705a9f',
                color: 'white',
                height: '50px',
                width: '100px'
              }}
              onClick={pRemove}>
              Remove Preview
            </button>
          </div>
        </span>
      </div>
    </>
  )
}
