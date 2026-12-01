import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './LoginPage.css';
import './RegisterPage.css';

const WifiBrandIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const BoltIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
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

const CheckCircleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4z" />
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

function RegisterPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [passwordValue, setPasswordValue] = useState('');
  const navigate = useNavigate();

  const isPasswordLongEnough = passwordValue.length >= 6;

  const onFinish = async (values) => {
    const trimmedUsername = values.username.trim();
    setLoading(true);

    try {
      const existingRes = await api.get('/users');
      const usernameExists = existingRes.data.some(
        (u) => u.username.toLowerCase() === trimmedUsername.toLowerCase()
      );

      if (usernameExists) {
        message.error('Username sudah terdaftar, silakan pilih username lain');
        setLoading(false);
        return;
      }

      await api.post('/users', {
        username: trimmedUsername,
        password: values.password
      });

      message.success('Pendaftaran berhasil! Silakan masuk dengan akun Anda.');
      navigate('/login');
    } catch (err) {
      message.error('Terjadi kesalahan saat mendaftar. Pastikan server aktif.');
    }

    setLoading(false);
  };

  return (
    <div className="login-page">
      {/* Dekorasi latar belakang */}
      <div className="login-bg-blob login-bg-blob--top-left" aria-hidden="true" />
      <div className="login-bg-blob login-bg-blob--bottom-right" aria-hidden="true" />
      <div className="login-bg-circle-accent register-bg-circle-top" aria-hidden="true" />
      <div className="login-bg-circle-accent register-bg-circle-bottom" aria-hidden="true" />

      {/* Header */}
      <header className="login-header">
        <div className="login-brand">
          <div className="login-brand-icon">
            <WifiBrandIcon />
          </div>
          <span className="login-brand-name">Internetku</span>
        </div>

        <div className="login-help">
          <span className="login-help-text">Sudah punya akun? </span>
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
      <main className="login-main">
        <div className="login-hero">
          <div className="login-pill-badge register-pill-badge">
            <BoltIcon />
            <span>Registrasi Cepat &amp; Mudah</span>
          </div>
          <h1 className="login-title">Buat Akun Baru</h1>
          <p className="login-subtitle register-subtitle">
            Daftar sekarang untuk mulai berlangganan paket internet terbaik dan pantau transaksi Anda.
          </p>
        </div>

        <div className="login-card register-card">
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={({ errorFields }) => {
              message.error(errorFields?.[0]?.errors?.[0] || 'Mohon periksa kembali data pendaftaran Anda.');
            }}
            requiredMark={false}
          >
            <Form.Item
              label={<span className="login-field-label">Username</span>}
              name="username"
              rules={[
                { required: true, message: 'Masukkan username Anda' },
                {
                  validator: (_, value) => {
                    if (!value || value.trim().length >= 3) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Username minimal 3 karakter'));
                  }
                }
              ]}
              className="login-form-item"
            >
              <Input
                prefix={<AtSignIcon />}
                placeholder="Pilih username Anda"
                className="login-input"
                autoComplete="username"
              />
            </Form.Item>

            <div className="register-password-grid">
              <Form.Item
                label={<span className="login-field-label">Password</span>}
                name="password"
                rules={[
                  { required: true, message: 'Masukkan password' },
                  { min: 6, message: 'Password minimal 6 karakter' }
                ]}
                className="login-form-item register-password-item"
              >
                <Input.Password
                  prefix={<LockInputIcon />}
                  placeholder="Minimal 6 karakter"
                  className="login-input"
                  autoComplete="new-password"
                  onChange={(e) => setPasswordValue(e.target.value)}
                />
              </Form.Item>

              <Form.Item
                label={<span className="login-field-label">Konfirmasi Password</span>}
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Ulangi password Anda' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Password tidak cocok'));
                    }
                  })
                ]}
                className="login-form-item register-password-item"
              >
                <Input.Password
                  prefix={<LockInputIcon />}
                  placeholder="Ulangi password"
                  className="login-input"
                  autoComplete="new-password"
                />
              </Form.Item>
            </div>

            <div className={`register-password-hint ${isPasswordLongEnough ? 'is-valid' : ''}`}>
              <CheckCircleIcon />
              <span>Gunakan minimal 6 karakter.</span>
            </div>

            <Form.Item
              name="agreement"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(new Error('Anda harus menyetujui Syarat & Ketentuan'))
                }
              ]}
              className="register-terms-item"
            >
              <Checkbox className="register-terms-checkbox">
                <span className="register-terms-text">
                  Saya menyetujui{' '}
                  <button
                    type="button"
                    className="login-inline-link"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      message.info('Syarat & Ketentuan layanan Internetku berlaku untuk semua paket.');
                    }}
                  >
                    Syarat &amp; Ketentuan
                  </button>{' '}
                  serta{' '}
                  <button
                    type="button"
                    className="login-inline-link"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      message.info('Data akun Anda dijaga kerahasiaannya oleh Internetku.');
                    }}
                  >
                    Kebijakan Privasi
                  </button>{' '}
                  Internetku.
                </span>
              </Checkbox>
            </Form.Item>

            <Form.Item className="login-submit-item">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                className="login-submit-btn"
              >
                Daftar Sekarang
              </Button>
            </Form.Item>
          </Form>

          <div className="login-divider">
            <span>atau</span>
          </div>

          <p className="login-register-prompt">
            Sudah punya akun?{' '}
            <button
              type="button"
              className="login-inline-link login-register-link"
              onClick={() => navigate('/login')}
            >
              Masuk Sekarang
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

export default RegisterPage;
