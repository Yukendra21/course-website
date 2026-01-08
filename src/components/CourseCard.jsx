import React from 'react';
import { Star, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const handleCardClick = () => {
        navigate(`/course/${course.id}`);
    };

    const handleAddToCart = (e) => {
        e.stopPropagation(); // Prevent card navigation
        addToCart(course);
        navigate('/cart');
    };

    return (
        <div className="course-card" onClick={handleCardClick}>
            <div className="card-inner glass-panel" style={{ border: 'none', background: 'var(--bg-card)' }}>
                <div className="card-image-wrapper">
                    <img src={course.image} alt={course.title} className="card-image" style={{ filter: 'grayscale(20%) contrast(1.1)' }} />
                </div>
                <div className="card-content">
                    <span className="card-category" style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.5px' }}>{course.category}</span>
                    <h3 className="card-title" style={{ fontSize: '1.2rem', lineHeight: '1.4' }}>{course.title}</h3>
                    <p className="card-mentor" style={{ fontSize: '0.85rem', marginBottom: 'auto' }}>by {course.mentor}</p>

                    <div className="card-footer" style={{ borderTop: 'none', padding: '20px 0 0 0', marginTop: '15px' }}>
                        <div className="card-rating">
                            <Star size={16} fill="#fbbf24" color="#fbbf24" />
                            <span style={{ color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: 600 }}>{course.rating}</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span className="card-price" style={{ fontWeight: 700 }}>{course.price}</span>
                            <button
                                onClick={handleAddToCart}
                                className="add-to-cart-btn"
                                title="Add to Cart"
                            >
                                <ShoppingBag size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
