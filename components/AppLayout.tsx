import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Drawer } from 'antd';
import { 
  HomeOutlined, 
  DownloadOutlined, 
  ShoppingOutlined,
  LoginOutlined,
  MenuOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/router';

const { Header, Content, Footer } = Layout;
const { Text } = Typography;

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigation items
  const navigationItems = [
    {
      key: 'home',
      label: 'Home',
      href: '/',
    },
    {
      key: 'download',
      label: 'Download',
      href: '/download',
    },
    {
      key: 'purchase',
      label: 'Pricing',
      href: '/purchase',
    },
  ];



  const handleNavigation = (href: string) => {
    router.push(href);
  };

  const handleFAQClick = () => {
    router.push('/purchase#faq');
  };

  const getLinkStyle = (linkId: string) => ({
    color: '#6B7280',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'none',
    cursor: 'not-allowed',
    opacity: 0.6
  });

  return (
    <Layout style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      {/* Header */}
      <Header 
        style={{ 
          background: 'rgba(255, 255, 255, 0.5)', 
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          padding: '0 16px',
          borderBottom: '1px solid rgba(240, 240, 240, 0.3)',
          height: '64px',
          lineHeight: '64px',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}
        className="responsive-header"
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          height: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 8px'
        }}>
          {/* Logo */}
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            onClick={() => router.push('/')}
          >
            <img 
              src="/images/logo.png" 
              alt="NetCloudTunnel logo" 
              style={{
                height: '32px',
                width: 'auto',
                objectFit: 'contain'
              }}
              className="logo-responsive"
            />
            <div className="brand-text-container">
              <Text 
                strong 
                className="brand-name-responsive"
                style={{ 
                  fontSize: '20px', 
                  color: '#0A0B0D',
                  fontWeight: '600',
                  lineHeight: '1',
                  margin: '0',
                  padding: '0',
                  display: 'inline-block'
                }}
              >
                NetCloudTunnel
              </Text>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden-mobile" style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '32px' }}>
            {navigationItems.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <Button
                  key={item.key}
                  type="text"
                  onClick={() => handleNavigation(item.href)}
                  style={{
                    fontSize: '16px',
                    fontWeight: '500',
                    color: isActive ? '#219BF3' : '#333',
                    padding: '0 16px',
                    height: '40px',
                    border: 'none',
                    background: 'transparent',
                    transition: 'color 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#219BF3';
                  }}
                  onMouseLeave={(e) => {
                    const isCurrentActive = router.pathname === item.href;
                    e.currentTarget.style.color = isCurrentActive ? '#219BF3' : '#333';
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </div>

          {/* Right side buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Desktop buttons */}
            <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Button 
                type="text"
                onClick={() => router.push('/register')}
                style={{
                  color: '#219BF3',
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '4px 12px'
                }}
              >
                Register
              </Button>
              <Button 
                type="primary"
                onClick={() => router.push('/login')}
                style={{
                  background: '#219BF3',
                  borderColor: '#219BF3',
                  borderRadius: '6px',            
                  fontSize: '14px',
                  fontWeight: '500',
                  padding: '6px 16px',
                  height: '36px'
                }}
              >
                Free Trial
              </Button>
            </div>
            
            {/* Mobile menu button */}
            <Button 
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setMobileMenuOpen(true)}
              style={{
                color: '#219BF3',
                fontSize: '18px',
                padding: '8px'
              }}
              className="block-mobile hidden-desktop"
            />
          </div>
        </div>
      </Header>
      
      {/* Mobile Navigation Drawer */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img 
              src="/images/logo.png" 
              alt="NetCloudTunnel logo" 
              style={{
                height: '24px',
                width: 'auto',
                objectFit: 'contain'
              }}
            />
            <Text strong style={{ fontSize: '16px', color: '#0A0B0D' }}>
              NetCloudTunnel
            </Text>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        width={280}
        styles={{
          body: { padding: '20px 16px' }
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Mobile Navigation Items */}
          {navigationItems.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Button
                key={item.key}
                type="text"
                size="large"
                onClick={() => {
                  handleNavigation(item.href);
                  setMobileMenuOpen(false);
                }}
                style={{
                  textAlign: 'left',
                  justifyContent: 'flex-start',
                  height: '44px',
                  fontSize: '16px',
                  color: isActive ? '#219BF3' : '#333',
                  fontWeight: isActive ? '600' : '400',
                  transition: 'color 0.3s ease'
                }}
              >
                {item.label}
              </Button>
            );
          })}
          
          <div style={{ borderTop: '1px solid #f0f0f0', margin: '16px 0' }} />
          
          {/* Mobile Auth Buttons */}
          <Button 
            type="default"
            size="large"
            onClick={() => {
              router.push('/register');
              setMobileMenuOpen(false);
            }}
            style={{
              borderColor: '#219BF3',
              color: '#219BF3',
              height: '44px',
              fontSize: '16px'
            }}
          >
            Register
          </Button>
          
          <Button 
            type="primary"
            size="large"
            onClick={() => {
              router.push('/login');
              setMobileMenuOpen(false);
            }}
            style={{
              background: '#219BF3',
              borderColor: '#219BF3',
              height: '44px',
              fontSize: '16px'
            }}
          >
            Free Trial
          </Button>
        </div>
      </Drawer>

      {/* Content */}
      <Content style={{ background: '#F9FAFB' }}>
        {children}
      </Content>

      {/* Footer */}
      <Footer style={{ 
        background: '#15181F', 
        color: '#fff',
        padding: '0',
        marginTop: '-60px'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          padding: '0 24px'
        }}>
          {/* Top service icons section - Responsive Layout */}
          <div style={{ 
            padding: '32px 0 24px 0',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              alignItems: 'center'
            }}
            className="footer-services-grid"
            >
              {/* VIP Service */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img 
                  src="/images/vip-service.png" 
                  alt="VIP Service" 
                  className="icon-responsive"
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    VIP Service
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    Personalized Custom Service
                  </p>
                </div>
              </div>

              {/* Free Trial */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img 
                  src="/images/free-use.png" 
                  alt="Free Trial" 
                  className="icon-responsive"
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    Free Trial
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    No Cost Experience Service
                  </p>
                </div>
              </div>

              {/* Feedback & Support */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img 
                  src="/images/feedback.png" 
                  alt="Feedback & Support" 
                  className="icon-responsive"
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    Feedback & Support
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    User Feedback Collection
                  </p>
                </div>
              </div>

              {/* Multi-Channel Support */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img 
                  src="/images/multi-channel.png" 
                  alt="Multi-Channel Support" 
                  className="icon-responsive"
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    Multi-Channel Support
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    Comprehensive Technical Support
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main footer content */}
          <div 
            style={{ 
              padding: '32px 0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px'
            }}
            className="footer-main-grid"
          >
            {/* Column 1 - Company Info */}
            <div style={{ gridColumn: 'span 1' }}>
              <h3 style={{ color: '#fff', margin: '0 0 20px 0', fontSize: '16px', fontWeight: '600' }}>
                NetCloudTunnel
              </h3>
              <div style={{ marginBottom: '16px' }}>
                <p style={{ color: '#9CA3AF', margin: '0 0 6px 0', fontSize: '13px' }}>
                  Company Address:
                </p>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '12px', lineHeight: '1.4' }}>
                  
                </p>
              </div>
              <div>
                <p style={{ color: '#9CA3AF', margin: '0 0 6px 0', fontSize: '13px' }}>
                  Contact Phone:
                </p>
                <p style={{ color: '#fff', margin: '0', fontSize: '13px', fontWeight: '500' }}>
                  400-028-1024
                </p>
              </div>
            </div>

            {/* Column 2 - Products */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 20px 0', fontSize: '15px', fontWeight: '600' }}>
                Products & Services
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('network-penetration')}>
                    Network Penetration
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('remote-access')}>
                    Remote Access
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('smart-routing')}>
                    Smart Routing
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('enterprise-solutions')}>
                    Enterprise Solutions
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3 - Support */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 20px 0', fontSize: '15px', fontWeight: '600' }}>
                Technical Support
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('user-guide')}>
                    User Guide
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('faq')}>
                    FAQ
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('documentation')}>
                    Documentation
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('contact-support')}>
                    Contact Support
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 4 - Company */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 20px 0', fontSize: '15px', fontWeight: '600' }}>
                About Us
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('company-profile')}>
                    Company Profile
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('news-updates')}>
                    News & Updates
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('careers')}>
                    Careers
                  </span>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span style={getLinkStyle('partners')}>
                    Partners
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 5 - QR Codes */}
            <div className="footer-qr-section">
              <h4 style={{ color: '#fff', margin: '0 0 20px 0', fontSize: '15px', fontWeight: '600' }}>
                Follow Us
              </h4>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ 
                  width: '70px', 
                  height: '70px', 
                  background: '#fff',
                  marginBottom: '6px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px'
                }}>
                  <img 
                    src="/images/qr-code.png" 
                    alt="WeChat QR Code" 
                    className="qr-responsive"
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'contain'
                    }} 
                  />
                </div>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '12px' }}>
                  WeChat Official
                </p>
              </div>
              <div>
                <div style={{ 
                  width: '70px', 
                  height: '70px', 
                  background: '#fff',
                  marginBottom: '6px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px'
                }}>
                  <img 
                    src="/images/qr-code.png" 
                    alt="Mobile App QR Code" 
                    className="qr-responsive"
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'contain'
                    }} 
                  />
                </div>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '12px' }}>
                  Mobile App
                </p>
              </div>
            </div>
          </div>

          {/* Bottom links */}
          <div style={{ 
            padding: '24px 0',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <span style={getLinkStyle('privacy-policy')}>
                Privacy Policy
              </span>
              <span style={getLinkStyle('terms-service')}>
                Terms of Service
              </span>
              <span style={getLinkStyle('disclaimer')}>
                Disclaimer
              </span>
              <span style={getLinkStyle('sitemap')}>
                Sitemap
              </span>
            </div>
            <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
              © 2024 NetCloudTunnel. All Rights Reserved | ICP License: xxxxxxxx
            </p>
          </div>
        </div>
      </Footer>
    </Layout>
  );
};

export default AppLayout;