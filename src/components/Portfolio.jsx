import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiMic, FiUsers } from 'react-icons/fi';

const Portfolio = () => {
    // Dummy data for events
    const events = [
        {
            title: "Pelatihan Digital Marketing Intensif",
            role: "Narasumber Utama",
            roleIcon: <FiMic />,
            date: "15 Oktober 2025",
            location: "Jakarta Convention Center",
            type: "speaker",
            description: "Memaparkan strategi digital marketing organik untuk 500+ peserta UMKM."
        },
        {
            title: "Tech Innovation Summit 2025",
            role: "Ketua Penyelenggara",
            roleIcon: <FiUsers />,
            date: "02 - 04 Agustus 2025",
            location: "Bali Nusa Dua",
            type: "organizer",
            description: "Mengkoordinasi acara nasional yang dihadiri oleh praktisi teknologi terkemuka."
        },
        {
            title: "Workshop Desain UI/UX",
            role: "Fasilitator & Pemateri",
            roleIcon: <FiMic />,
            date: "12 Mei 2024",
            location: "Universitas Indonesia",
            type: "speaker",
            description: "Sesi hands-on desain antarmuka aplikasi dengan 50 mahasiswa tingkat akhir."
        },
        {
            title: "Seminar Kepemimpinan Masa Depan",
            role: "Co-Organizer / MC",
            roleIcon: <FiUsers />,
            date: "20 Januari 2024",
            location: "Hotel Mulia Senayan",
            type: "organizer",
            description: "Memandu dan mengorganisir forum diskusi pemimpin perusahaan startup."
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section id="portfolio" className="section-padding">
            <div className="container">
                <h2 className="section-title">Portofolio Acara</h2>

                <motion.div
                    className="portfolio-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}
                >
                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            className="glass-card"
                            variants={itemVariants}
                            style={{
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, width: '4px', height: '100%',
                                background: event.type === 'speaker' ? 'var(--accent-color)' : '#10b981'
                            }} />

                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                color: event.type === 'speaker' ? 'var(--accent-color)' : '#10b981',
                                marginBottom: '1rem',
                                background: event.type === 'speaker' ? 'rgba(2, 132, 199, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                padding: '0.5rem 1rem',
                                borderRadius: '999px',
                                alignSelf: 'flex-start'
                            }}>
                                {event.roleIcon}
                                {event.role}
                            </div>

                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{event.title}</h3>

                            <p style={{ flexGrow: 1, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                                {event.description}
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <FiCalendar /> <span>{event.date}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <FiMapPin /> <span>{event.location}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;
