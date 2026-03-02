import { motion } from 'framer-motion';
import { FiArrowRight, FiMail } from 'react-icons/fi';

const Hero = () => {
    return (
        <section id="home" className="section-padding" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '6rem'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="glass-pill"
                            style={{ display: 'inline-block', marginBottom: '1.5rem' }}
                        >
                            👋 Halo, selamat datang!
                        </motion.div>

                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                            Saya <span style={{ color: 'var(--accent-color)' }}>Ahmad Munif</span>
                        </h1>

                        <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
                            Seorang profesional yang berdedikasi. Berpengalaman sebagai narasumber, instruktur, dan penyelenggara berbagai acara serta pelatihan.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <a href="#portfolio" className="btn btn-primary">
                                Lihat Portofolio <FiArrowRight />
                            </a>
                            <a href="#contact" className="btn btn-outline">
                                <FiMail /> Hubungi Saya
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{ display: 'flex', justifyContent: 'center' }}
                    >
                        <div className="glass" style={{
                            width: '100%',
                            maxWidth: '400px',
                            aspectRatio: '1/1',
                            borderRadius: '2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '2rem',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            {/* This is a placeholder for actual photo */}
                            <div style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '1.5rem',
                                background: 'rgba(2, 132, 199, 0.1)',
                                border: '2px dashed rgba(2, 132, 199, 0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'column',
                                color: 'var(--accent-color)'
                            }}>
                                <span style={{ fontSize: '4rem', marginBottom: '1rem' }}>👨‍💼</span>
                                <span style={{ fontWeight: 600 }}>Foto Profil Anda</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
