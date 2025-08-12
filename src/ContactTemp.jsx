import React, { useState } from 'react';

function ContactTemp() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setMail] = useState('');
  const [message, setMessage] = useState('');

  const styles = {
    page: {
      backgroundImage: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      position:'fixed',//to keep backgorund locked not moving
      height: '100vh',
      width:'100vw',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      margin: 0,
      padding: 0,
      fontFamily: 'Segoe UI, sans-serif',
      overflow:'hidden'//to hide scroll bar
    },
    form: {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius: '12px',
      padding: '30px 40px',
      width: '100%',
      maxWidth: '450px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    h2: {
      textAlign: 'center',
      fontSize: '24px',
      color: '#333',
      marginBottom: '5px'
    },
    label: {
      fontWeight: 'bold',
      fontSize: '14px',
      marginBottom: '5px',
      color: '#222'
    },
    input: {
      padding: '10px',
      fontSize: '16px',
      borderRadius: '6px',
      border: '1px solid #ccc'
    },
    textarea: {
      padding: '10px',
      fontSize: '16px',
      borderRadius: '6px',
      border: '1px solid #ccc',
      resize: 'vertical',
      minHeight: '100px'
    },
    button: {
      padding: '12px',
      fontSize: '16px',
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer'
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !email || !message) {
      alert('Please fill all fields!');
      return;
    }

    alert(`Contact Info:\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`);

    // reset
    setName('');
    setPhone('');
    setMail('');
    setMessage('');
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.h2}>Contact Us</h2>

        <label style={styles.label}>Name</label>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Phone</label>
        <input
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Email</label>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setMail(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Message</label>
        <textarea
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
          required
        ></textarea>

        <button type="submit" style={styles.button}>Send</button>
      </form>
    </div>
  );
}

export default ContactTemp;
