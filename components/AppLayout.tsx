import React from 'react';
import { Layout, Menu, Button, Typography } from 'antd';
import { 
  HomeOutlined, 
  DownloadOutlined, 
  ShoppingOutlined,
  LoginOutlined 
} from '@ant-design/icons';
import { useRouter } from 'next/router';

const { Header, Content, Footer } = Layout;
const { Text } = Typography;

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const router = useRouter();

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

  return (
    <Layout style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      {/* Header */}
      <Header 
        style={{ 
          background: '#fff', 
          padding: '0 24px',
          borderBottom: '1px solid #f0f0f0',
          height: '72px',
          lineHeight: '72px',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)'
        }}
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          height: '100%',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img 
              src="/images/logo.png" 
              alt="NetCloudTunnel logo" 
              style={{
                height: '36px',
                width: 'auto',
                objectFit: 'contain'
              }}
            />
            <div>
              <Text 
                strong 
                style={{ 
                  fontSize: '24px', 
                  color: '#0A0B0D',
                  fontWeight: '600'
                }}
              >
                NetCloudTunnel
              </Text>
            </div>
          </div>

          {/* Navigation */}
          <Menu
            mode="horizontal"
            style={{ 
              border: 'none',
              background: 'transparent',
              fontSize: '16px',
              flex: 1,
              justifyContent: 'center'
            }}
            onClick={({ key }) => {
              const item = navigationItems.find(nav => nav.key === key);
              if (item) {
                handleNavigation(item.href);
              }
            }}
            items={navigationItems.map(item => ({
              key: item.key,
              label: item.label,
            }))}
          />

          {/* Right side buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Button 
              type="text"
              onClick={() => router.push('/register')}
              style={{
                color: '#219BF3',
                fontSize: '16px',
                fontWeight: '500',
                padding: '4px 16px'
              }}
            >
              Register
            </Button>
            <Button 
              type="primary"
              onClick={() => router.push('/trial')}
              style={{
                background: '#219BF3',
                borderColor: '#219BF3',
                borderRadius: '6px',            
                fontSize: '16px',
                fontWeight: '500',
                padding: '8px 24px',
                height: '60px'
              }}
            >
              Free Trial
            </Button>
          </div>
        </div>
      </Header>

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
          {/* Top service icons section - Left Right Layout */}
          <div style={{ 
            padding: '48px 0 32px 0',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px',
              flexWrap: 'wrap'
            }}>
              {/* VIP Service */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/vip-service.png" 
                  alt="VIP Service" 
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/free-use.png" 
                  alt="Free Trial" 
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/feedback.png" 
                  alt="Feedback & Support" 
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/multi-channel.png" 
                  alt="Multi-Channel Support" 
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
          <div style={{ 
            padding: '40px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '32px'
          }}>
            {/* Column 1 - Company Info */}
            <div>
              <h3 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>
                NetCloudTunnel
              </h3>
              <div style={{ marginBottom: '16px' }}>
                <p style={{ color: '#9CA3AF', margin: '0 0 8px 0', fontSize: '14px' }}>
                  Company Address:
                </p>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px', lineHeight: '1.5' }}>
                  14th Floor, West Block, Skyworth Semiconductor Design Building, No. 18 Gaoxin South 4th Road, Nanshan District, Shenzhen, Guangdong Province
                </p>
              </div>
              <div>
                <p style={{ color: '#9CA3AF', margin: '0 0 8px 0', fontSize: '14px' }}>
                  Contact Phone:
                </p>
                <p style={{ color: '#fff', margin: '0', fontSize: '14px', fontWeight: '500' }}>
                  400-028-1024
                </p>
              </div>
            </div>

            {/* Column 2 - Products */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                Products & Services
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Network Penetration
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Remote Access
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Smart Routing
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Enterprise Solutions
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 - Support */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                Technical Support
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    User Guide
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    FAQ
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Documentation
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Contact Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4 - Company */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                About Us
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Company Profile
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    News & Updates
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Careers
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    Partners
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5 - QR Codes */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                Follow Us
              </h4>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  background: '#fff',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>WeChat</span>
                </div>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '12px' }}>
                  WeChat Official
                </p>
              </div>
              <div>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  background: '#fff',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>APP</span>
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
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                Privacy Policy
              </a>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                Terms of Service
              </a>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                Disclaimer
              </a>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                Sitemap
              </a>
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