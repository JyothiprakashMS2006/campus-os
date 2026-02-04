import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import './LoginPage.css';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login, signup } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const routeUser = (userRole) => {
        if (userRole === 'admin') navigate('/admin-dashboard');
        else if (userRole === 'faculty') navigate('/faculty-dashboard');
        else navigate('/student-dashboard');
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                // Login Flow
                const userCredential = await login(formData.email, formData.password);
                const user = userCredential.user;

                // Fetch actual role from DB to ensure correct routing
                const userDocRef = doc(db, "users", user.uid);
                const userDoc = await getDoc(userDocRef);

                if (userDoc.exists()) {
                    const actualRole = userDoc.data().role;
                    routeUser(actualRole);
                } else {
                    // Fallback if no role found (rare)
                    routeUser('student');
                }
            } else {
                // Signup Flow
                if (formData.password !== formData.confirmPassword) {
                    setLoading(false);
                    return setError('Passwords do not match');
                }
                await signup(formData.email, formData.password, role, formData.fullName);
                // For signup, the selected 'role' is correct because we just created it
                routeUser(role);
            }
        } catch (err) {
            console.error(err);
            setError(err.message || 'Failed to authenticate');
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="login-page">
            <div className="login-card">
                {/* Left Side - Image/Illustration */}
                <div className="login-image-section">
                    <div className="image-overlay">
                        <h1>Welcome to CampusOS</h1>
                        <p>
                            A centralized smart campus management system that unifies academic and administrative processes.
                        </p>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="login-form-section">
                    <div className="form-header">
                        <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
                        <p className="subtitle">How do I get started with CampusOS?</p>
                    </div>

                    {error && <div style={{ color: 'red', marginBottom: '10px', fontSize: '0.9rem' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>

                        {/* Role Selection */}
                        <div className="input-group" style={{ marginBottom: '16px' }}>
                            <label>Select Role</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {['student', 'faculty', 'admin'].map((r) => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setRole(r)}
                                        style={{
                                            flex: 1,
                                            padding: '8px',
                                            borderRadius: '6px',
                                            border: role === r ? '2px solid #2563EB' : '1px solid #D1D5DB',
                                            background: role === r ? '#EBF5FF' : '#fff',
                                            color: role === r ? '#2563EB' : '#374151',
                                            fontWeight: 600,
                                            textTransform: 'capitalize',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {!isLogin && (
                            <div className="input-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter Full Name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        )}

                        <div className="input-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Enter Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button
                                    type="button"
                                    className="toggle-eye"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {!isLogin && (
                            <div className="input-group">
                                <label>Confirm Password</label>
                                <div className="password-wrapper">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="confirmPassword"
                                        placeholder="Confirm Password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="toggle-eye"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <div className="inline-login-toggle">
                                    <span>Already have an account?</span>
                                    <button type="button" className="link-btn" onClick={() => setIsLogin(true)}>Login</button>
                                </div>
                            </div>
                        )}

                        {isLogin && (
                            <div className="form-actions">
                                <label className="remember-me">
                                    <input type="checkbox" /> Remember Me
                                </label>
                                <a href="#" className="forgot-password">Forgot Password ?</a>
                            </div>
                        )}

                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? 'Processing...' : (isLogin ? 'Login to Dashboard' : 'Create Account')}
                        </button>

                        <div className="toggle-link">
                            {isLogin ? (
                                <div className="toggle-container">
                                    <span>Don't have an account?</span>
                                    <button type="button" className="link-btn" onClick={() => setIsLogin(false)}>Create Account</button>
                                </div>
                            ) : (
                                <button type="button" className="link-btn back-link" onClick={() => setIsLogin(true)}>
                                    <ArrowLeft size={18} /> Back to Login
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
