import React from 'react';

import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from 'react-router-dom';

import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

import './App.css'

function App() {
    return (
        <BrowserRouter>

            <div className="App">

                <nav style={{ display: 'flex', justifyContent: 'center', background: "#949494ff", color: "white", padding: "1rem" }}>
                    <ul style={{ listStyle: 'none', display: 'flex', gap: 10 }}>
                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        <li>
                            <Link to="/about">About</Link>
                        </li>

                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>
                    </ul>
                </nav>

                <main>
                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route path="/about" element={<About />} />

                        <Route path="/contact" element={<Contact />} />

                    </Routes>
                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;