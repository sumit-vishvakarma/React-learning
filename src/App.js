import './App.css';
import NavBar from './components/NavBar';
import TextForm from './components/TextForm';

function App() {
  return (
    <>
      <NavBar title = "TextUtils3" abouttext = "About React Course"/>
      <div className="container">
       <TextForm/>
      </div>
    </>
  );
}

export default App;
