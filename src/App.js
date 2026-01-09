import './App.css';
import About from './components/About';
import NavBar from './components/NavBar';
import TextForm from './components/TextForm';

function App() {
  return (
    <>
      <NavBar title = "TextUtils3" abouttext = "About React Course"/>
      <div className="container my-3">
       <TextForm heading = "Enter your text"/>
      </div>
      <About/>
    </>
  );
}

export default App;
