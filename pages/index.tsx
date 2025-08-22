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
      title: '企业私人定制',
      description: '登录网云穿客户端在客户端添加映射，将内网端口映射至外网，'
    },
    {
      icon: <SettingOutlined style={{ fontSize: '24px', color: '#219BF3' }} />,
      title: '开通免费隧道',
      description: '登录网云穿客户端在客户端添加映射，将内网端口映射至外网，'
    },
    {
      icon: <DownloadOutlined style={{ fontSize: '24px', color: '#219BF3' }} />,
      title: '下载客户端',
      description: '登录网云穿客户端在客户端添加映射，将内网端口映射至外网，'
    }
  ];

  // Product features data
  const productFeatures = [
    { icon: <CloudServerOutlined />, title: '云端服务器', desc: '高性能云端服务器，保障业务稳定运行' },
    { icon: <SecurityScanOutlined />, title: '全链路加密', desc: '端到端加密传输，确保数据安全可靠' },
    { icon: <GlobalOutlined />, title: '异地组网', desc: '轻松实现跨地域网络互连，提升协作效率' },
    { icon: <DatabaseOutlined />, title: '数据同步', desc: '实时数据同步服务，确保信息一致性' },
    { icon: <MobileOutlined />, title: '移动办公', desc: '支持移动设备接入，随时随地高效办公' },
    { icon: <DesktopOutlined />, title: '远程桌面', desc: '安全稳定的远程桌面连接，如同本地操作' },
    { icon: <WifiOutlined />, title: '网络优化', desc: '智能网络路由优化，提供最佳连接体验' },
    { icon: <ThunderboltOutlined />, title: '极速稳定', desc: '毫秒级响应速度，99.9%服务可用性保障' }
  ];

  // Usage steps
  const usageSteps = [
    {
      step: '01',
      title: '免费注册',
      description: '快速注册账号，立即体验我们的专业服务，注册过程简单快捷，无需繁琐验证'
    },
    {
      step: '02',
      title: '内网隧道搭建',
      description: '一键搭建专属内网隧道，采用先进的网络技术，确保连接的安全性和稳定性'
    },
    {
      step: '03',
      title: '开始使用服务',
      description: '配置完成后即可开始使用，支持多种应用场景，满足不同业务需求'
    }
  ];

  // Company info sections
  const companyInfo = [
    {
      title: '业务覆盖区域GLOBAL',
      content: '业务覆盖全国各大城市及海外多个国家和地区，为企业提供全球化网络服务支持，确保业务无缝连接'
    },
    {
      title: '完善的技术人员支撑',
      content: '拥有资深的技术研发团队和专业的客服支持团队，提供7×24小时技术支持服务'
    },
    {
      title: '隧道可高度定制',
      content: '根据企业实际需求，提供个性化的隧道配置方案，满足不同行业、不同规模企业的具体需求'
    },
    {
      title: '数据传输、终端安全保障',
      content: '采用银行级安全标准，多重加密保护，确保企业数据传输和终端访问的绝对安全'
    }
  ];

  return (
    <AppLayout>
      {/* Hero Section with Banner Image */}
      <section style={{
        position: 'relative',
        minHeight: '500px',
        background: `url('/images/hero-banner.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}>
        {/* Content Container */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '80px 24px',
          width: '100%',
          zIndex: 2,
          position: 'relative'
        }}>
          <Row gutter={[48, 32]} align="middle">
            <Col xs={24} lg={14}>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Title 
                    level={1} 
                    style={{ 
                      fontSize: '48px', 
                      fontWeight: '700',
                      color: '#333',
                      marginBottom: '16px',
                      lineHeight: '1.2',
                      textShadow: '0 2px 4px rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    网云穿
                  </Title>
                  <Title 
                    level={2}
                    style={{ 
                      fontSize: '24px',
                      color: '#555',
                      marginBottom: '32px',
                      fontWeight: '500',
                      textShadow: '0 1px 2px rgba(255, 255, 255, 0.8)'
                    }}
                  >
                 
                  </Title>
                  <Paragraph 
                    style={{ 
                      fontSize: '18px',
                      color: '#666',
                      lineHeight: '1.8',
                      marginBottom: '32pxpx',
                      textShadow: '0 1px 2px rgba(255, 255, 255, 0.6)',
                      maxWidth: '800px'
                    }}
                  >
                    为企业提供安全、稳定、高效的远程网络接入解决方案，支持多平台、多场景应用，
                    让企业办公更加灵活便捷，业务运营更加高效。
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
      <section style={{ 
        padding: '0 24px 80px', 
        background: 'transparent',
        position: 'relative',
        zIndex: 10,
        marginTop: '-72px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Row gutter={[24, 32]} justify="center">
            {serviceFeatures.map((feature, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  style={{
                    textAlign: 'left',
                    height: '140px',
                    borderRadius: '12px',
                    border: '1px solid #FFF',
                    background: 'linear-gradient(180deg, rgba(242, 249, 255, 0.70) 0%, #FAFDFF 100%)',
                    boxShadow: '0 8px 12px 0 rgba(15, 44, 72, 0.08)',
                    backdropFilter: 'blur(24px)'
                  }}
                  styles={{ body: { padding: '32px 20px' } }}
                >
                  <Title level={4} style={{ 
                    marginBottom: '16px', 
                    color: '#000',
                    fontSize: '18px',
                    fontWeight: '600'
                  }}>
                    {feature.title}
                  </Title>
                  <Text style={{ 
                    color: '#9EA2A6', 
                    fontSize: '16px', 
                    lineHeight: '1.5',
                    display: 'block'
                  }}>
                    {feature.description}
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Product Features */}
      <section style={{ padding: '80px 24px', background: '#fafbfc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <Title level={2} style={{ color: '#333', fontSize: '32px', marginBottom: '16px' }}>
              可用于各种企业使用场景，适用99%以上主流软件
            </Title>
            
          </div>
          
          <Row gutter={[24, 24]}>
            {productFeatures.map((feature, index) => (
              <Col xs={12} md={6} key={index}>
                <Card
                  hoverable
                  style={{
                    textAlign: 'center',
                    height: '160px',
                    border: 'none',
                    borderRadius: '8px'
                  }}
                  styles={{ body: { padding: '24px 16px' } }}
                >
                  <div style={{
                    fontSize: '32px',
                    color: '#219BF3',
                    marginBottom: '12px'
                  }}>
                    {feature.icon}
                  </div>
                  <Title level={5} style={{ marginBottom: '8px', fontSize: '16px' }}>
                    {feature.title}
                  </Title>
                  <Text style={{ color: '#666', fontSize: '12px' }}>
                    {feature.desc}
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Usage Instructions */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '64px' }}>
            <Title level={2} style={{ color: '#333', fontSize: '32px', marginBottom: '16px' }}>
              产品使用方法
            </Title>
            <Text style={{ fontSize: '18px', color: '#666' }}>
              只需简单三步，即可享受我们提供的优质服务，操作简单，快速上手
            </Text>
          </div>
          
          <Row gutter={[48, 32]} align="middle">
            {usageSteps.map((step, index) => (
              <Col xs={24} md={8} key={index}>
                <div style={{ textAlign: 'left' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'left',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                    color: '#218AF3',
                    fontSize: '24px',
                    fontWeight: 'bold'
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
      <section style={{ 
        padding: '80px 24px', 
        background: `url('/images/product-advantages-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        minHeight: '500px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '64px' }}>
            <Title level={2} style={{ color: '#333', fontSize: '32px', marginBottom: '16px' }}>
              产品优势
            </Title>
            <Text style={{ fontSize: '18px', color: '#666' }}>
              网云穿-致力于道技术本质高生产力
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
                        270<span style={{ fontSize: '24px' }}>万</span>
                      </div>
                      <div style={{ color: '#666', fontSize: '16px' }}>
                        累计用户服务
                      </div>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ color: '#219BF3', fontSize: '28px', fontWeight: '600', lineHeight: '1', marginBottom: '8px' }}>
                        270<span style={{ fontSize: '24px' }}>万</span>
                      </div>
                      <div style={{ color: '#666', fontSize: '16px' }}>
                        企业用户人数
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
                  minHeight: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'top'
                }}>
                  <Title level={3} style={{ color: '#333', fontSize: '24px', marginBottom: '16px' }}>
                    金融级稳定性
                  </Title>
                  <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
                    网云穿相对同类产品具有显着的优势：稳定性高、价格低、性能强、兼容性超强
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
                    四大优势点
                  </Title>
                  
                  <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '32px', display: 'block' }}>
                    网云穿相对同类产品具有显著的优势：稳定性高、价格低、性能强横、兼容性超强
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
                          超稳定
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
                          低价格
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
                          性能强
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
                          兼容好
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
              关于网云穿
            </Title>
            <Paragraph style={{ fontSize: '14px', color: '#9EA2A6', maxWidth: '1200pxpx', margin: '0' }}>
             网云穿的“内网穿透”，无需公网IP、无需路由端口映射就可以通过固定的域名实现ERP远程访问，而且搭建和操作过程非常简单，无需专业的运维人员进行管理，节省了非常的成本，全面提高了办公效率，是高效解决ERP远程访问难题的致胜法宝。网云穿动态域名是专门提供内网穿透服务的软件，其中端口映射、内网穿透的功能算是超实用也是需求超广泛的了。像我们个人做网站建设、视频监控，或者是企业使用FTP、OA、ERP等选择网云穿做解决方案都是很不错的。如果你有同样的需要，也可以对网云穿做更多相关的了解。
            </Paragraph>
          </div>
          
          <Row gutter={[32, 32]}>
            {companyInfo.map((info, index) => (
              <Col xs={24} sm={12} md={6} key={index}>
                <Card
                  style={{
                    height: '280px',
                    borderRadius: '12px',
                    border: '1px solid #FFF',
                    background: 'linear-gradient(180deg, #F7FBFF 0%, #FFF 100%)',
                    boxShadow: '0 4px 12px 0 rgba(37, 39, 44, 0.06)',
                    backdropFilter: 'blur(24px)',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  styles={{ body: { padding: '20px', display: 'flex', flexDirection: 'column', textAlign: 'left', height: '100%' } }}
                >
                  <div style={{ marginBottom: '16px' }}>
                    <Title level={4} style={{ color: '#0A0B0D', marginBottom: '0', fontSize: '18px', fontWeight: '600' }}>
                      {info.title}
                    </Title>
                  </div>
                  <div style={{ flex: 1, marginBottom: '24px' }}>
                    <Text style={{ color: '#6A6E73', fontSize: '14px', lineHeight: '1.6' }}>
                      {info.content}
                    </Text>
                  </div>
                  <div style={{ marginTop: 'auto' }}>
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
                      查看详情
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '80px 32px', 
        background: `url('/images/background.png')`,
        Size:'1920px 200px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1920px', margin: 'auto', width: '1920px' }}>
          <Title level={2} style={{ color: '#0A0B0D', fontSize: '28px', marginBottom: '16px' }}>
           注册即送免费体验通道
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
            立即体验
          </Button>
        </div>
      </section>
    </AppLayout>
  );
};

export default HomePage;