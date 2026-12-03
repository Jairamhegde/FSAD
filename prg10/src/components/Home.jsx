import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div>
            <h1>Home Page</h1>
            <p>Welcome to the homepage of our application!</p>
            <p>Use the navigation bar above to switch pages without reloading the browser.</p>
            <p>
                Want to know more? <Link to="/about">Go to About</Link>
            </p>
        </div>
    );
}

export default Home;