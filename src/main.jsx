import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import Stairs from './components/common/stair.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
    <Stairs />
  </BrowserRouter>
)
