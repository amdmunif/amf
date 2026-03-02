const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            padding: '2rem 0',
            textAlign: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.3)',
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            marginTop: 'auto'
        }}>
            <div className="container">
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    &copy; {currentYear} Ahmad Munif. Didesain secara spesial. <br />
                    Dibangun dengan React & Vite untuk performa tinggi.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
