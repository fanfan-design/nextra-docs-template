import React, { useEffect } from 'react';
import { Row, Col, Card, Button, Typography, Space, Tag } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text, Paragraph } = Typography;

const PurchasePage: React.FC = () => {
  useEffect(() => {
    // Scroll to FAQ section if hash is present
    if (window.location.hash === '#faq') {
      setTimeout(() => {
        const faqElement = document.getElementById('faq');
        if (faqElement) {
          faqElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);
  const pricingPlans = [
    {
      id: 'basic',
      name: 'Monthly Basic',
      subtitle: 'Platinum Free User',
      price: 199,
      originalPrice: 299,
      color: '#8E9AAF',
      features: [
        'Bandwidth 30Mbps, reduced to 1Mbps after 7 days. Manual disconnect recommended after 7 months for continued use'
      ]
    },
    {
      id: 'personal',
      name: 'Lifetime Personal',
      subtitle: 'Lifetime Usage',
      price: 3999,
      originalPrice: 5999,
      color: '#F4A261',
      features: [
        'Connection Count: [50-100]',
        'Unlimited Traffic',
        'Dedicated Bandwidth/Tunnel',
        'Permanent Usage'
      ]
    },
    {
      id: 'business',
      name: 'Lifetime Business',
      subtitle: 'Suitable for Enterprise Intranet',
      price: 9999,
      originalPrice: 15999,
      color: '#219BF3',
      popular: true,
      features: [
        'Dedicated Bandwidth/Tunnel',
        'Unlimited Traffic',
        'Build up to 3 Service Ports',
        'Support All Protocols',
        'Permanent Usage'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise Custom',
      subtitle: 'Professional Deployment by Requirements',
      price: 'Contact for Quote',
      color: '#2B2D31',
      features: [
        'Secondary Development',
        'Brand OEM',
        'Enterprise Feature Customization Services',
        'Dedicated Exclusive Solution Customization',
        'Enterprise-Grade Data Security Services'
      ]
    }
  ];

  const comparisonData = [
    {
      feature: 'Usage Duration',
      basic: '1 Month',
      personal: 'Lifetime',
      business: 'Lifetime'
    },
    {
      feature: 'Tunnel Setup',
      basic: '1 Tunnel',
      personal: '5 Tunnels',
      business: 'Unlimited'
    },
    {
      feature: 'Bandwidth Limit',
      basic: '1Mbps/Tunnel',
      personal: '5Mbps/Tunnel',
      business: 'Unlimited'
    },
    {
      feature: 'Concurrent Connections',
      basic: '50-100 Connections',
      personal: '300 Connections',
      business: 'Unlimited'
    },
    {
      feature: 'Device Count',
      basic: '1 Device/Day',
      personal: 'Unlimited Devices',
      business: 'Unlimited Devices'
    }
  ];

  const faqData = [
    {
      question: 'When do you need network penetration services?',
      answer: 'When you don\'t have a public IP and want to access services over the internet, you need network penetration services for internal network mapping.'
    },
    {
      question: 'Can invoices be issued?',
      answer: 'Invoices are issued for all payments. If needed, please contact customer service. (Please specify the receipt address and mailing account information.)'
    },
    {
      question: 'What\'s the difference between free and paid versions?',
      answer: 'The free version has one port with bandwidth and access speed limitations. Within the validity period, there are no functional differences. Advanced features require the paid version.'
    },
    {
      question: 'Is NetCloudTunnel service stable?',
      answer: 'NetCloudTunnel uses self-built high-availability clusters to ensure business high availability with multiple nodes and enterprise-grade high-availability server cluster deployment.'
    }
  ];

  return (
    <AppLayout>
      <div style={{ 
        padding: '80px 24px', 
        background: `url('/images/download-page-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto'
        }}>
          {/* Header Section */}
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <Title level={1} style={{ 
              fontSize: '48px', 
              fontWeight: '700',
              color: '#2B2D31',
              marginBottom: '16px'
            }}>
              NetCloudTunnel
            </Title>
            <Paragraph style={{ 
              fontSize: '20px', 
              color: '#666',
              marginBottom: '0'
            }}>
              Your Dedicated Remote Management Expert Always at Your Service
            </Paragraph>
          </div>

          {/* Pricing Cards */}
          <Row gutter={[24, 24]} style={{ marginBottom: '80px' }}>
            {pricingPlans.map((plan) => (
              <Col xs={24} sm={12} lg={6} key={plan.id}>
                <Card
                  style={{
                    height: '500px',
                    borderRadius: '16px',
                    border: plan.popular ? '2px solid #219BF3' : '1px solid #E5E7EB',
                    position: 'relative',
                    background: '#fff'
                  }}
                  bodyStyle={{ padding: '32px 24px', height: '100%', display: 'flex', flexDirection: 'column' }}
                >
                  {plan.popular && (
                    <div style={{
                      position: 'absolute',
                      top: '-1px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: '#219BF3',
                      color: '#fff',
                      padding: '8px 24px',
                      borderRadius: '0 0 8px 8px',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      Recommended
                    </div>
                  )}
                  
                  <div style={{
                    background: plan.color,
                    borderRadius: '12px',
                    padding: '24px',
                    textAlign: 'center',
                    marginBottom: '24px'
                  }}>
                    <Title level={3} style={{ 
                      color: '#fff', 
                      margin: '0 0 8px 0',
                      fontSize: '20px'
                    }}>
                      {plan.name}
                    </Title>
                    <Text style={{ 
                      color: plan.color === '#2B2D31' ? '#9CA3AF' : 'rgba(255,255,255,0.8)', 
                      fontSize: '14px' 
                    }}>
                      {plan.subtitle}
                    </Text>
                  </div>

                  <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    {typeof plan.price === 'number' ? (
                      <>
                        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '8px' }}>
                          <span style={{ 
                            fontSize: '36px', 
                            fontWeight: '700', 
                            color: plan.color 
                          }}>
                            ¥{plan.price}
                          </span>
                          {plan.originalPrice && (
                            <span style={{ 
                              fontSize: '16px', 
                              color: '#9CA3AF', 
                              textDecoration: 'line-through' 
                            }}>
                              ¥{plan.originalPrice}
                            </span>
                          )}
                        </div>
                        <Text style={{ color: '#666', fontSize: '14px' }}>
                          {plan.id === 'basic' ? '/month' : 'One-time Payment'}
                        </Text>
                      </>
                    ) : (
                      <div style={{ 
                        fontSize: '24px', 
                        fontWeight: '600', 
                        color: plan.color 
                      }}>
                        {plan.price}
                      </div>
                    )}
                  </div>

                  <div style={{ flex: 1, marginBottom: '24px' }}>
                    {plan.features.map((feature, index) => (
                      <div key={index} style={{ 
                        display: 'flex', 
                        alignItems: 'flex-start', 
                        marginBottom: '12px',
                        fontSize: '14px',
                        color: '#666'
                      }}>
                        {plan.id === 'enterprise' ? (
                          <CheckOutlined style={{ 
                            color: '#219BF3', 
                            marginRight: '8px', 
                            marginTop: '2px',
                            fontSize: '16px'
                          }} />
                        ) : null}
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    type={plan.popular ? 'primary' : 'default'}
                    size="large"
                    block
                    style={{
                      height: '48px',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontWeight: '500',
                      background: plan.popular ? '#219BF3' : '#fff',
                      borderColor: plan.popular ? '#219BF3' : '#E5E7EB'
                    }}
                  >
                    {plan.id === 'enterprise' ? 'Contact Support' : 'Buy Now'}
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Comparison Table */}
          <div style={{ 
            background: '#fff', 
            borderRadius: '16px', 
            padding: '40px',
            marginBottom: '80px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <Title level={2} style={{ 
              textAlign: 'center', 
              marginBottom: '40px',
              color: '#2B2D31'
            }}>
              Features / Versions
            </Title>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'left', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#374151'
                    }}>
                      Feature Comparison
                    </th>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#374151'
                    }}>
                      Basic
                    </th>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#374151'
                    }}>
                      Personal
                    </th>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#219BF3'
                    }}>
                      Business
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index}>
                      <td style={{ 
                        padding: '16px', 
                        borderBottom: '1px solid #E5E7EB',
                        fontSize: '14px',
                        color: '#374151',
                        fontWeight: '500'
                      }}>
                        {row.feature}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        textAlign: 'center', 
                        borderBottom: '1px solid #E5E7EB',
                        fontSize: '14px',
                        color: '#6B7280'
                      }}>
                        {row.basic}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        textAlign: 'center', 
                        borderBottom: '1px solid #E5E7EB',
                        fontSize: '14px',
                        color: '#6B7280'
                      }}>
                        {row.personal}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        textAlign: 'center', 
                        borderBottom: '1px solid #E5E7EB',
                        fontSize: '14px',
                        color: '#6B7280'
                      }}>
                        {row.business}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ Section */}
          <div id="faq" style={{ 
            background: '#fff', 
            borderRadius: '16px', 
            padding: '40px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <Title level={2} style={{ 
              textAlign: 'center', 
              marginBottom: '40px',
              color: '#2B2D31'
            }}>
              FAQ
            </Title>
            
            <Row gutter={[32, 32]}>
              {faqData.map((faq, index) => (
                <Col xs={24} lg={12} key={index}>
                  <div>
                    <Title level={4} style={{ 
                      color: '#374151', 
                      marginBottom: '12px',
                      fontSize: '16px'
                    }}>
                      Q: {faq.question}
                    </Title>
                    <Paragraph style={{ 
                      color: '#6B7280', 
                      fontSize: '14px',
                      lineHeight: '1.6',
                      margin: '0'
                    }}>
                      A: {faq.answer}
                    </Paragraph>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default PurchasePage;