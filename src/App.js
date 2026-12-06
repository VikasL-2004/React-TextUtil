
import './App.css';
import React, { useState } from 'react';

import Alert from './Components/Alert';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextFrom from './Components/TextFrom';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {

  // State for dark and light mode
  const [mode, setMode] = useState("light");
  const [Text, setText] = useState("Light");

  // State for alert messages
  const [alert, setAlert] = useState(null);

  // State for custom background color
  const [userColor, setUserColor] = useState("");

  // Function to toggle dark and light mode
  const togelMode = () => {

    if (mode === 'light') {

      setMode('dark');

      document.body.style.backgroundColor = '#353e3e76';
      document.body.style.color = "white";

      setText("Dark");

      showAlert("Hi, Dark mode is on", "success");

    } else {

      setMode('light');

      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";

      setText("Light");

      showAlert("Hi, Light mode is on", "success");
    }
  };

  // Function to change background color
  const changeColor = () => {

    const color = userColor.trim();

    if (color !== "" && CSS.supports("background-color", color)) {

      document.body.style.backgroundColor = color;

      showAlert("Background color changed successfully!", "success");

    } else {

      showAlert("Invalid color entered!", "danger");
    }
  };

  // Function to display alert
  const showAlert = (message, type) => {

    setAlert({
      message: message,
      type: type
    });

    // Automatically hide alert after 2 seconds
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  return (
    <Router>

      {/* Navigation bar */}
      <Navbar
        ome="Home"
        lick="About"
        bran="TextUtil"
        mode={mode}
        Text={Text}
        togelMode={togelMode}
        userColor={userColor}
        setUserColor={setUserColor}
        changeColor={changeColor}
      />

      {/* Alert component */}
      <Alert alert={alert} />

      {/* Application routes */}
      <Routes>

        {/* Home page */}
        <Route  path="/"  exact element={<TextFrom  heading="Text enter here"  mode={mode}  showAlert={showAlert} /> } />

        {/* About page */}
        <Route  path="/about"  element={<About />}  />  
        
      </Routes>

    </Router>
  );
}

export default App;
