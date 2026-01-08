import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { courses } from '../data/courses';
import { Clock, Star, Users, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CourseDetail.css';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const course = courses.find(c => c.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!course) {
        return <div className="container" style={{ paddingTop: '100px' }}>Course not found</div>;
    }

    const handleAddToCart = () => {
        addToCart(course);
        navigate('/cart');
    };

    return (
        <div className="course-detail-page animate-fade-up">
            <div className="container">
                <Link to="/" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--text-muted)' }}>
                    <ArrowLeft size={16} /> Back to Courses
                </Link>

                <header className="detail-hero" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '40px' }}>
                    <span className="card-category" style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>{course.category}</span>
                    <h1 className="detail-title" style={{ fontWeight: 300, letterSpacing: '-1px' }}>{course.title}</h1>

                    <div className="detail-meta">
                        <div className="detail-meta-item">
                            <Star size={18} fill="currentColor" />
                            <span>{course.rating}</span>
                        </div>
                        <div className="detail-meta-item">
                            <span>by {course.mentor}</span>
                        </div>
                    </div>

                    <p className="detail-desc" style={{ maxWidth: '600px', margin: '0 auto 30px auto', color: 'var(--text-muted)' }}>
                        Master the fundamentals and advanced concepts of {course.title} in this comprehensive course designed for modern professionals.
                    </p>

                    <div className="action-buttons flex-center" style={{ gap: '20px' }}>
                        <button className="btn-liquid">
                            Enroll Now
                        </button>
                        <button
                            onClick={handleAddToCart}
                            className="btn-outline"
                            style={{
                                padding: '15px 30px',
                                background: 'transparent',
                                border: '1px solid var(--text-main)',
                                color: 'var(--text-main)',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '1rem',
                                transition: 'all 0.3s'
                            }}
                        >
                            <ShoppingBag size={18} /> Add to Cart — {course.price}
                        </button>
                    </div>
                </header>

                <section className="syllabus-section">
                    {/* Minimalist Syllabus without colorful dots */}
                    <div className="timeline" style={{ borderLeft: '1px solid var(--glass-border)' }}>
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="timeline-item">
                                <div className="timeline-dot" style={{ background: 'var(--bg-dark)', border: '2px solid var(--text-main)', boxShadow: 'none' }}></div>
                                <div className="timeline-content" style={{ background: 'transparent', border: 'none', padding: '0 0 20px 20px' }}>
                                    <h3 className="timeline-title" style={{ fontWeight: 600 }}>Module {item}</h3>
                                    <p className="timeline-desc">Detailed exploration of key concepts.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default CourseDetail;
