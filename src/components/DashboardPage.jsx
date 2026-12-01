import React, { useEffect, useState } from 'react';
import { Button, Row, Col, Input, message, Modal, Empty, QRCode } from 'antd';
import api from '../services/api';
import TransactionPage from './TransactionPage';
import './DashboardPage.css';

const WifiBrandIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UserCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="9.5" r="3" />
    <path d="M6.8 18.6a6 6 0 0 1 10.4 0" />
  </svg>
);

const BoxIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const ReceiptIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z" />
    <line x1="8" y1="8" x2="16" y2="8" />
    <line x1="8" y1="12" x2="16" y2="12" />
    <line x1="8" y1="16" x2="13" y2="16" />
  </svg>
);

const LogoutIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const TrendIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const TagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const BoltIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <polyline points="12 7 12 12 15 14" />
  </svg>
);

const HashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="4" y1="9" x2="20" y2="9" />
    <line x1="4" y1="15" x2="20" y2="15" />
    <line x1="10" y1="3" x2="8" y2="21" />
    <line x1="16" y1="3" x2="14" y2="21" />
  </svg>
);

const BANNER_THEMES = [
  { bg: '#eef1ff', color: '#3b5bfd' },
  { bg: '#f3ebff', color: '#7c3aed' },
  { bg: '#e6f7ed', color: '#16a34a' },
  { bg: '#fef3e2', color: '#d97706' },
  { bg: '#fce8f0', color: '#db2777' },
  { bg: '#e6f6fc', color: '#0284c7' }
];

const getQuotaLabel = (name = '') => {
  const match = name.match(/\d+\s*GB/i);
  return match ? match[0].replace(/\s+/g, '').toUpperCase() : name;
};

const getQuotaValue = (name = '') => {
  const match = name.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 10;
};

