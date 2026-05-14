import { useState } from "react";

function TextForm(props) {
    let [text, setText] = useState("");
    const handleUpClick = () => (
        setText(text.toLocaleUpperCase())
    )

    const handleClear = () => (
        setText("")
    )

    const handleCopy = () => {
        let text = document.querySelector("#myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
    }

    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(""));
    }

    return (
        <>
            <div className='container'>
                <h1>{props.heading}</h1>
                <textarea className="form-control" id="myBox" rows="8" placeholder="Enter text here..." onChange={(e) => { setText(e.target.value); }} value={text} style={{ backgroundColor: props.mode === "light" ? "white" : "#353535", color: props.mode === "light" ? "black" : "white" }}></textarea>
                <button className="btn my-2 bg-black text-white mx-1" onClick={handleUpClick} > Convert to Uppercase </button>
                <button className="btn my-2 bg-black text-white mx-1 " onClick={() => { setText(text.toLocaleLowerCase()); }}> Convert to Lowercase </button>
                <button className="btn my-2 bg-black text-white mx-1" onClick={handleClear}>Clear!</button>
                <button className="btn my-2 bg-black text-white mx-1" onClick={handleCopy}>Copy</button>
                <button className="btn my-2 bg-black text-white mx-1" onClick={handleExtraSpaces}>Remove spaces</button>

                <h2>Your Text Summary</h2>
                <p> {text.split(" ").length} Words and {text.length} characters </p>
                <p> You can read these words in {0.008 * text.split(" ").length} minutes </p>
                <h2>Preview</h2>
                <p className="my-3">{text.length>0?text:"Enter text in the textbox above to preview."}</p>
            </div>
        </>
    );
}

export default TextForm;
