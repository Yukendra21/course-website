import React from 'react';
import { Search, LogIn, ShoppingBag, BookOpen } from 'lucide-react';

const steps = [
    { icon: Search, title: 'Explore', desc: 'Browse our extensive catalog of premium courses.' },
    { icon: LogIn, title: 'Enroll', desc: 'Sign up and get instant access to learning materials.' },
    { icon: ShoppingBag, title: 'Add to Cart', desc: 'Seamlessly purchase multiple courses.' },
    { icon: BookOpen, title: 'Learn', desc: 'Master new skills at your own pace.' },
];

const HowItWorks = () => {
    return (
        <section className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '60px' }}>How it works</h2>

            <div className="steps-container" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '40px', position: 'relative' }}>
                {/* Connecting Line (Desktop) */}
                <div className="step-line" style={{
                    position: 'absolute',
                    top: '40px',
                    left: '10%',
                    right: '10%',
                    height: '2px',
                    background: 'var(--glass-border)',
                    zIndex: 0,
                    display: 'none' // Hidden by default, enable via CSS media query if needed or keep simple
                }}></div>

                {steps.map((step, index) => (
                    <div key={index} className="step-card animate-fade-up" style={{
                        background: 'var(--bg-card)',
                        padding: '30px',
                        borderRadius: '20px',
                        width: '250px',
                        border: '1px solid var(--glass-border)',
                        zIndex: 1,
                        animationDelay: `${index * 0.1}s`
                    }}>
                        <div style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            background: 'var(--text-main)',
                            color: 'var(--bg-dark)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 20px auto'
                        }}>
                            <step.icon size={24} />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{step.title}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{step.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
