import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiInstagram, FiTwitter } from 'react-icons/fi';

const Contact = () => {
    const socials = [
        { icon: <FiMail />, link: "mailto:hello@ahmadmunif.com", name: "Email" },
        { icon: <FiLinkedin />, link: "#", name: "LinkedIn" },
        { icon: <FiInstagram />, link: "#", name: "Instagram" },
        { icon: <FiTwitter />, link: "#", name: "Twitter" }
    ];

    return (
        <section id="contact" className="section-padding" style={{ paddingBottom: '8rem' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass-card"
                    style={{
                        maxWidth: '600px',
                        margin: '0 auto',
                        padding: '4rem 2rem',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.2))'
                    }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Mari Berkolaborasi!</h2>
                    <p style={{ fontSize: '1.125rem', marginBottom: '3rem', maxWidth: '400px', margin: '0 auto 3rem auto' }}>
                        Butuh narasumber ahli atau partner penyelenggara acara profesional? Jangan ragu untuk menghubungi saya.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                        {socials.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.link}
                                whileHover={{ scale: 1.1, translateY: -5 }}
                                whileTap={{ scale: 0.9 }}
                                className="glass"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    fontSize: '1.5rem',
                                    color: 'var(--accent-color)',
                                    background: 'rgba(255, 255, 255, 0.8)'
                                }}
                                title={social.name}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>

                    <div style={{ marginTop: '3rem' }}>
                        <a href="mailto:hello@ahmadmunif.com" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                            <FiMail /> hello@ahmadmunif.com
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
