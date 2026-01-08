import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    {/* Brand & Desc */}
                    <div className="footer-brand-col">
                        <h3 className="footer-brand">UPSKILL ERA</h3>
                        <p className="footer-desc">
                            Empowering learners worldwide to master new skills and achieve their career goals through premium, accessible education.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link"><Facebook size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4>Company</h4>
                        <a href="#">About Us</a>
                        <a href="#">Careers</a>
                        <a href="#">Blog</a>
                        <a href="#">Privacy Policy</a>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-col">
                        <h4>Contact Us</h4>
                        <div className="contact-item">
                            <Mail size={18} />
                            <span>support@growyourskills.com</span>
                        </div>
                        <div className="contact-item">
                            <Phone size={18} />
                            <span>+91 98765 43210</span>
                        </div>
                        <div className="contact-item">
                            <MapPin size={18} />
                            <span>123 Learning Street, Tech City, India</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Grow your skills. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
