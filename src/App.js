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
   }
   else{
    setmode('light');
   }
  }

  return (
    <>
      <NavBar title = "TextUtils3" abouttext = "About React Course" mode ={mode} toggleMode = {toggleMode}/>
      <div className="container my-3">
       <TextForm heading = "Enter your text"/>
      </div>
      <About/>
    </>
  );
}

export default App;