function DashboardPage({ user }) {
  const [packages, setPackages] = useState([]);
  const [activePage, setActivePage] = useState('paket');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [selectedBuyPkg, setSelectedBuyPkg] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [qrSecondsLeft, setQrSecondsLeft] = useState(300);
  const [qrTransactionRef, setQrTransactionRef] = useState('');

  useEffect(() => {
    if (!buyModalOpen || paymentMethod !== 'QRIS') return undefined;
    const timer = window.setInterval(() => {
      setQrSecondsLeft((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [buyModalOpen, paymentMethod]);

  useEffect(() => {
    api.get('/packages')
      .then((res) => setPackages(res.data))
      .catch(() => message.error('Gagal mengambil data paket'));
  }, []);

  const showDetail = (pkg) => setSelectedPkg(pkg);
  const closeDetail = () => setSelectedPkg(null);

  const handleBuyClick = (pkg) => {
    setSelectedBuyPkg(pkg);
    setPaymentMethod('');
    setQrSecondsLeft(300);
    setQrTransactionRef(`TRX-${pkg.id}-${Date.now()}`);
    setBuyModalOpen(true);
  };

  const handleConfirmBuy = async () => {
    if (!paymentMethod) {
      message.error('Silakan pilih metode pembayaran terlebih dahulu.');
      return;
    }

    try {
      await api.post('/transactions', {
        userId: user.id,
        packageId: selectedBuyPkg.id,
        date: new Date().toISOString(),
        paymentMethod
      });
      message.success(`Pembelian ${selectedBuyPkg.name} berhasil dengan ${paymentMethod}!`);
      setBuyModalOpen(false);
    } catch {
      message.error('Transaksi gagal diproses. Silakan coba lagi.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    window.location.href = '/login';
  };

  const enrichedPackages = packages.map((pkg, idx) => {
    const quotaNum = getQuotaValue(pkg.name);
    const theme = BANNER_THEMES[idx % BANNER_THEMES.length];
    return {
      ...pkg,
      quotaLabel: getQuotaLabel(pkg.name),
      speedMbps: pkg.speed || quotaNum,
      duration: pkg.duration || '30 hari',
      code: pkg.code || `PKT-2024-${101 + idx}`,
      isBestSeller: Boolean(pkg.isBestSeller) || quotaNum === 20,
      isPromo: Boolean(pkg.isPromo) || pkg.price <= 50000,
      theme
    };
  });

  const maxSpeed = enrichedPackages.reduce(
    (max, pkg) => (pkg.speedMbps > max ? pkg.speedMbps : max),
    0
  );

  const filteredPackages = enrichedPackages.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === 'terlaris') return pkg.isBestSeller;
    if (activeFilter === 'promo') return pkg.isPromo;
    return true;
  });

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-header-inner">
          <div className="dashboard-brand" onClick={() => setActivePage('paket')}>
            <div className="dashboard-brand-icon">
              <WifiBrandIcon />
            </div>
            <span className="dashboard-brand-name">Internetku</span>
          </div>

          <div className="dashboard-search-wrap">
            <Input
              prefix={<SearchIcon />}
              placeholder="Cari paket internet..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activePage !== 'paket') setActivePage('paket');
              }}
              allowClear
              className="dashboard-search-input"
            />
          </div>

          <div className="dashboard-nav-actions">
            <div className="dashboard-user-greeting">
              <UserCircleIcon />
              <span>
                Selamat Datang, <strong>{user.username}</strong>
              </span>
            </div>

            <div className="dashboard-nav-divider" aria-hidden="true" />

            <button
              type="button"
              className={`dashboard-nav-btn ${activePage === 'paket' ? 'is-active' : ''}`}
              onClick={() => setActivePage('paket')}
            >
              <BoxIcon />
              <span>Paket</span>
            </button>

            <button
              type="button"
              className={`dashboard-nav-btn ${activePage === 'transaksi' ? 'is-active' : ''}`}
              onClick={() => setActivePage('transaksi')}
            >
              <ReceiptIcon />
              <span>Riwayat Transaksi</span>
            </button>

            <button
              type="button"
              className="dashboard-nav-btn dashboard-logout-btn"
              onClick={handleLogout}
            >
              <LogoutIcon />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        {activePage === 'paket' && (
          <>
            <div className="dashboard-page-top">
              <div>
                <h1 className="dashboard-page-title">Paket Internet</h1>
                <p className="dashboard-page-subtitle">
                  Pilih paket yang sesuai dengan kebutuhan Anda
                </p>
              </div>

              <div className="dashboard-filter-group">
                <button
                  type="button"
                  className={`dashboard-filter-btn ${activeFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  <BoxIcon />
                  <span>Semua Paket</span>
                </button>
                <button
                  type="button"
                  className={`dashboard-filter-btn ${activeFilter === 'terlaris' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('terlaris')}
                >
                  <TrendIcon />
                  <span>Terlaris</span>
                </button>
                <button
                  type="button"
                  className={`dashboard-filter-btn ${activeFilter === 'promo' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('promo')}
                >
                  <TagIcon />
                  <span>Promo</span>
                </button>
              </div>
            </div>

            <div className="dashboard-stats-grid">
              <div className="dashboard-stat-card">
                <div className="dashboard-stat-icon is-slate">
                  <BoxIcon />
                </div>
                <div>
                  <div className="dashboard-stat-label">Total Paket</div>
                  <div className="dashboard-stat-value">{packages.length}</div>
                </div>
              </div>

              <div className="dashboard-stat-card">
                <div className="dashboard-stat-icon is-purple">
                  <BoltIcon size={16} />
                </div>
                <div>
                  <div className="dashboard-stat-label">Kecepatan Maks</div>
                  <div className="dashboard-stat-value">{maxSpeed || 100} Mbps</div>
                </div>
              </div>

              <div className="dashboard-stat-card">
                <div className="dashboard-stat-icon is-blue">
                  <ShieldCheckIcon />
                </div>
                <div>
                  <div className="dashboard-stat-label">Jaminan Uptime</div>
                  <div className="dashboard-stat-value">99.9%</div>
                </div>
              </div>
            </div>

            {filteredPackages.length === 0 ? (
              <div className="dashboard-empty-box">
                <Empty description="Paket tidak ditemukan" />
              </div>
            ) : (
              <Row gutter={[20, 20]}>
                {filteredPackages.map((pkg) => (
                  <Col xs={24} sm={12} lg={8} key={pkg.id}>
                    <div className="package-card">
                      <div
                        className="package-banner"
                        style={{
                          backgroundColor: pkg.theme.bg,
                          color: pkg.theme.color
                        }}
                      >
                        {pkg.isBestSeller && (
                          <span className="package-badge-popular">Terlaris</span>
                        )}
                        <span className="package-quota-hero">{pkg.quotaLabel}</span>
                      </div>

                      <div className="package-body">
                        <h3 className="package-title">{pkg.name}</h3>
                        <p className="package-price">
                          Rp {pkg.price.toLocaleString('id-ID')}
                        </p>

                        <ul className="package-meta-list">
                          <li>
                            <ClockIcon />
                            <span>{pkg.duration}</span>
                          </li>
                          <li>
                            <BoltIcon size={13} />
                            <span>{pkg.speedMbps} Mbps</span>
                          </li>
                          <li>
                            <HashIcon />
                            <span>{pkg.code}</span>
                          </li>
                        </ul>

                        <Button
                          type="primary"
                          block
                          className="package-buy-btn"
                          onClick={() => handleBuyClick(pkg)}
                        >
                          Beli Sekarang
                        </Button>

                        <button
                          type="button"
                          className="package-detail-link"
                          onClick={() => showDetail(pkg)}
                        >
                          Detail Paket
                        </button>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            )}
          </>
        )}

        {activePage === 'transaksi' && <TransactionPage user={user} />}
      </main>

      <Modal
        open={!!selectedPkg}
        onCancel={closeDetail}
        footer={null}
        title={`Detail Paket: ${selectedPkg?.name}`}
      >
        <p><strong>Kuota:</strong> {selectedPkg?.quotaLabel}</p>
        <p><strong>Harga:</strong> Rp {selectedPkg?.price.toLocaleString('id-ID')}</p>
        <p><strong>Kecepatan:</strong> {selectedPkg?.speedMbps} Mbps</p>
        <p><strong>Masa Aktif:</strong> {selectedPkg?.duration}</p>
        <p><strong>Kode Paket:</strong> {selectedPkg?.code}</p>
        <p><strong>Deskripsi:</strong> Internet cepat dan stabil untuk streaming, kerja, dan belajar.</p>
      </Modal>

      <Modal
        open={buyModalOpen}
        onCancel={() => setBuyModalOpen(false)}
        onOk={paymentMethod === 'QRIS' ? undefined : handleConfirmBuy}
        okText="Konfirmasi Bayar"
        cancelText="Batal"
        footer={paymentMethod === 'QRIS' ? [
          <Button key="cancel" onClick={() => setBuyModalOpen(false)}>Batal</Button>,
          <Button key="confirm" type="primary" disabled={qrSecondsLeft === 0} onClick={handleConfirmBuy}>
            Pembayaran Berhasil
          </Button>
        ] : undefined}
        title="Konfirmasi Pembelian"
      >
        {selectedBuyPkg && (
          <>
            <p><strong>Nama Paket:</strong> {selectedBuyPkg.name}</p>
            <p><strong>Harga:</strong> Rp {selectedBuyPkg.price.toLocaleString('id-ID')}</p>

            <p style={{ marginBottom: 8 }}><strong>Metode Pembayaran:</strong></p>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="dashboard-payment-select"
            >
              <option value="">-- Pilih Metode Pembayaran --</option>
              <option value="GOPAY">GOPAY</option>
              <option value="OVO">OVO</option>
              <option value="DANA">DANA</option>
              <option value="QRIS">QRIS</option>
            </select>
            {paymentMethod === 'QRIS' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginTop: 20, textAlign: 'center' }}>
                <QRCode
                  value={JSON.stringify({ transaction: qrTransactionRef, package: selectedBuyPkg.name, amount: selectedBuyPkg.price })}
                  size={200}
                />
                <strong>QRIS</strong>
                <span>Berlaku {Math.floor(qrSecondsLeft / 60)}:{String(qrSecondsLeft % 60).padStart(2, '0')}</span>
                {qrSecondsLeft === 0 && <span style={{ color: '#cf1322' }}>Waktu pembayaran habis. Tutup lalu mulai kembali.</span>}
              </div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}

export default DashboardPage;
