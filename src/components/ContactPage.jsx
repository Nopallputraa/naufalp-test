import React, { useState } from 'react';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
import './ContactPage.css';

const WifiBrandIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const BoltIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
  </svg>
);

const ChatIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const HeadsetIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <polyline points="3 7 12 13 21 7" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const UserIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ContactPhoneIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="2" />
    <path d="M6 16a3 3 0 0 1 6 0" />
    <line x1="14" y1="9" x2="18" y2="9" />
    <line x1="14" y1="13" x2="18" y2="13" />
  </svg>
);

const WifiOffIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="2" y1="2" x2="22" y2="22" />
    <path d="M8.5 16.5a5 5 0 0 1 7 0" />
    <path d="M5 12.86a10 10 0 0 1 5.17-2.69" />
    <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
    <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const ReceiptIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z" />
    <line x1="8" y1="8" x2="16" y2="8" />
    <line x1="8" y1="12" x2="16" y2="12" />
    <line x1="8" y1="16" x2="13" y2="16" />
  </svg>
);

const HomePlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <line x1="9" y1="14" x2="15" y2="14" />
  </svg>
);

const HelpCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const SpeedIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 13l4-4" />
    <path d="M3.34 17a10 10 0 1 1 17.32 0" />
  </svg>
);

const RestartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  </svg>
);

const TimerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2 2" />
    <path d="M9 2h6" />
  </svg>
);

const TicketIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M13 5v2M13 17v2M13 11v2" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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

const TOPICS = [
  { value: 'Koneksi Lambat / LOS', label: 'Koneksi/LOS', icon: <WifiOffIcon /> },
  { value: 'Billing / Pembayaran', label: 'Tagihan & Paket', icon: <ReceiptIcon /> },
  { value: 'Pemasangan Baru', label: 'Pasang Baru', icon: <HomePlusIcon /> },
  { value: 'Pertanyaan Umum', label: 'Tanya Umum', icon: <HelpCircleIcon /> }
];

function ContactPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('Koneksi Lambat / LOS');
  const [detailMessage, setDetailMessage] = useState('');
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'submitting' | 'sent'

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    const trimmedName = fullName.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedDetail = detailMessage.trim();

    if (trimmedName.length < 2) {
      message.error('Nama lengkap atau akun pelanggan minimal 2 karakter.');
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 9 && digitsOnly.length <= 15;

    if (!isEmail && !isPhone) {
      message.error('Masukkan nomor WhatsApp atau alamat email aktif yang valid.');
      return;
    }

    if (trimmedDetail.length < 10) {
      message.error('Detail laporan atau pertanyaan minimal 10 karakter.');
      return;
    }

    setSubmitState('submitting');
    setTimeout(() => {
      setSubmitState('sent');
      message.success('Laporan berhasil dikirim! Tiket #IK-8921 telah dibuat.');
    }, 700);
  };

  return (
    <div className="login-page contact-page">
      {/* Dekorasi latar belakang */}
      <div className="login-bg-blob login-bg-blob--top-left" aria-hidden="true" />
      <div className="login-bg-blob login-bg-blob--bottom-right" aria-hidden="true" />
      <div className="login-bg-circle-accent" aria-hidden="true" />
      <div className="login-bg-dots login-bg-dots--top-right" aria-hidden="true" />
      <div className="login-bg-dots login-bg-dots--bottom-left" aria-hidden="true" />

      {/* Header */}
      <header className="login-header">
        <div className="login-brand contact-brand" onClick={() => navigate('/login')}>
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
      <main className="contact-main">
        {/* Hero */}
        <section className="contact-hero">
          <div className="login-pill-badge contact-pill-badge">
            <BoltIcon />
            <span>Pusat Bantuan &amp; Layanan 24/7</span>
          </div>
          <h1 className="contact-title">Hubungi Tim Dukungan Kami</h1>
          <p className="contact-subtitle">
            Ada kendala dengan koneksi internet, paket langganan, atau pertanyaan seputar layanan?
            Tim teknis kami siap mendampingi Anda setiap saat.
          </p>
        </section>

        {/* 3 Kanal Kontak Cepat */}
        <section className="contact-channels-grid">
          <a
            className="contact-channel-card"
            href="https://wa.me/62895396153081"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-channel-icon is-blue">
              <ChatIcon />
            </div>
            <div className="contact-channel-body">
              <div className="contact-channel-head">
                <span className="contact-channel-title">WhatsApp Resmi</span>
                <span className="contact-channel-tag is-blue">
                  <span className="contact-live-dot" />
                  &lt; 5 mnt
                </span>
              </div>
              <p className="contact-channel-value">+62 895-3961-53081</p>
              <span className="contact-channel-action is-blue">
                Chat WhatsApp <ArrowRightIcon />
              </span>
            </div>
          </a>

          <a className="contact-channel-card" href="tel:08001234567">
            <div className="contact-channel-icon is-purple">
              <HeadsetIcon />
            </div>
            <div className="contact-channel-body">
              <div className="contact-channel-head">
                <span className="contact-channel-title">Free Hotline</span>
                <span className="contact-channel-tag is-purple">24 Jam Bebas Pulsa</span>
              </div>
              <p className="contact-channel-value">1000-0-INTERNETKU</p>
              <span className="contact-channel-action is-purple">
                Panggil Hotline <PhoneIcon />
              </span>
            </div>
          </a>

          <a className="contact-channel-card" href="mailto:support@internetku.id">
            <div className="contact-channel-icon is-emerald">
              <MailIcon />
            </div>
            <div className="contact-channel-body">
              <div className="contact-channel-head">
                <span className="contact-channel-title">Email Support</span>
                <span className="contact-channel-tag is-emerald">Tiket Resmi</span>
              </div>
              <p className="contact-channel-value">support@internetku.id</p>
              <span className="contact-channel-action is-emerald">
                Kirim Tiket <SendIcon />
              </span>
            </div>
          </a>
        </section>

        {/* Grid Utama: Formulir Tiket (Kiri) + Status & Kantor (Kanan) */}
        <section className="contact-content-grid">
          {/* Formulir Tiket Kendala */}
          <div className="contact-form-card">
            <div className="contact-form-banner">
              <div className="contact-form-banner-left">
                <div className="contact-form-banner-icon">
                  <HeadsetIcon />
                </div>
                <div>
                  <h2 className="contact-card-heading">Formulir Tiket Kendala</h2>
                  <p className="contact-card-sub">Prioritas penanganan sesuai SLA jaringan</p>
                </div>
              </div>
              <span className="contact-open-badge">Formulir Terbuka</span>
            </div>

            <form className="contact-form" onSubmit={handleFormSubmit} noValidate>
              <div className="contact-identity-grid">
                <div className="contact-field">
                  <label htmlFor="fullName">
                    Nama Lengkap / Akun Pelanggan <span className="contact-required">*</span>
                  </label>
                  <div className="contact-input-wrap">
                    <span className="contact-input-prefix">
                      <UserIcon />
                    </span>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="cth: Naufal / CUST-0001"
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contactInfo">
                    WhatsApp atau Email Aktif <span className="contact-required">*</span>
                  </label>
                  <div className="contact-input-wrap">
                    <span className="contact-input-prefix">
                      <ContactPhoneIcon />
                    </span>
                    <input
                      id="contactInfo"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="0895xxxx atau email@anda.com"
                    />
                  </div>
                </div>
              </div>

              <div className="contact-field">
                <span className="contact-field-title">
                  Kategori Kebutuhan atau Gangguan <span className="contact-required">*</span>
                </span>
                <div className="contact-topics-grid">
                  {TOPICS.map((item) => {
                    const isSelected = topic === item.value;
                    return (
                      <label
                        key={item.value}
                        className={`contact-topic-chip ${isSelected ? 'is-selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="topic"
                          value={item.value}
                          checked={isSelected}
                          onChange={() => setTopic(item.value)}
                        />
                        {item.icon}
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="contact-field">
                <div className="contact-textarea-head">
                  <label htmlFor="detailMessage">
                    Detail Laporan atau Pertanyaan <span className="contact-required">*</span>
                  </label>
                  <span className="contact-textarea-hint">Sebutkan jika lampu modem merah/LOS</span>
                </div>
                <textarea
                  id="detailMessage"
                  rows={4}
                  required
                  value={detailMessage}
                  onChange={(e) => setDetailMessage(e.target.value)}
                  placeholder="Jelaskan kendala Anda secara spesifik (misal: Lampu indikator LOS merah kedip sejak jam 10:00 WIB, alamat Jl. Anggrek No. 4...)"
                />
              </div>

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className={`contact-submit-btn ${submitState === 'sent' ? 'is-sent' : ''}`}
              >
                {submitState === 'submitting' && (
                  <>
                    <span className="contact-spinner" />
                    <span>Mengirimkan tiket...</span>
                  </>
                )}
                {submitState === 'sent' && <span>Terkirim</span>}
                {submitState === 'idle' && (
                  <>
                    <span>Kirim Pesan Sekarang</span>
                    <SendIcon />
                  </>
                )}
              </button>

              {submitState === 'sent' && (
                <div className="contact-submit-alert" role="status">
                  <CheckCircleIcon />
                  <span>
                    Pesan Anda berhasil diterima! Tiket <strong>#IK-8921</strong> telah dibuat.
                    Tim kami segera merespons via WhatsApp/Email.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Kolom Kanan: Status Jaringan & Kantor Layanan */}
          <div className="contact-side-column">
            <div className="contact-side-card">
              <div className="contact-status-head">
                <div className="contact-status-title-wrap">
                  <span className="contact-ping-dot" />
                  <span className="contact-side-title">Status Jaringan Nasional</span>
                </div>
                <span className="contact-status-pill">Normal Operasional</span>
              </div>

              <div className="contact-latency-box">
                <div className="contact-latency-head">
                  <span>Rata-rata Latensi 24 Jam</span>
                  <strong>12 ms</strong>
                </div>
                <svg className="contact-sparkline" fill="none" preserveAspectRatio="none" viewBox="0 0 240 50">
                  <path
                    d="M0 38 Q 30 20, 60 30 T 120 18 T 180 24 T 240 12 L 240 50 L 0 50 Z"
                    fill="currentColor"
                    fillOpacity="0.12"
                  />
                  <path
                    d="M0 38 Q 30 20, 60 30 T 120 18 T 180 24 T 240 12"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div className="contact-metrics-grid">
                <div className="contact-metric-box">
                  <span>Jaminan Uptime</span>
                  <strong>99.98%</strong>
                </div>
                <div className="contact-metric-box">
                  <span>Teknisi Standby</span>
                  <strong className="is-blue">34 Tim</strong>
                </div>
              </div>
            </div>

            <div className="contact-side-card">
              <div className="contact-office-head">
                <div className="contact-office-icon">
                  <BuildingIcon />
                </div>
                <div>
                  <h3 className="contact-card-heading">Kantor Layanan Utama</h3>
                  <p className="contact-card-sub">Kunjungan langsung &amp; pergantian perangkat</p>
                </div>
              </div>

              <ul className="contact-office-list">
                <li>
                  <MapPinIcon />
                  <span>
                    Internetku Tower, Lantai 5, Kawasan Ring Road, Jl. Chelsea Biru, Kota DIY 12950
                  </span>
                </li>
                <li>
                  <ClockIcon />
                  <span>Operasional CS: 24 Jam Nonstop (Senin - Minggu)</span>
                </li>
                <li>
                  <SpeedIcon />
                  <span>Dispatch Teknisi Visit: 09.00 - 21.00 WIB setiap hari</span>
                </li>
              </ul>

              <div className="contact-noc-banner" aria-hidden="true">
                <div className="contact-noc-badge">NOC • DIY Operasi</div>
                <div className="contact-noc-nodes">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Singkat */}
        <section className="contact-faq-card">
          <div className="contact-faq-head">
            <h2 className="contact-card-heading">Pertanyaan yang Sering Diajukan</h2>
            <p className="contact-card-sub">
              Coba langkah mandiri berikut sebelum memanggil teknisi lapangan.
            </p>
          </div>

          <div className="contact-faq-grid">
            <div className="contact-faq-item">
              <div className="contact-faq-icon is-blue">
                <RestartIcon />
              </div>
              <div>
                <h4>Lampu LOS Merah Berkedip?</h4>
                <p>
                  Cabut kabel adaptor modem selama 30 detik lalu pasang kembali. Pastikan kabel optik
                  kuning tidak tertekuk tajam.
                </p>
              </div>
            </div>

            <div className="contact-faq-item">
              <div className="contact-faq-icon is-purple">
                <TimerIcon />
              </div>
              <div>
                <h4>Berapa Lama Tim Merespons?</h4>
                <p>
                  Layanan chat merespons dalam 5 menit. Apabila dibutuhkan kunjungan teknisi, jadwal
                  ditetapkan dalam kurun &lt; 4 jam.
                </p>
              </div>
            </div>

            <div className="contact-faq-item">
              <div className="contact-faq-icon is-emerald">
                <TicketIcon />
              </div>
              <div>
                <h4>Cara Cek Tiket Gangguan?</h4>
                <p>
                  Nomor tiket otomatis dikirim via SMS &amp; WhatsApp. Anda juga dapat melacak
                  progress via dashboard akun Anda.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges Footer */}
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

export default ContactPage;
