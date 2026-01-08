import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const scrollToCourses = () => {
        document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero-section">
            {/* Background Blobs for Atmosphere */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <div className="blob blob-cyan animate-blob"></div>
                <div className="blob blob-purple animate-blob delay-2000"></div>
            </div>

            <div className="hero-content animate-fade-up" style={{ zIndex: 2, position: 'relative', marginTop: '-40px' }}>
                <h1 className="hero-title">
                    Learn Today. <br />
                    <span className="text-gradient" style={{ display: 'inline-block', lineHeight: 1.2 }}>Lead Tomorrow.</span>
                </h1>

                <p className="hero-subtitle">
                    Master the skills of tomorrow. Join Upskill Era and elevate your <br />
                    career with industry-leading courses.
                </p>

                <div className="hero-actions flex-center">
                    <button className="cta-button" onClick={scrollToCourses}>
                        Start Learning <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
