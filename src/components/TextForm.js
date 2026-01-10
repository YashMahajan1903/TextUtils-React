import React, { useState } from "react";



export default function TextForm(props){

//ToUppercase
    const [text , setText] = useState(' ');
const handleclick = () => {
        // console.log("Uppercase was clicked" + text );
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert('! Converted to UpperCase', 'success')
    }

//ToLowercase
const handleloclick = () => {
        // console.log("Uppercase was clicked" + text );
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert('! Converted to LowerCase', 'success ')

}

    

const handleonChange = (event) => {
        // console.log("Uppercase was clicked");
        setText(event.target.value);
    }

    //copy to clipboard
const handleCopy = () =>{
    let text = document.querySelector('#myBox')
    console.log('I am a copy');
    text.select();
    navigator.clipboard.writeText(text.value)
    props.showAlert('! Copied to clipboard', 'success')
}

const clearText = () =>{
    setText('')
     props.showAlert('! Text cleared', 'success')
}
// const handlevowel = () => {
    
//     for (let ch of text) {
//         if (
//             ch === "a" ||
//             ch === "e" ||
//             ch === "i" ||
//             ch === "o" ||
//             ch === "u"
//         ) {
//             count++;
//         }
//     } 
// };

    
    // text = "new text";//wrong way to change the state.
    // setText("new Text");//Correct way to change the state.
    return (
        <>
<div className="mb-3">
    <h1>{props.heading}</h1>
    <div className="mb-3">
   <textarea className="form-control" style =
   {{backgroundColor : props.mode ==='light'? 'white' :'#5a5d60ff' , color : props.mode==='light'? '#141516ff' :'#ffffff' }} value={text} onChange = {handleonChange} id="myBox" rows="8"></textarea>
   </div>
 <button className="btn btn-primary my-2 me-2" onClick={handleclick}>
  Convert to Uppercase
</button>

<button className="btn btn-primary my-2 me-2" onClick={handleloclick}>
  Convert to Lowercase
</button>

<button className="btn btn-primary my-2 me-2" onClick={handleCopy}>
  Copy text
</button>

<button className="btn btn-primary my-2" onClick={clearText}>
  Clear text
</button>

</div>
<div className="summary-container my-3" >
    <h2>Your text summary</h2>
    <p>your text has {text.split(" ").filter((ele) => {return ele.length !== 0}).length} words and {text.length} characters.</p>
    <p>{0.008 * text.split(" ").filter((ele) => {return ele.length !== 0}).length} Minutes to read .</p>
    <h2>Preview</h2>
    <p>{text.length > 0 ? text : "Enter the text you want to preview "}</p>
    
</div>
</>
);
} 


