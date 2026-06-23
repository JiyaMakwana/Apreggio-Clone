import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "tailwindcss";

// document.addEventListener("visibilitychange",()=>{
//   document.body.style.filter=document.hidden ?"blur(10px)" :"none";
// })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
