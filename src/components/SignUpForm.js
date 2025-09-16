import React, { useState } from 'react';

const SignUpForm = ({ onSignUp, onSwitchToLogin }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ email: '', phone: '', password: '' });
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [userOTP, setUserOTP] = useState('');
  const [errors, setErrors] = useState({}); // Store field errors

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error on typing
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // ✅ Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      newErrors.email = '📧 Please enter a valid email address.';
    }

    // ✅ Validate phone
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(formData.phone)) {
      newErrors.phone = '📱 Please enter a valid 10-digit phone number.';
    }

    // If there are any errors, stop and show them
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // ✅ No errors, generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOTP(otp);
    setStep(2);
  };

  const handleOTPSubmit = (e) => {
    e.preventDefault();
    if (userOTP === generatedOTP) {
      onSignUp(formData);
    } else {
      alert('❌ Invalid OTP. Please try again.');
    }
  };

  return (
    <>
      {step === 1 ? (
        <form onSubmit={handleFormSubmit}>
          <h2>Sign Up</h2>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleFormChange}
            required
          />
          {errors.email && (
            <div style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>
              {errors.email}
            </div>
          )}

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleFormChange}
            maxLength={10}
            required
          />
          {errors.phone && (
            <div style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>
              {errors.phone}
            </div>
          )}

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleFormChange}
            required
          />

          <button type="submit">Send OTP</button>

          <p style={{ textAlign: 'center', marginTop: '10px' }}>
            Already have an account?{' '}
            <span onClick={onSwitchToLogin} style={{ color: '#3f51b5', cursor: 'pointer' }}>
              Login here
            </span>
          </p>
        </form>
      ) : (
        <form onSubmit={handleOTPSubmit}>
          <h2>Enter OTP</h2>
          <input
            type="text"
            placeholder="Enter the OTP sent"
            value={userOTP}
            onChange={(e) => setUserOTP(e.target.value)}
            required
          />
          <button type="submit">Verify OTP</button>
          <p style={{ textAlign: 'center', marginTop: '10px', color: '#666' }}>
            Didn’t get it? Your OTP is: <strong>{generatedOTP}</strong>
          </p>
        </form>
      )}
    </>
  );
};

export default SignUpForm;
