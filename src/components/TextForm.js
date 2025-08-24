import React ,{useState} from 'react'

export default function TextForm(props) {
  const handleUpClick =()=>{
    //console.log("Uppercase is clikcked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to uppercase!","success");

  }
const handleLoClick =()=>{
   // console.log("Lower is clikcked" + text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to lowercase!","success");

  }

  const handleOnChange =(event)=>{
    console.log("On Change");
    setText(event.target.value);
  }
  const handleCopy = ()=>{
    var text = document.getElementById("myBox");
    text.select();
    text.setSelectionRange(0,999);
    navigator.clipboard.writeText(text.value);
        props.showAlert("Copied to clipboard!","success");

  }
  const handleClearClick = ()=>{
    let newText = '';
    setText(newText)
  }
  const [text, setText] = useState('');

  return (
    <>
    <div className="container" style={{color:(props.mode)==='dark'?'white':'black'}}>
        <h1 >{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:(props.mode)==='light'?'white':'grey'}} id="myBox" rows="8"></textarea>

        </div>
        <button className="btn btn-primary mx-3" onClick={handleUpClick}>Convert To Uppercase</button>
        <button className="btn btn-primary mx-3" onClick={handleLoClick}>Convert To Lowercase</button>
        <button className="btn btn-primary mx-3" onClick={handleClearClick}>Clear Text</button>
        <button className="btn btn-primary mx-3" onClick={handleCopy}>Copy Text</button>


    </div>
    <div className="container my-4" style={{color:(props.mode)==='dark'?'white':'black'}}>
      <h2>Your text summary</h2>
      <p>{text.split(" ").length-1 }words and {text.length} characters</p>
    </div>
    
    </>
  )
}
