import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function Home() { const [n, setN] = React.useState(0); return <div><h1>Create React App</h1><p>Clicks: {n}</p><button onClick={() => setN(n + 1)}>Click me</button> <Link to="/about">About</Link></div>; }
function About() { return <div><h1>About</h1><p>Routed page inside the card.</p><Link to="/">Home</Link></div>; }
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /></Routes></BrowserRouter>);
