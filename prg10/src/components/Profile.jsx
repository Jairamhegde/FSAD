    import React from 'react';
    import { useNavigate } from 'react-router-dom';

    function Profile() {
        const navigate = useNavigate();

        return (
            < div style = {{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px", marginTop: "15px" }
    }>
            <h2>Profile Page</h2>
            <h3>Jairam Hegde</h3>
            <p>This is the profile page of Jairam Hegde.</p>

            <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
                <button 
                    onClick={() => navigate('/')}
                    style={{ padding: "8px 16px", cursor: "pointer" }}
                >
                    Back to Home
                </button>
                <button 
                    onClick={() => navigate('/about')}
                    style={{ padding: "8px 16px", cursor: "pointer" }}
                >
                    Go to About
                </button>
            </div>
        </div >
    );
}

export default Profile;