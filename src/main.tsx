import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import ShaderBackground from './ShaderBackground';
import './socmed-design.css';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <ShaderBackground />
    <App />
  </React.StrictMode>,
);
