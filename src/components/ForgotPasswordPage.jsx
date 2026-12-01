import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './LoginPage.css';
import './ForgotPasswordPage.css';

const WifiBrandIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LockResetIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
    <rect x="9.5" y="11" width="5" height="4" rx="1" />
    <path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" />
  </svg>
);

const AtSignIcon = () => (
  <svg className="login-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
  </svg>
);

const LockInputIcon = () => (
  <svg className="login-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const HeadsetIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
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

function ForgotPasswordPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    const trimmedUsername = (values.username || '').trim();
    setLoading(true);

    try {
      const res = await api.get('/users');
      const matchedUser = res.data.find(
        (u) => u.username.toLowerCase() === trimmedUsername.toLowerCase()
      );

      if (!matchedUser || matchedUser.password !== values.oldPassword) {
        message.error('Username atau password lama salah.');
        setLoading(false);
        return;
      }

      if (values.oldPassword === values.newPassword) {
        message.warning('Password baru tidak boleh sama dengan password lama.');
        setLoading(false);
        return;
      }

      await api.patch(`/users/${matchedUser.id}`, {
        password: values.newPassword
      });

      message.success('Password berhasil diperbarui! Silakan masuk dengan password baru Anda.');
      navigate('/login');
    } catch (err) {
      message.error('Terjadi kesalahan saat memproses pemulihan akun.');
    }

    setLoading(false);
  };

  return (
    <div className="login-page forgot-page">
      {/* Dekorasi latar belakang */}
      <div className="login-bg-blob login-bg-blob--top-left" aria-hidden="true" />
      <div className="login-bg-blob login-bg-blob--bottom-right" aria-hidden="true" />
      <div className="login-bg-circle-accent" aria-hidden="true" />
      <div className="login-bg-dots login-bg-dots--top-right" aria-hidden="true" />
      <div className="login-bg-dots login-bg-dots--bottom-left" aria-hidden="true" />

      {/* Header */}
      <header className="login-header">
        <div className="login-brand forgot-brand" onClick={() => navigate('/login')}>
          <div className="login-brand-icon">
            <WifiBrandIcon />
          </div>
          <span className="login-brand-name">Internetku</span>
        </div>

        <div className="login-help">
          <span className="login-help-text">Sudah ingat password? </span>
          <button
            type="button"
            className="login-inline-link"
            onClick={() => navigate('/login')}
          >
            Masuk
          </button>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="login-main forgot-main">
        <div className="login-hero">
          <div className="login-pill-badge forgot-pill-badge">
            <LockResetIcon />
            <span>Pemulihan Akun</span>
          </div>
          <h1 className="login-title">Lupa Password?</h1>
          <p className="login-subtitle forgot-subtitle">
            Masukkan username dan password lama Anda untuk mengganti kata sandi akun dengan aman.
          </p>
        </div>

        <div className="login-card forgot-card">
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={({ errorFields }) => {
              message.error(errorFields?.[0]?.errors?.[0] || 'Mohon periksa kembali isian form pemulihan password.');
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
                prefix={<AtSignIcon />}
                placeholder="Masukkan username Anda"
                className="login-input"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              label={<span className="login-field-label">Password Lama</span>}
              name="oldPassword"
              rules={[{ required: true, message: 'Masukkan password lama Anda' }]}
              className="login-form-item"
            >
              <Input.Password
                prefix={<LockInputIcon />}
                placeholder="Masukkan password lama Anda"
                className="login-input"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item
              label={
                <div className="forgot-label-row">
                  <span className="login-field-label">Password Baru</span>
                  <span className="forgot-label-hint">Minimal 6 karakter</span>
                </div>
              }
              name="newPassword"
              rules={[
                { required: true, message: 'Masukkan password baru' },
                { min: 6, message: 'Password minimal 6 karakter' }
              ]}
              className="login-form-item"
            >
              <Input.Password
                prefix={<LockInputIcon />}
                placeholder="Minimal 6 karakter"
                className="login-input"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item
              label={<span className="login-field-label">Konfirmasi Password Baru</span>}
              name="confirmPassword"
              dependencies={['newPassword']}
              rules={[
                { required: true, message: 'Ulangi password baru' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Password baru tidak cocok'));
                  }
                })
              ]}
              className="login-form-item"
            >
              <Input.Password
                prefix={<LockInputIcon />}
                placeholder="Ulangi password baru"
                className="login-input"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item className="forgot-submit-item">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                className="login-submit-btn forgot-submit-btn"
              >
                <span>Simpan Password Baru</span>
                <ArrowRightIcon />
              </Button>
            </Form.Item>
          </Form>

          <div className="forgot-divider">
            <span className="forgot-divider-line" />
            <span className="forgot-divider-text">atau</span>
            <span className="forgot-divider-line" />
          </div>

          <div className="forgot-back-wrap">
            <button
              type="button"
              className="forgot-back-btn"
              onClick={() => navigate('/login')}
            >
              <ArrowLeftIcon />
              <span>Ingat kata sandi Anda?</span>
              <span className="forgot-back-accent">Masuk Sekarang</span>
            </button>
          </div>

          <div className="forgot-assist-box">
            <div className="forgot-assist-icon">
              <HeadsetIcon />
            </div>
            <div className="forgot-assist-body">
              <strong>Mengalami kendala pemulihan akun?</strong>
              <p>
                Layanan Customer Support 24 Jam siap membantu melalui{' '}
                <button
                  type="button"
                  className="login-inline-link"
                  onClick={() => navigate('/hubungi-kami')}
                >
                  WhatsApp Resmi
                </button>{' '}
                atau Telepon Bebas Pulsa di <strong>0800-1-INTERNETKU</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="forgot-security-note">
          <ShieldIcon />
          <span>
            Tautan reset aman dan terenkripsi. Internetku tidak pernah meminta PIN transaksi atau
            password via telepon.
          </span>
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

export default ForgotPasswordPage;
