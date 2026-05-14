import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import NavBar from "./NavBar";
import TextForm from "./TextForm";
import About from "./About";

function App() {
    const [mode, setMode] = useState("light");

    const toggleMode = () => {
        if (mode === 'light') {
            setMode('dark')
            document.body.style.backgroundColor = '#282727'
            document.body.style.color = 'white'

        }
        else {
            setMode('light')
            document.body.style.backgroundColor = 'white'
            document.body.style.color = 'black'
        }
    }
    return (
        <>
            <NavBar title="TextUtils" mode={mode} toggleMode={toggleMode} />
            <TextForm heading="Enter Text to analyze" mode={mode} />
            {/* <About mode={mode} /> */}
        </>
    );
}

export default App;
