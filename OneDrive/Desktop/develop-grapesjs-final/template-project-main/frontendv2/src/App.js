import React from 'react';
import Editor from './Editor';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import View from './View'


function App() {
  return (
    <h1>
      <Editor />
    </h1>
  );
}

export default App;
