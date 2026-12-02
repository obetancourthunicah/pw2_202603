import { BrowserRouter } from "react-router";

import { loadFromLocalStorage } from './store/index';

import Router from "./Router"

function App() {
  loadFromLocalStorage();
  return (
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  )
}

export default App
