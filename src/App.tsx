import React from 'react';
import './App.scss';
import Navbar from './components/navbar/Navbar';
import Form from './components/form/Form';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <Navbar/>
      </header>
      <Form />
      <div className="App__background">
        <div className="App-prototype"></div>
      </div>
    </div>
  );
}

export default App;
