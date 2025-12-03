import React from 'react';

const Forbidden = () => {
    return (
        <div style={styles.container}>
            <h1 style={styles.code}>403</h1>
            <h2 style={styles.message}>Access Forbidden</h2>
            <p style={styles.text}>You don’t have permission to view this page.</p>
            <a href="/" style={styles.button}>Go to Home</a>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        textAlign: 'center',
        backgroundColor: '#f8f8f8',
        color: '#333',
        fontFamily: 'Arial, sans-serif'
    },
    code: {
        fontSize: '6rem',
        margin: 0,
        color: '#e74c3c'
    },
    message: {
        fontSize: '2rem',
        margin: '10px 0'
    },
    text: {
        fontSize: '1rem',
        margin: '10px 0 20px 0'
    },
    button: {
        padding: '10px 20px',
        backgroundColor: '#e74c3c',
        color: '#fff',
        textDecoration: 'none',
        borderRadius: '5px'
    }
};

export default Forbidden;
