import logo from './logo.svg';
import './App.css';
import React from 'react';
import Navbar from './components/navbar/navbar';
import Helper from './components/helper/helper';
import './components/i18n'; // Import i18n configuration
import Amount from './components/services/amount';

function App() {
  const path = window.location.pathname;

  return (
    <React.StrictMode>
      <Navbar />
      {path.includes("amount") ? (
        <Amount /> // გამოიძახებს მხოლოდ მაშინ, როცა URL არის /amount/:id
      ) : (
        <Helper /> // სხვა URL-ზე Helper დარჩება
      )}
    </React.StrictMode>
  );
}

export default App;
