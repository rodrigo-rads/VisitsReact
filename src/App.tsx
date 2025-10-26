import React from 'react';
import { AppStyle } from "./styles/AppStyle";
import VisitsPage from './pages/Visits';
import AppBar from './components/AppBar';

const App: React.FC = () => {
  return (
    <>
      <AppStyle />
      <AppBar />
      <VisitsPage />
    </>
  );
};

export default App;