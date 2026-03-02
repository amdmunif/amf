import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const About = () => {
    const skills = [
        "Public Speaking",
        "Event Organizing",
        "Leadership Training",
        "Digital Literacy",
        "Workshop Facilitation"
    ];

    return (
        <section id="about" className="section-padding">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Tentang Saya</h2>

                    <div className="glass-card" style={{ padding: '3rem', margin: '0 auto', maxWidth: '800px' }}>
                        <p style={{ fontSize: '1.125rem', marginBottom: '2rem', textAlign: 'center' }}>
                            Saya memiliki pengalaman bertahun-tahun dalam berbagi pengetahuan dan mengelola acara.
                            Sebagai narasumber, saya fokus pada penyampaian materi yang interaktif dan mudah dipahami.
                            Sebagai penyelenggara, saya memastikan setiap detail kegiatan berjalan lancar dan memberikan dampak positif.
                        </p>

                        <div style={{ marginTop: '3rem' }}>
                            <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.25rem' }}>Ekspertis Utama</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                                {skills.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="glass-pill"
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(2, 132, 199, 0.1)', color: 'var(--accent-hover)' }}
                                    >
                                        <FiCheckCircle />
                                        {skill}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
