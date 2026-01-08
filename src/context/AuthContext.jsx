import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = (name, email, password) => {
        // Basic validation
        if (!name || !email || !password) throw new Error("All fields required");

        // Store user credentials (in a real app, this would be a DB)
        const newUser = { name, email, password };
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Check if email exists
        if (users.find(u => u.email === email)) {
            throw new Error("User already exists");
        }

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        // Auto login after signup? Or require login? User said "store details", then "click sign in... get data". 
        // Usually signup -> login. Let's redirect to login or auto-login. logic prompts usually imply auto-login or store.
        // "when i click the signup page the details is to store... when i click the sign in... it will get the data"
        // This implies SEPARATE steps. So Signup ONLY stores.

        return true;
    };

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const validUser = users.find(u => u.email === email && u.password === password);

        if (validUser) {
            const { password, ...userWithoutPass } = validUser; // Don't put pass in session state
            setUser(userWithoutPass);
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPass));
            return true;
        } else {
            throw new Error("Invalid email or password");
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
