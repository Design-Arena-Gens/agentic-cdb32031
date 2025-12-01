'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    clientName: '',
    service: '',
    timeGap: '',
    discount: '',
    salonName: '',
    phoneNumber: ''
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const generateMessage = () => {
    const missing = [];
    if (!formData.clientName) missing.push('Client Name');
    if (!formData.service) missing.push('Service');
    if (!formData.timeGap) missing.push('Time Gap');
    if (!formData.discount) missing.push('Discount %');
    if (!formData.salonName) missing.push('Salon Name');
    if (!formData.phoneNumber) missing.push('Phone Number');

    if (missing.length > 0) {
      setErrors(missing);
      setMessage('');
      return;
    }

    setErrors([]);

    const messages = [
      `Hi ${formData.clientName}! ✨ It's been ${formData.timeGap} since your last ${formData.service}. Ready for a refresh? Book now and enjoy ${formData.discount}% off! Call ${formData.salonName} at ${formData.phoneNumber}. 💇`,
      `Hey ${formData.clientName}! 🌟 Time for your ${formData.service}? It's been ${formData.timeGap}! Get ${formData.discount}% off when you book this week. ${formData.salonName} - ${formData.phoneNumber}`,
      `Hello ${formData.clientName}! Your hair deserves some love. ✨ It's been ${formData.timeGap} since your ${formData.service}. Grab ${formData.discount}% off today at ${formData.salonName}! Call ${formData.phoneNumber} 💆`,
      `Hi ${formData.clientName}! Time flies—${formData.timeGap} since your last ${formData.service}! 🌸 Treat yourself with ${formData.discount}% off at ${formData.salonName}. Book now: ${formData.phoneNumber}`,
      `Hey ${formData.clientName}! Ready to look fabulous again? ✂️ It's been ${formData.timeGap} since your ${formData.service}. Enjoy ${formData.discount}% off at ${formData.salonName}—call ${formData.phoneNumber}!`
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMessage);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '40px',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#333',
          marginBottom: '10px',
          textAlign: 'center'
        }}>
          Salon Reminder Assistant
        </h1>
        <p style={{
          color: '#666',
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          Create friendly reminder messages for your clients
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input
            type="text"
            name="clientName"
            placeholder="Client Name"
            value={formData.clientName}
            onChange={handleChange}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              outline: 'none',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <input
            type="text"
            name="service"
            placeholder="Service (e.g., haircut, facial, manicure)"
            value={formData.service}
            onChange={handleChange}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <input
            type="text"
            name="timeGap"
            placeholder="Time Gap (e.g., 6 weeks, 2 months)"
            value={formData.timeGap}
            onChange={handleChange}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <input
            type="text"
            name="discount"
            placeholder="Discount % (e.g., 10, 15, 20)"
            value={formData.discount}
            onChange={handleChange}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <input
            type="text"
            name="salonName"
            placeholder="Salon Name"
            value={formData.salonName}
            onChange={handleChange}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            style={{
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />

          <button
            onClick={generateMessage}
            style={{
              padding: '14px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'white',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              marginTop: '10px',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            Generate Reminder
          </button>
        </div>

        {errors.length > 0 && (
          <div style={{
            marginTop: '20px',
            padding: '16px',
            background: '#fee',
            borderLeft: '4px solid #f44',
            borderRadius: '4px'
          }}>
            <strong style={{ color: '#c00' }}>Missing information:</strong>
            <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px', color: '#c00' }}>
              {errors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {message && (
          <div style={{
            marginTop: '20px',
            padding: '20px',
            background: '#f0f9ff',
            borderLeft: '4px solid #667eea',
            borderRadius: '4px'
          }}>
            <strong style={{ color: '#333', display: 'block', marginBottom: '10px' }}>
              Your Reminder Message:
            </strong>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#333',
              margin: 0
            }}>
              {message}
            </p>
            <button
              onClick={() => navigator.clipboard.writeText(message)}
              style={{
                marginTop: '12px',
                padding: '8px 16px',
                fontSize: '14px',
                color: '#667eea',
                background: 'white',
                border: '2px solid #667eea',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Copy to Clipboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
