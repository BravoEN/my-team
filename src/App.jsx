import { useState } from 'react';
import './App.css';
import Alert from './Alert.jsx';

function App() {

  const [counter, setCounter] = useState(0);

  return (
    <div>
      <p>antall click: {counter}</p>
      <button onClick={() => setCounter(counter+1)}>click meg!</button>
      <Alert/>
    </div>
  );
}

export default App;
