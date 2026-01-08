import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart } = useCart();

    const total = cart.reduce((acc, item) => {
        return acc + parseFloat(item.price.replace('$', ''));
    }, 0);

    return (
        <div className="container animate-fade-up" style={{ paddingTop: '120px', minHeight: '80vh' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 300, marginBottom: '40px' }}>Your Cart</h1>

            {cart.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <p>Your cart is empty.</p>
                    <Link to="/" className="nav-link" style={{ marginTop: '20px', display: 'inline-block' }}>Continue Shopping</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '50px' }}>
                    <div className="cart-items">
                        {cart.map(item => (
                            <div key={item.id} className="glass-panel" style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '20px',
                                marginBottom: '20px',
                                justifyContent: 'space-between'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <img src={item.image} alt={item.title} style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: 500 }}>{item.title}</h3>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.mentor}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                                    <span style={{ fontWeight: 700 }}>{item.price}</span>
                                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary glass-panel" style={{ padding: '30px', height: 'fit-content' }}>
                        <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Summary</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '1.1rem' }}>
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button className="cta-button" style={{ width: '100%', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                            Checkout <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
