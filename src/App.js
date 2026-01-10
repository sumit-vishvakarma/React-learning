import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import About from './components/About';
import NavBar from './components/NavBar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';

function App() {
  const [mode, setmode] = useState('dark');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
   setAlert({
    msg: message,
    type: type
   })
   setTimeout(()=>{
     setAlert(null);
   },2000) 
  }

  const toggleMode = () => {
   if(mode === "light"){
    setmode('dark');
    document.body.style.background = 'grey';
    showAlert('Dark Mode is Enabled','success')
   }
   else{
    setmode('light');
    document.body.style.background = 'white';
    showAlert('Light Mode is Enabled','success')
   }
  }

  return (
    <Router>
      <NavBar title = "TextUtils3" abouttext = "About React Course" mode ={mode} toggleMode = {toggleMode}/>
      <Alert alert = {alert}/>
      <div className="container my-3">
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/" element = {<TextForm heading = "Enter your text" mode={mode} showAlert={showAlert}/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
