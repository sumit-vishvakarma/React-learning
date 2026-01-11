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

  const removeBodyClass = () => {
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-danger');
  }

  const toggleMode = (cls,colortype) => {
    removeBodyClass();
    document.body.classList.add('bg-' + cls)
    setmode(colortype);
    showAlert(`${colortype.charAt(0).toUpperCase() + colortype.slice(1)} mode is enabled`, 'success');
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
