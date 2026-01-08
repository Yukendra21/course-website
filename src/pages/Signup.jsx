import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, ArrowRight } from 'lucide-react';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            signup(formData.name, formData.email, formData.password);
            // "when i click the signup page the details is to store in the local storage"
            // User implies next step is Sign In.
            alert("Account created successfully! Please Sign In.");
            navigate('/login', { state: { email: formData.email } });
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container flex-center" style={{ minHeight: '80vh', paddingTop: '80px' }}>
            <div className="glass-panel animate-fade-up" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{
                        width: '50px', height: '50px', background: 'var(--text-main)', borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto',
                        color: 'var(--bg-dark)'
                    }}>
                        <UserPlus size={24} />
                    </div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Create Account</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Join us to grow your skills</p>
                </div>

                {error && <div style={{ background: 'rgba(255,0,0,0.1)', color: '#ff4444', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
                        <input
                            type="text" name="name" required
                            value={formData.name} onChange={handleChange}
                            style={{
                                width: '100%', padding: '12px', borderRadius: '8px',
                                border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)',
                                color: 'var(--text-main)', outline: 'none'
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email</label>
                        <input
                            type="email" name="email" required
                            value={formData.email} onChange={handleChange}
                            style={{
                                width: '100%', padding: '12px', borderRadius: '8px',
                                border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)',
                                color: 'var(--text-main)', outline: 'none'
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
                        <input
                            type="password" name="password" required
                            value={formData.password} onChange={handleChange}
                            style={{
                                width: '100%', padding: '12px', borderRadius: '8px',
                                border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)',
                                color: 'var(--text-main)', outline: 'none'
                            }}
                        />
                    </div>

                    <button type="submit" className="cta-button" style={{ width: '100%', justifyContent: 'center' }}>
                        Sign Up <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
