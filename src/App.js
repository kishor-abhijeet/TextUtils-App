
import './App.css';
//  import About from './components/About';
import TextForm from './components/TextForm'

 import Navbar from './components/Navbar';
 import Alert from './components/Alert';
 import React,{ useState } from 'react';
 
//  import {
//   BrowserRouter as Router,
//   Switch,
//   Route
// } from "react-router-dom";
  // import TextForm from './components/TextForm';
function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type
    })
  }
  const toggleMode = ()=>{
    if(mode === 'light'){
      setMode  ('dark')
      document.body.style.backgroundColor = 'grey';
      showAlert("Dark mode has been  enabled", "success")
      document.title="Textutil- dark mode enabled";

    }
        
    else{
      setMode ('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been  enabled", "Success")
      document.title="Textutil- Light mode enabled";
    }
  }
  return (

    <>
      {/* <Router> */}
        <Navbar title = "TextUtils" mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <div className="container" my-3>
        {/* <Switch>
          <Route exact path="/about">
            <About />
          </Route>
          */}
          {/* <Route exact path="/"> */}
            <TextForm  showAlert= {showAlert} heading="Enter the Text" mode={mode}/>

          {/* </Route> */}
        {/* </Switch> */}
          {/* <About/> */}
       
      </div>
      {/* </Router> */}
     
  </>
  );
}

export default App;
