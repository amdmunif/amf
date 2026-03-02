import { motion } from 'framer-motion';

const Navbar = ({ isScrolled }) => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '1rem 0',
                transition: 'all 0.3s ease',
            }}
            className={isScrolled ? 'glass-nav' : ''}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#home" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-color)' }}>
                    AM<span style={{ color: 'var(--text-primary)' }}>.</span>
                </a>

                <ul style={{
                    display: 'flex',
                    gap: '2rem',
                    listStyle: 'none',
                    margin: 0,
                    padding: 0
                }}>
                    <li><a href="#about" style={{ fontWeight: 600 }}>Tentang</a></li>
                    <li><a href="#portfolio" style={{ fontWeight: 600 }}>Portofolio Event</a></li>
                    <li><a href="#contact" style={{ fontWeight: 600 }}>Kontak</a></li>
                </ul>
            </div>
        </motion.nav>
    );
};

export default Navbar;
