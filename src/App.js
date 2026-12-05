
import './App.css';
import Alert from './Components/Alert';
// import About from './Components/About';
import Navbar from './Components/Navbar';
import TextFrom from './Components/TextFrom';
import React, { useState } from 'react'

function App() {
  const [mode, setMode] = useState("light");
  const [Text, setText] = useState("Light");
  const [alert, setalert] = useState(null);
  const [userColor, setUserColor] = useState("");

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
      document.body.style.color = "Black";
      setText("Light");
      showAlert("Hi, Light mode is on", "success");
    }
  }

  // Function to change background color
  const changeColor = () => {
    const color = userColor.trim();

    if (CSS.supports("background-color", color) && color !== "") {
      document.body.style.backgroundColor = color;
      showAlert("Background color changed successfully!", "success");
    } else {
      showAlert("Invalid color entered!", "danger");
    }
  }

  // Function to show alert
  const showAlert = (message, type) => {
    setalert({
      message: message,
      type: type,
    });

    setTimeout(() => {
      setalert(null);
    }, 2000);
  }

  return (
    <>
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

      {/*<Alert notification="This website was created only for learning experiments. Please consider it a React learning project." />*/}

      <Alert alert={alert} />

      <div className="container">
        <TextFrom
          heading="Text enter here"
          mode={mode}
          alert={alert}
          showAlert={showAlert}
        />
      </div>

      {/* <About /> */}
    </>
  );
}

export default App;
