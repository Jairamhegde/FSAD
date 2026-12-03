import React from 'react';

function About() {
    return (
        <div>
            <h1>About Us</h1>
            <p>This is the about page, where you can learn more about us.</p>
            <p>This app uses React Router to switch between pages:</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                <li>BrowserRouter - keeps the UI in sync with the URL</li>
                <li>Routes &amp; Route - shows the matching page component</li>
                <li>Link - changes pages without refreshing the browser</li>
            </ul>
        </div>
    );
}

export default About;