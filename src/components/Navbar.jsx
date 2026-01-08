import React, { useState } from 'react';
import { Search, ShoppingBag, LogIn } from 'lucide-react'; // Removed Sun/Moon as we are strictly dark
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { courses } from '../data/courses';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { cart } = useCart();
    const { user, logout } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim() === '') return;
        const matchedCourse = courses.find(c => c.title.toLowerCase() === query.toLowerCase());
        if (matchedCourse) {
            navigate(`/course/${matchedCourse.id}`);
            setSearchQuery('');
        }
    };

    const scrollToCourses = (e) => {
        e.preventDefault();
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <nav className="navbar" style={{ background: 'rgba(5, 5, 5, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <Link to="/" className="nav-brand" onClick={scrollToTop}>
                <span className="brand-dot animate-pulse" style={{ background: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }}></span>
                <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '1px', textTransform: 'uppercase' }}>UPSKILL ERA</span>
            </Link>

            <div className="nav-links">
                <Link to="/" className="nav-link" onClick={scrollToTop} style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>Home</Link>
                <a href="#courses" onClick={scrollToCourses} className="nav-link" style={{ fontSize: '0.9rem', color: '#a1a1aa', fontWeight: 500 }}>Courses</a>
            </div>

            <div className="nav-actions">
                {/* Search */}
                <div className="search-bar" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '50px', padding: '8px 16px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <Search size={14} color="#a1a1aa" />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        className="search-input"
                        style={{ width: '120px', fontSize: '0.85rem', color: '#fff' }}
                        value={searchQuery}
                        onChange={handleSearch}
                        list="course-suggestions"
                    />
                    <datalist id="course-suggestions">
                        {courses.map(c => <option key={c.id} value={c.title} />)}
                    </datalist>
                </div>

                {/* Cart */}
                <Link to="/cart" className="relative flex-center" style={{ color: '#fff', padding: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}>
                    <ShoppingBag size={18} />
                    {cart.length > 0 && (
                        <span style={{
                            position: 'absolute', top: '-2px', right: '-2px',
                            background: 'var(--accent-cyan)', color: '#000',
                            fontSize: '9px', width: '14px', height: '14px',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
                        }}>
                            {cart.length}
                        </span>
                    )}
                </Link>

                {/* Auth Buttons */}
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ fontWeight: '600', fontSize: '0.85rem', color: '#fff' }}>{user.name.split(' ')[0]}</div>
                        <button onClick={logout} style={{ fontSize: '0.8rem', padding: '8px 16px', borderRadius: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer' }}>
                            Logout
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <Link to="/login" style={{
                            color: '#fff',
                            padding: '8px 20px',
                            borderRadius: '30px',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            background: 'rgba(255,255,255,0.1)',
                            textDecoration: 'none',
                            whiteSpace: 'nowrap'
                        }}>
                            Sign In
                        </Link>
                        <Link to="/signup" style={{
                            background: '#fff',
                            color: '#000',
                            padding: '8px 20px',
                            borderRadius: '30px',
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            textDecoration: 'none',
                            whiteSpace: 'nowrap'
                        }}>
                            Sign Up
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
