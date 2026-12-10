import React, { useState, useEffect } from 'react';

// Defined outside TextFrom so React keeps the same component between renders.
// (Defining it inside made the inputs lose focus after every keystroke.)
function Group({ label, isDark, children }) {
  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          fontSize: '13px',
          marginBottom: '6px',
          color: isDark ? '#dee2e6' : '#212529'
        }}
      >
        {label}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {children}
      </div>
    </div>
  );
}

export default function TextFrom(props) {
  const { mode, showAlert } = props;
  const isDark = mode === 'dark';

  const [text, setText] = useState('');
  const [originalText, setOriginalText] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [history, setHistory] = useState([]); // previous versions for Undo
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [speaking, setSpeaking] = useState(false);

  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Stop speech if the user leaves the page
  useEffect(() => {
    return () => {
      if (canSpeak) window.speechSynthesis.cancel();
    };
  }, [canSpeak]);

  const isEmpty = text.trim().length === 0;

  // Runs a text transformation, saves history for Undo and shows an alert
  const transform = (fn, message) => {
    if (isEmpty) {
      showAlert('Please enter some text first', 'warning');
      return;
    }
    const result = fn(text);
    if (result === text) {
      showAlert('Nothing to change', 'warning');
      return;
    }
    setHistory((h) => [...h.slice(-49), text]);
    setText(result);
    showAlert(message, 'success');
  };

  const handleUpClick = () =>
    transform((t) => t.toUpperCase(), 'Text is converted to UpperCase');

  const handleLowClick = () =>
    transform((t) => t.toLowerCase(), 'Text is converted to LowerCase');

  const handleTitleCase = () =>
    transform(
      (t) =>
        t
          .toLowerCase()
          .replace(/(^|\s)(\S)/g, (m, space, ch) => space + ch.toUpperCase()),
      'Each word is capitalized'
    );

  const handleSentenceCase = () =>
    transform(
      (t) =>
        t
          .toLowerCase()
          .replace(/(^\s*|[.!?]\s+)([a-z])/g, (m, lead, ch) => lead + ch.toUpperCase()),
      'Text is converted to Sentence case'
    );

  const handleReverse = () =>
    transform((t) => Array.from(t).reverse().join(''), 'Text is reversed');

  const handleExtraSpaces = () =>
    transform(
      (t) => t.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(),
      'Extra spaces are removed'
    );

  const handleLineBreaks = () =>
    transform(
      (t) => t.replace(/\s*\n+\s*/g, ' ').trim(),
      'Line breaks are removed'
    );

  const handleReplaceAll = () => {
    if (isEmpty) {
      showAlert('Please enter some text first', 'warning');
      return;
    }
    if (findText === '') {
      showAlert('Enter the word you want to find', 'warning');
      return;
    }
    const matches = text.split(findText).length - 1;
    if (matches === 0) {
      showAlert(`"${findText}" was not found`, 'warning');
      return;
    }
    setHistory((h) => [...h.slice(-49), text]);
    setText(text.split(findText).join(replaceText));
    showAlert(`Replaced ${matches} match${matches > 1 ? 'es' : ''}`, 'success');
  };

  const handleUndo = () => {
    if (history.length === 0) {
      showAlert('Nothing to undo', 'warning');
      return;
    }
    setText(history[history.length - 1]);
    setHistory(history.slice(0, -1));
    showAlert('Last change is undone', 'success');
  };

  const handleOrg = () => {
    if (originalText.trim().length === 0) {
      showAlert('No original text available', 'warning');
      return;
    }
    setHistory((h) => [...h.slice(-49), text]);
    setText(originalText);
    showAlert('Original text is restored', 'success');
  };

  const handleCopy = async () => {
    if (isEmpty) {
      showAlert('Nothing to copy', 'warning');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showAlert('Text is copied to clipboard', 'success');
    } catch (err) {
      showAlert('Copy failed. Please allow clipboard access.', 'danger');
    }
  };

  const handleDownload = () => {
    if (isEmpty) {
      showAlert('Nothing to download', 'warning');
      return;
    }
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'textutil.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showAlert('Text is downloaded as textutil.txt', 'success');
  };

  const handleSpeak = () => {
    if (!canSpeak) {
      showAlert('Speech is not supported in this browser', 'danger');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    if (isEmpty) {
      showAlert('Nothing to read aloud', 'warning');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const handleClear = () => {
    if (canSpeak) window.speechSynthesis.cancel();
    setSpeaking(false);
    setText('');
    setOriginalText('');
    setPreviewText('');
    setHistory([]);
    showAlert('Text is cleared', 'success');
  };

  const handleChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    setOriginalText(newText); // last manually typed text
  };

  const handlePreview = () => {
    if (isEmpty) {
      showAlert('Please enter your text before preview.', 'danger');
      return;
    }
    setPreviewText(text);
    showAlert('Text is previewed', 'success');
  };

  const handleRemovePreview = () => {
    setPreviewText('');
    showAlert('Preview removed', 'success');
  };

  // Stats
  const words = text.trim() === '' ? [] : text.trim().split(/\s+/);
  const wordCount = words.length;
  const sentenceCount = (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).filter(
    (s) => s.trim().length > 0
  ).length;
  const lineCount = text === '' ? 0 : text.split('\n').length;
  const longestWord = words.reduce(
    (a, w) => {
      const clean = w.replace(/[^\p{L}\p{N}'-]/gu, '');
      return clean.length > a.length ? clean : a;
    },
    ''
  );
  const readingSeconds = wordCount * 0.3; // about 200 words per minute

  const panelBg = isDark ? '#495057' : 'darkgray';
  const textColor = isDark ? 'white' : 'black';
  const inputStyle = {
    backgroundColor: isDark ? '#495057' : 'white',
    color: textColor
  };


  return (
    <>
      <h3
        style={{
          textAlign: 'center',
          color: isDark ? 'rgb(161 166 166)' : '#212529'
        }}
      >
        {props.heading}
      </h3>

      <div className="form-field" style={{ marginTop: '20px' }}>
        <textarea
          className="form-control"
          id="exampleFormControlTextarea2"
          value={text}
          rows="8"
          placeholder="Enter your text here..."
          style={{ width: '100%', ...inputStyle }}
          onChange={handleChange}
        />
      </div>

      {/* Buttons, grouped by what they do */}
      <div
        className="my-2"
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          backgroundColor: panelBg,
          borderRadius: '20px',
          padding: '15px'
        }}
      >
        <Group isDark={isDark} label="Change case">
          <button type="button" className="btn btn-success" onClick={handleUpClick}>
            Upper Case
          </button>
          <button type="button" className="btn btn-success" onClick={handleLowClick}>
            Lower Case
          </button>
          <button type="button" className="btn btn-success" onClick={handleTitleCase}>
            Title Case
          </button>
          <button type="button" className="btn btn-success" onClick={handleSentenceCase}>
            Sentence case
          </button>
        </Group>

        <Group isDark={isDark} label="Clean up">
          <button type="button" className="btn btn-info" onClick={handleExtraSpaces}>
            Remove Extra Spaces
          </button>
          <button type="button" className="btn btn-info" onClick={handleLineBreaks}>
            Remove Line Breaks
          </button>
          <button type="button" className="btn btn-info" onClick={handleReverse}>
            Reverse
          </button>
        </Group>

        <Group isDark={isDark} label="Find and replace">
          <input
            type="text"
            className="form-control"
            placeholder="Find"
            aria-label="Text to find"
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            style={{ width: '150px', ...inputStyle }}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Replace with"
            aria-label="Replacement text"
            value={replaceText}
            onChange={(e) => setReplaceText(e.target.value)}
            style={{ width: '150px', ...inputStyle }}
          />
          <button type="button" className="btn btn-warning" onClick={handleReplaceAll}>
            Replace All
          </button>
        </Group>

        <Group isDark={isDark} label="Save and share">
          <button type="button" className="btn btn-dark" onClick={handleCopy}>
            Copy
          </button>
          <button type="button" className="btn btn-dark" onClick={handleDownload}>
            Download .txt
          </button>
          <button
            type="button"
            className={`btn ${speaking ? 'btn-outline-danger' : 'btn-dark'}`}
            onClick={handleSpeak}
          >
            {speaking ? 'Stop Reading' : 'Read Aloud'}
          </button>
        </Group>

        <Group isDark={isDark} label="Undo and reset">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleUndo}
            disabled={history.length === 0}
          >
            Undo
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleOrg}>
            Original
          </button>
          <button type="button" className="btn btn-primary" onClick={handlePreview}>
            Preview
          </button>
          <button type="button" className="btn btn-danger" onClick={handleClear}>
            Clear
          </button>
        </Group>
      </div>

      {/* Summary */}
      <div className="info my-3" style={{ color: textColor }}>
        <h4>Your Text Summary Is Here</h4>

        <p>
          {wordCount} Words, {text.trimEnd().length} Characters, {sentenceCount}{' '}
          {sentenceCount === 1 ? 'Sentence' : 'Sentences'}, {lineCount}{' '}
          {lineCount === 1 ? 'Line' : 'Lines'}
        </p>
        <p>Estimated Reading Time: {readingSeconds.toFixed(2)} Seconds</p>
        <p>Longest Word: {longestWord || 'None yet'}</p>

        <div>
          <h2>Preview Of Your Text</h2>

          <div
            className="preview my-2 p-3"
            style={{
              minHeight: '80px',
              border: '1px solid gray',
              borderRadius: '10px',
              backgroundColor: isDark ? '#353e3e' : '#f8f9fa',
              color: textColor,
              whiteSpace: 'pre-wrap'
            }}
          >
            {previewText || 'Nothing to preview yet.'}
          </div>

          <button
            type="button"
            className="btn btn-secondary my-2"
            onClick={handleRemovePreview}
            disabled={!previewText}
          >
            Remove Preview
          </button>
        </div>
      </div>
    </>
  );
}
