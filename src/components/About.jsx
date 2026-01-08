import React from 'react';
import { Target, Users, Zap } from 'lucide-react';

const About = () => {
    const cards = [
        {
            icon: Target,
            title: "Our Mission",
            desc: "To democratize education by providing premium, industry-standard training that bridges the gap between learning and earning."
        },
        {
            icon: Users,
            title: "Expert Mentors",
            desc: "Learn directly from tech leaders and industry veterans who have built the tools and systems you use every day."
        },
        {
            icon: Zap,
            title: "Fast-Track Growth",
            desc: "Our curriculum is designed for speed and impact, focusing on the skills that matter most in the modern job market."
        }
    ];

    return (
        <section className="container" style={{ padding: '100px 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '20px' }}>
                    Why Choose <span className="text-gradient">Upskill Era?</span>
                </h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
                    We are more than just a course platform. We are your partners in career transformation.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px'
            }}>
                {cards.map((card, index) => (
                    <div key={index} className="glass-panel animate-fade-up" style={{
                        padding: '40px',
                        textAlign: 'left',
                        transition: 'transform 0.3s ease',
                        animationDelay: `${index * 0.1}s`
                    }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div style={{
                            width: '60px', height: '60px', borderRadius: '15px',
                            background: 'rgba(255,255,255,0.05)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', marginBottom: '25px',
                            color: 'var(--accent-cyan)'
                        }}>
                            <card.icon size={30} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '15px' }}>{card.title}</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{card.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default About;
