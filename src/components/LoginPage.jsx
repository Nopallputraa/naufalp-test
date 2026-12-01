import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './LoginPage.css';

const WifiBrandIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const BoltBadgeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#1e1b4b" stroke="none" />
    <path d="M13 7.5L8.5 13H12L11 16.5L15.5 11H12L13 7.5Z" fill="#ffffff" stroke="none" />
  </svg>
);

const UserInputIcon = () => (
  <svg className="login-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const LockInputIcon = () => (
  <svg className="login-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <polyline points="12 7 12 12 15 14" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19" />
    <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z" />
  </svg>
);

function LoginPage({ onLoginSuccess }) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const rememberedUsername = localStorage.getItem('rememberedUsername') || '';

  const onFinish = async (values) => {
    setLoading(true);

    try {
      const res = await api.get('/users');
      const user = res.data.find(
        (u) => u.username === values.username && u.password === values.password
      );

      if (user) {
        localStorage.setItem('userId', user.id);
        localStorage.setItem('username', user.username);

        if (values.remember) {
          localStorage.setItem('rememberedUsername', values.username);
        } else {
          localStorage.removeItem('rememberedUsername');
        }

        message.success(`Login berhasil sebagai ${user.username}`);
        onLoginSuccess(user);
        navigate('/dashboard');
      } else {
        message.error('Username atau password salah');
      }
    } catch (err) {
      message.error('Terjadi kesalahan saat login');
    }

    setLoading(false);
  };

  return (
    <div className="login-page">
      {/* Dekorasi latar belakang */}
      <div className="login-bg-blob login-bg-blob--top-left" aria-hidden="true" />
      <div className="login-bg-blob login-bg-blob--bottom-right" aria-hidden="true" />
      <div className="login-bg-circle-accent" aria-hidden="true" />
      <div className="login-bg-dots login-bg-dots--top-right" aria-hidden="true" />
      <div className="login-bg-dots login-bg-dots--bottom-left" aria-hidden="true" />

      {/* Header */}
      <header className="login-header">
        <div className="login-brand">
          <div className="login-brand-icon">
            <WifiBrandIcon />
          </div>
          <span className="login-brand-name">Internetku</span>
        </div>

        <div className="login-help">
          <span className="login-help-text">Butuh bantuan? </span>
          <button
            type="button"
            className="login-inline-link"
            onClick={() => navigate('/hubungi-kami')}
          >
            Hubungi Kami
          </button>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="login-main">
        <div className="login-hero">
          <div className="login-pill-badge">
            <BoltBadgeIcon />
            <span>Internet Cepat &amp; Terpercaya</span>
          </div>
          <h1 className="login-title">Selamat Datang Kembali</h1>
          <p className="login-subtitle">
            Masuk ke akun Anda untuk mengelola paket internet dan tagihan.
          </p>
        </div>

        <div className="login-card">
          <Form
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={({ errorFields }) => {
              message.error(errorFields?.[0]?.errors?.[0] || 'Mohon lengkapi username dan password Anda.');
            }}
            initialValues={{
              username: rememberedUsername,
              remember: true
            }}
            requiredMark={false}
          >
            <Form.Item
              label={<span className="login-field-label">Username</span>}
              name="username"
              rules={[{ required: true, message: 'Masukkan username Anda' }]}
              className="login-form-item"
            >
              <Input
                prefix={<UserInputIcon />}
                placeholder="Masukkan username Anda"
                className="login-input"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              label={<span className="login-field-label">Password</span>}
              name="password"
              rules={[{ required: true, message: 'Masukkan password Anda' }]}
              className="login-form-item"
            >
              <Input.Password
                prefix={<LockInputIcon />}
                placeholder="Masukkan password Anda"
                className="login-input"
                autoComplete="current-password"
              />
            </Form.Item>

            <div className="login-options-row">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="login-remember-checkbox">Ingat saya</Checkbox>
              </Form.Item>
              <button
                type="button"
                className="login-inline-link login-forgot-link"
                onClick={() => navigate('/lupa-password')}
              >
                Lupa Password?
              </button>
            </div>

            <Form.Item className="login-submit-item">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                className="login-submit-btn"
              >
                Masuk
              </Button>
            </Form.Item>
          </Form>

          <div className="login-divider">
            <span>atau</span>
          </div>

          <p className="login-register-prompt">
            Belum punya akun?{' '}
            <button
              type="button"
              className="login-inline-link login-register-link"
              onClick={() => navigate('/register')}
            >
              Daftar Sekarang
            </button>
          </p>
        </div>

        <footer className="login-trust-badges">
          <div className="login-trust-item">
            <ShieldIcon />
            <span>SSL Terenkripsi</span>
          </div>
          <div className="login-trust-item">
            <ClockIcon />
            <span>Support 24/7</span>
          </div>
          <div className="login-trust-item">
            <GlobeIcon />
            <span>99.9% Uptime</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default LoginPage;
