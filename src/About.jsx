import { useState } from "react";

export default function About(props) {
    let [myStyle, setMyStyle] = useState({
        color: "black",
        backgroundColor: "white"
    })
    const [btnColor, setBtnColor] = useState("Enable Dark mode")

    const toggleTheme = () => {
        if (myStyle.color == "black") {
            setMyStyle({
                color: "white",
                backgroundColor: "black"
            })
            setBtnColor("Enable Light mode")
        }
        else {
            setMyStyle({
                color: "black",
                backgroundColor: "white"
            })
            setBtnColor("Enable Dark mode")
        }
    }

    return (
        <div className="accordion" id="accordionExample" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
            <div className="accordion-item container" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                <h2 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                        Accordion Item #1
                    </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div className="accordion-body" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                        <strong>This is the first item’s accordion body.</strong> It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                    </div>
                </div>
            </div>
            <div className="accordion-item container" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                        Accordion Item #2
                    </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div className="accordion-body" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                        <strong>This is the second item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                    </div>
                </div>
            </div>
            <div className="accordion-item container" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>Accordion Item #3</button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div className="accordion-body" style={{myStyle, backgroundColor: props.mode === "light" ? "white" : "#282727", color: props.mode === "light"? "black" : "white"}}>
                        <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                    </div>
                </div>
            </div>
            <div className="container">
                <button className="btn btn-primary my-2" onClick={toggleTheme}>{btnColor}</button>
            </div>
        </div>
    );
}
