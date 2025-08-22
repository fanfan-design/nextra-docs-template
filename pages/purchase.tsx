import React from 'react';
import { Row, Col, Card, Button, Typography, Space, Tag } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text, Paragraph } = Typography;

const PurchasePage: React.FC = () => {
  const pricingPlans = [
    {
      id: 'basic',
      name: '包月基础版',
      subtitle: '白金免费用户',
      price: 199,
      originalPrice: 299,
      color: '#8E9AAF',
      features: [
        '带宽带宽30Mbps，7天后降为1Mbps到7月建议手动断开可继续使用'
      ]
    },
    {
      id: 'personal',
      name: '终身个人版',
      subtitle: '终身使用',
      price: 3999,
      originalPrice: 5999,
      color: '#F4A261',
      features: [
        '开启连接数：【50-100】',
        '不限流量',
        '独享带宽/隧道',
        '永久使用'
      ]
    },
    {
      id: 'business',
      name: '终身商业版',
      subtitle: '适用企业为内网提供',
      price: 9999,
      originalPrice: 15999,
      color: '#219BF3',
      popular: true,
      features: [
        '独享带宽/隧道',
        '不限流量',
        '可搭建3个服务端口',
        '支持所有协议',
        '永久使用'
      ]
    },
    {
      id: 'enterprise',
      name: '企业定制',
      subtitle: '按需求来专业化部署',
      price: '联系报价',
      color: '#2B2D31',
      features: [
        '二次开发',
        '品牌OEM',
        '企业功能定制服务',
        '专属独享方案定制',
        '企业级数据安全服务'
      ]
    }
  ];

  const comparisonData = [
    {
      feature: '使用时长',
      basic: '1个月',
      personal: '终身',
      business: '终身'
    },
    {
      feature: '可搭建隧道',
      basic: '1条',
      personal: '5条',
      business: '无限制'
    },
    {
      feature: '带宽限制',
      basic: '1Mbps/隧道',
      personal: '5Mbps/隧道',
      business: '不限制'
    },
    {
      feature: '并发连接',
      basic: '50-100条',
      personal: '300条',
      business: '无限制'
    },
    {
      feature: '设备数量',
      basic: '1台-天',
      personal: '不限设',
      business: '不限设'
    }
  ];

  const faqData = [
    {
      question: '在什么情况下需要用到网穿透服务？',
      answer: '在没有公网IP的情况下，想在互联网访问到服务时，这时候需要用到网穿透服务以通过内网映射。'
    },
    {
      question: '是否可以开发票？',
      answer: '任何付费都颁发发票，如需开具，请联系客服开具。（注明收据地址和邮寄户名信息。）'
    },
    {
      question: '免费版和付费版有什么区别？',
      answer: '免费版有一个端口，且带宽有限制和访问速度限制，在有效期内功能并无差异。如需使用高级功能，需要购买付费版。'
    },
    {
      question: '网云穿服务稳定吗？',
      answer: '网云穿是用自建的高可用集群，保障业务的高可用度，多重点，是企业级的高可用服务器集群部署。'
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
              网云穿
            </Title>
            <Paragraph style={{ 
              fontSize: '20px', 
              color: '#666',
              marginBottom: '0'
            }}>
              您的专属远程管理人工专家时刻为您保驾护航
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
                      推荐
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
                          {plan.id === 'basic' ? '/月' : '一次性付费'}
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
                    {plan.id === 'enterprise' ? '联系客服' : '立即购买'}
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
              功能/版本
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
                      功能对比
                    </th>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#374151'
                    }}>
                      基础版
                    </th>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#374151'
                    }}>
                      个人版
                    </th>
                    <th style={{ 
                      padding: '16px', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #E5E7EB',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#219BF3'
                    }}>
                      商业版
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
          <div style={{ 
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