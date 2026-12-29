import "@fontsource/unbounded/700.css";
import "@fontsource/unbounded/900.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "./index.css"
import {BrowserRouter} from "react-router"
import { AuthProvider } from "./features/auth/AuthProvider.tsx";

const rootElement=document.getElementById("root");
if(!rootElement){
  throw new Error("Root elemnt #root not foumd in index.html");
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
  <App />
    </AuthProvider>
  
    </BrowserRouter>
    
    
  </StrictMode>,
)
