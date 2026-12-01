import React from 'react';
import ReactDOM, { createRoot } from 'react-dom/client';
import { unstableSetRender, message } from 'antd';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Kompatibilitas Ant Design v5 message/notification untuk React 19
unstableSetRender((node, container) => {
  container._reactRoot ||= createRoot(container);
  const root = container._reactRoot;
  root.render(node);
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    root.unmount();
  };
});

message.config({
  top: 24,
  duration: 3,
  maxCount: 3
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
