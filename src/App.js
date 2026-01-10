import { useState } from 'react';
import './App.css';
import About from './components/About';
import NavBar from './components/NavBar';
import TextForm from './components/TextForm';

function App() {
  const [mode, setmode] = useState('dark');

  const toggleMode = () => {
   if(mode === "light"){
    setmode('dark');
    document.body.style.background = 'grey';
   }
   else{
    setmode('light');
    document.body.style.background = 'white';
   }
  }

  return (
    <>
      <NavBar title = "TextUtils3" abouttext = "About React Course" mode ={mode} toggleMode = {toggleMode}/>
      <div className="container my-3">
       <TextForm heading = "Enter your text" mode={mode}/>
      </div>
      <About/>
    </>
  );
}

export default App;
