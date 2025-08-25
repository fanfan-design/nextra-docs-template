import React from 'react';
import { Row, Col, Card, Button, Typography, Space, Statistic } from 'antd';
import { 
  RocketOutlined, 
  SettingOutlined, 
  DownloadOutlined,
  CloudServerOutlined,
  SecurityScanOutlined,
  GlobalOutlined,
  DatabaseOutlined,
  MobileOutlined,
  DesktopOutlined,
  WifiOutlined,
  BugOutlined,
  ThunderboltOutlined,
  SafetyCertificateOutlined,
  DollarOutlined,
  RadarChartOutlined,
  HeartOutlined
} from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text, Paragraph } = Typography;

const HomePage: React.FC = () => {
  // Service features data
  const serviceFeatures = [
    {
      icon: <RocketOutlined style={{ fontSize: '24px', color: '#219BF3' }} />,
      title: 'Enterprise Customization',
      description: 'Login to NetCloudTunnel client to add mappings, mapping internal network ports to external networks'
    },
    {
      icon: <SettingOutlined style={{ fontSize: '24px', color: '#219BF3' }} />,
      title: 'Free Tunnel Setup',
      description: 'Login to NetCloudTunnel client to add mappings, mapping internal network ports to external networks'
    },
    {
      icon: <DownloadOutlined style={{ fontSize: '24px', color: '#219BF3' }} />,
      title: 'Download Client',
      description: 'Login to NetCloudTunnel client to add mappings, mapping internal network ports to external networks'
    }
  ];

  // Product features data
  const productFeatures = [
    { icon: <CloudServerOutlined />, title: 'Cloud Servers', desc: 'High-performance cloud servers ensuring stable business operations' },
    { icon: <SecurityScanOutlined />, title: 'End-to-End Encryption', desc: 'End-to-end encrypted transmission ensuring data security and reliability' },
    { icon: <GlobalOutlined />, title: 'Multi-Site Networking', desc: 'Easily achieve cross-regional network interconnection, improving collaboration efficiency' },
    { icon: <DatabaseOutlined />, title: 'Data Synchronization', desc: 'Real-time data synchronization services ensuring information consistency' },
    { icon: <MobileOutlined />, title: 'Mobile Office', desc: 'Support mobile device access for efficient work anytime, anywhere' },
    { icon: <DesktopOutlined />, title: 'Remote Desktop', desc: 'Secure and stable remote desktop connections, just like local operations' },
    { icon: <WifiOutlined />, title: 'Network Optimization', desc: 'Intelligent network routing optimization providing the best connection experience' },
    { icon: <ThunderboltOutlined />, title: 'Ultra-Fast & Stable', desc: 'Millisecond response time with 99.9% service availability guarantee' }
  ];

  // Usage steps
  const usageSteps = [
    {
      step: '01',
      title: 'Free Registration',
      description: 'Quick account registration to immediately experience our professional services. The registration process is simple and fast with no complicated verification required'
    },
    {
      step: '02',
      title: 'Internal Network Tunnel Setup',
      description: 'One-click setup of dedicated internal network tunnels using advanced network technology to ensure connection security and stability'
    },
    {
      step: '03',
      title: 'Start Using Services',
      description: 'Start using immediately after configuration is complete. Supports multiple application scenarios to meet different business needs'
    }
  ];

  // Company info sections
  const companyInfo = [
    {
      title: 'Global Business Coverage',
      content: 'Business coverage across major cities nationwide and multiple countries and regions overseas, providing global network service support for enterprises, ensuring seamless business connectivity'
    },
    {
      title: 'Comprehensive Technical Support',
      content: 'Experienced technical R&D team and professional customer support team, providing 7×24 hour technical support services'
    },
    {
      title: 'Highly Customizable Tunnels',
      content: 'Provide personalized tunnel configuration solutions based on actual enterprise needs, meeting specific requirements of different industries and enterprise scales'
    },
    {
      title: 'Data Transmission & Terminal Security',
      content: 'Adopting bank-level security standards with multiple encryption protection, ensuring absolute security of enterprise data transmission and terminal access'
    }
  ];

  return (
    <AppLayout>
      {/* Hero Section with Banner Image */}
      <section 
        style={{
          position: 'relative',
          minHeight: '400px',
          background: `url('/images/hero-banner.png')`,
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden'
        }}
        className="hero-section-responsive hero-bg-responsive"
      >
        {/* Content Container */}
        <div 
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '60px 16px',
            width: '100%',
            zIndex: 2,
            position: 'relative'
          }}
          className="container-responsive"
        >
          <Row gutter={[24, 24]} align="middle">
            <Col xs={24} lg={14}>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Title 
                    level={1} 
                    style={{ 
                      fontSize: '36px', 
                      fontWeight: '700',
                      color: '#333',
                      marginBottom: '16px',
                      lineHeight: '1.2',
                      textShadow: '0 2px 4px rgba(255, 255, 255, 0.8)'
                    }}
                    className="title-mobile-large"
                  >
                    NetCloudTunnel
                  </Title>
                  <Title 
                    level={2}
                    style={{ 
                      fontSize: '20px',
                      color: '#555',
                      marginBottom: '24px',
                      fontWeight: '500',
                      textShadow: '0 1px 2px rgba(255, 255, 255, 0.8)'
                    }}
                    className="title-mobile-medium"
                  >
                 
                  </Title>
                  <Paragraph 
                    style={{ 
                      fontSize: '16px',
                      color: '#666',
                      lineHeight: '1.6',
                      marginBottom: '24px',
                      textShadow: '0 1px 2px rgba(255, 255, 255, 0.6)',
                      maxWidth: '100%'
                    }}
                    className="text-mobile-body"
                  >
                    Providing enterprises with secure, stable, and efficient remote network access solutions, supporting multi-platform and multi-scenario applications,
                    making enterprise office work more flexible and convenient, and business operations more efficient.
                  </Paragraph>
                </div>
                
                <Space size="middle">
                 
               
                </Space>
              </Space>
            </Col>
            
            {/* Right side space for the background image content */}
            <Col xs={24} lg={10}>
              {/* This space allows the background image (3D illustration) to show through */}
            </Col>
          </Row>
        </div>
      </section>

      {/* Service Features */}
      <section 
        style={{ 
          padding: '0 16px 60px', 
          background: 'transparent',
          position: 'relative',
          zIndex: 10,
          marginTop: '-60px'
        }}
        className="section-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="service-cards-grid">
            {serviceFeatures.map((feature, index) => (
              <Card
                key={index}
                style={{
                  textAlign: 'left',
                  borderRadius: '12px',
                  border: '1px solid #FFF',
                  background: 'linear-gradient(180deg, rgba(242, 249, 255, 0.70) 0%, #FAFDFF 100%)',
                  boxShadow: '0 8px 12px 0 rgba(15, 44, 72, 0.08)',
                  backdropFilter: 'blur(24px)'
                }}
                styles={{ body: { padding: '24px 16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } }}
                className="card-mobile-padding"
              >
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Title level={4} style={{ 
                    marginBottom: '12px', 
                    color: '#000',
                    fontSize: '16px',
                    fontWeight: '600',
                    flex: '0 0 auto'
                  }}
                  className="title-mobile-small"
                  >
                    {feature.title}
                  </Title>
                  <Text style={{ 
                    color: '#9EA2A6', 
                    fontSize: '14px', 
                    lineHeight: '1.4',
                    display: 'block',
                    flex: '1 1 auto'
                  }}
                  className="text-mobile-body"
                  >
                    {feature.description}
                  </Text>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section 
        style={{ padding: '60px 16px', background: '#fafbfc' }}
        className="section-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <Title 
              level={2} 
              style={{ color: '#333', fontSize: '28px', marginBottom: '16px' }}
              className="title-mobile-medium"
            >
              Suitable for Various Enterprise Use Cases, Compatible with 99%+ Mainstream Software
            </Title>
            
          </div>
          
          <div className="product-cards-grid">
            {productFeatures.map((feature, index) => (
              <Card
                key={index}
                hoverable
                style={{
                  textAlign: 'center',
                  border: 'none',
                  borderRadius: '8px'
                }}
                styles={{ body: { padding: '20px 12px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
                className="card-mobile-padding"
              >
                <div style={{
                  fontSize: '28px',
                  color: '#219BF3',
                  marginBottom: '10px'
                }}>
                  {feature.icon}
                </div>
                <Title 
                  level={5} 
                  style={{ marginBottom: '6px', fontSize: '14px' }}
                  className="title-mobile-small"
                >
                  {feature.title}
                </Title>
                <Text 
                  style={{ color: '#666', fontSize: '11px' }}
                  className="text-mobile-body"
                >
                  {feature.desc}
                </Text>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Instructions */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '64px' }}>
            <Title level={2} style={{ color: '#333', fontSize: '32px', marginBottom: '16px' }}>
              How to Use Our Product
            </Title>
            <Text style={{ fontSize: '18px', color: '#666' }}>
              Just three simple steps to enjoy our high-quality services. Simple operation, quick to get started
            </Text>
          </div>
          
          <Row gutter={[48, 32]} align="top">
            {usageSteps.map((step, index) => (
              <Col xs={24} md={8} key={index}>
                <div style={{ 
                  textAlign: 'left'
                }}>
                  <div style={{
                    margin: '0 0 24px 0',
                    color: '#219BF3',
                    fontSize: '32px',
                    fontWeight: 'bold',
                    textAlign: 'left'
                  }}>
                    {step.step}
                  </div>
                  <Title level={4} style={{ marginBottom: '16px', color: '#333' }}>
                    {step.title}
                  </Title>
                  <Text style={{ color: '#666', fontSize: '16px', lineHeight: '1.6' }}>
                    {step.description}
                  </Text>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Product Advantages */}
      <section 
        style={{ 
          padding: '80px 24px', 
          background: `url('/images/product-advantages-bg.png')`,
          position: 'relative',
          minHeight: '500px'
        }}
        className="bg-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '64px' }}>
            <Title level={2} style={{ color: '#333', fontSize: '32px', marginBottom: '16px' }}>
              Product advantages
            </Title>
            <Text style={{ fontSize: '18px', color: '#666' }}>
              NetCloud Pass - Committed to the essence of technology and high productivity
            </Text>
          </div>
          
          <Row gutter={[80, 48]} align="middle">
            {/* Left Side - Statistics */}
            <Col xs={24} lg={12}>
              <div style={{ paddingRight: '40px' }}>
                {/* Top Statistics Row */}
                <Row gutter={[32, 24]} style={{ marginBottom: '40px' }}>
                  <Col xs={12}>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ color: '#219BF3', fontSize: '28px', fontWeight: '600', lineHeight: '1', marginBottom: '8px' }}>
                        270<span style={{ fontSize: '16px' }}> W </span>
                      </div>
                      <div style={{ color: '#666', fontSize: '16px' }}>
                        Accumulated user services
                      </div>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ color: '#219BF3', fontSize: '28px', fontWeight: '600', lineHeight: '1', marginBottom: '8px' }}>
                        270<span style={{ fontSize: '16px' }}> W </span>
                      </div>
                      <div style={{ color: '#666', fontSize: '16px' }}>
                        Number of enterprise users
                      </div>
                    </div>
                  </Col>
                </Row>
                
                {/* Financial Stability Card */}
                <div style={{
                  borderRadius: '12px',
                  border: '1px solid #FFF',
                  background: 'linear-gradient(180deg, rgba(242, 249, 255, 0.30) 0%, rgba(242, 249, 255, 0.60) 100%)',
                  backdropFilter: 'blur(24px)',
                  padding: '40px',
                  minHeight: '310px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'top'
                }}>
                  <Title level={3} style={{ color: '#333', fontSize: '24px', marginBottom: '16px' }}>
                    Financial grade stability
                  </Title>
                  <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
                    NetCloud Wear has significant advantages over similar products: high stability, low price, strong performance, and super compatibility
                  </Text>
                </div>
              </div>
            </Col>
            
            {/* Right Side - Four Advantages */}
            <Col xs={24} lg={12}>
              <div style={{
                borderRadius: '12px',
                border: '1px solid #FFF',
                background: 'linear-gradient(180deg, rgba(242, 249, 255, 0.30) 0%, rgba(242, 249, 255, 0.60) 100%)',
                backdropFilter: 'blur(24px)',
                padding: '40px',
                minHeight: '280px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'left'
              }}>
                <div>
                  <Title level={3} style={{ color: '#333', fontSize: '24px', marginBottom: '16px' }}>
                    Four major advantages
                  </Title>
                  
                  <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '32px', display: 'block' }}>
                    NetCloud Wear has significant advantages over similar products: high stability, low price, strong performance, and super compatibility
                  </Text>
                  
                  <Row gutter={[16, 24]}>
                    <Col xs={6}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '48px',
                          height: '48px',
                          background: '#f6f8fa',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 12px',
                          color: '#333',
                          fontSize: '20px'
                        }}>
                          <SafetyCertificateOutlined />
                        </div>
                        <Text style={{ color: '#333', fontSize: '14px', fontWeight: '500' }}>
                          ultra-stable
                        </Text>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '48px',
                          height: '48px',
                          background: '#f6f8fa',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 12px',
                          color: '#333',
                          fontSize: '20px'
                        }}>
                          <DollarOutlined />
                        </div>
                        <Text style={{ color: '#333', fontSize: '14px', fontWeight: '500' }}>
                          low price
                        </Text>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '48px',
                          height: '48px',
                          background: '#f6f8fa',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 12px',
                          color: '#333',
                          fontSize: '20px'
                        }}>
                          <RadarChartOutlined />
                        </div>
                        <Text style={{ color: '#333', fontSize: '14px', fontWeight: '500' }}>
                          high performance
                        </Text>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{
                          width: '48px',
                          height: '48px',
                          background: '#f6f8fa',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 12px',
                          color: '#333',
                          fontSize: '20px'
                        }}>
                          <HeartOutlined />
                        </div>
                        <Text style={{ color: '#333', fontSize: '14px', fontWeight: '500' }}>
                          Good compatibility
                        </Text>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* About Us */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '64px' }}>
            <Title level={2} style={{ color: '#333', fontSize: '32px', marginBottom: '16px' }}>
              About Us
            </Title>
            <Paragraph style={{ fontSize: '14px', color: '#9EA2A6', maxWidth: '1200pxpx', margin: '0' }}>
             The "internal network penetration" of NetCloud enables ERP remote access through a fixed domain name without the need for a public IP address or routing port mapping. The setup and operation process is very simple, without the need for professional operation and maintenance personnel to manage, saving a lot of costs and comprehensively improving office efficiency. It is a winning weapon for efficiently solving the problem of ERP remote access. NetCloud dynamic domain name is a software specifically designed to provide intranet penetration services, with port mapping and intranet penetration functions being extremely practical and widely needed. Choosing cloud based solutions for personal website construction, video surveillance, or enterprise use of FTP, OA, ERP, etc. is a great option. If you have the same need, you can also learn more about NetCloud Wear.
            </Paragraph>
          </div>
          
          <div className="about-cards-grid">
            {companyInfo.map((info, index) => (
              <Card
                key={index}
                style={{
                  borderRadius: '12px',
                  border: '1px solid #FFF',
                  background: 'linear-gradient(180deg, #F7FBFF 0%, #FFF 100%)',
                  boxShadow: '0 4px 12px 0 rgba(37, 39, 44, 0.06)',
                  backdropFilter: 'blur(24px)'
                }}
                styles={{ body: { padding: '20px', display: 'flex', flexDirection: 'column', textAlign: 'left', justifyContent: 'space-between', flex: 1 } }}
                className="about-us-card"
              >
                <div style={{ flex: '1 1 auto' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <Title level={4} style={{ color: '#0A0B0D', marginBottom: '0', fontSize: '18px', fontWeight: '600' }}>
                      {info.title}
                    </Title>
                  </div>
                  <div style={{ marginBottom: '24px' }}>
                    <Text style={{ color: '#6A6E73', fontSize: '14px', lineHeight: '1.6' }}>
                      {info.content}
                    </Text>
                  </div>
                </div>
                <div style={{ flex: '0 0 auto', alignSelf: 'flex-start' }}>
                  <Button 
                    type="default"
                    style={{
                      borderColor: '#219BF3',
                      color: '#219BF3',
                      background: 'transparent',
                      borderRadius: '4px',
                      fontSize: '14px',
                      padding: '6px 16px',
                      height: 'auto'
                    }}
                  >
                    View details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        style={{ 
          padding: '80px 32px', 
          background: `url('/images/background.png')`,
          backgroundSize:'1920px 200px',
          textAlign: 'center'
        }}
        className="bg-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Title level={2} style={{ color: '#0A0B0D', fontSize: '28px', marginBottom: '16px' }}>
           Register and receive a free trial channel ！
          </Title>
          
          <Button 
            size="large" 
            style={{ 
              background: 'linear-gradient(270deg, #218AF3 38.04%, #42B0FF 100%)',
              borderColor: 'linear-gradient(270deg, #218AF3 38.04%, #42B0FF 100%)',
              color: '#fff',
              height: '48px',
              padding: '0 32px',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            Try it now
          </Button>
        </div>
      </section>
    </AppLayout>
  );
};

export default HomePage;