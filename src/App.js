import './App.css';
import User from './components/User';
import Counter from './components/Counter';

function App() {

  const showMessage = () =>{
    alert("Clicked Button +++++++++");
  };

  return (
    <div className="App">
    <Counter />
    </div>
  );
}

export default App;
