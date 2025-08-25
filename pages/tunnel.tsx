import React from 'react';
import { Row, Col, Card, Button, Typography, Steps, Form, Input, Select } from 'antd';
import { SettingOutlined, SecurityScanOutlined, GlobalOutlined } from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text, Paragraph } = Typography;
const { Step } = Steps;

const TunnelPage: React.FC = () => {
  const [form] = Form.useForm();

  const tunnelFeatures = [
    {
      icon: <SecurityScanOutlined style={{ fontSize: '32px', color: '#219BF3' }} />,
      title: 'Security Encryption',
      description: 'Military-grade encryption technology ensures secure data transmission'
    },
    {
      icon: <GlobalOutlined style={{ fontSize: '32px', color: '#219BF3' }} />,
      title: 'Global Nodes',
      description: 'Global server nodes for more stable nearby access'
    },
    {
      icon: <SettingOutlined style={{ fontSize: '32px', color: '#219BF3' }} />,
      title: 'Flexible Configuration',
      description: 'Support multiple tunnel configurations to meet different business needs'
    }
  ];

  const setupSteps = [
    {
      title: 'Register Account',
      description: 'Complete account registration and identity verification'
    },
    {
      title: 'Choose Plan',
      description: 'Choose the right service plan based on your needs'
    },
    {
      title: 'Configure Tunnel',
      description: 'Set tunnel parameters and access rules'
    },
    {
      title: 'Start Using',
      description: 'Configuration complete, start enjoying the service'
    }
  ];

  return (
    <AppLayout>
      {/* Hero Section */}
      <div 
        style={{ 
          background: 'linear-gradient(135deg, #f5f9ff 0%, #e8f4fd 100%)',
          padding: '60px 16px 32px'
        }}
        className="section-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <Title 
            level={1} 
            style={{ fontSize: '32px', color: '#333', marginBottom: '16px' }}
            className="title-mobile-large"
          >
            Activate Dedicated Tunnel
          </Title>
          <Paragraph 
            style={{ fontSize: '16px', color: '#666', marginBottom: '24px' }}
            className="text-mobile-body"
          >
            Quickly activate your dedicated network tunnel and enjoy secure, stable, high-speed remote connection services
          </Paragraph>
        </div>
      </div>

      {/* Features */}
      <div 
        style={{ padding: '48px 16px', background: '#fff' }}
        className="section-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="service-cards-grid">
            {tunnelFeatures.map((feature, index) => (
              <Card
                key={index}
                style={{ textAlign: 'center', border: 'none' }}
                styles={{ body: { padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
                className="card-mobile-padding"
              >
                  <div style={{ marginBottom: '16px' }}>
                    {feature.icon}
                  </div>
                  <Title 
                    level={4} 
                    style={{ marginBottom: '12px', fontSize: '16px' }}
                    className="title-mobile-small"
                  >
                    {feature.title}
                  </Title>
                  <Text 
                    style={{ color: '#666', fontSize: '14px' }}
                    className="text-mobile-body"
                  >
                    {feature.description}
                  </Text>
                </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Setup Process */}
      <div style={{ padding: '60px 24px', background: '#fafbfc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: '48px' }}>
            Activation Process
          </Title>
          <Steps current={-1} style={{ marginBottom: '48px' }}>
            {setupSteps.map((step, index) => (
              <Step
                key={index}
                title={step.title}
                description={step.description}
              />
            ))}
          </Steps>
        </div>
      </div>

      {/* Application Form */}
      <div style={{ padding: '60px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Card
            title={
              <Title level={3} style={{ margin: 0, textAlign: 'center' }}>
                Apply for Tunnel Activation
              </Title>
            }
            styles={{ body: { padding: '32px' } }}
          >
            <Form
              form={form}
              layout="vertical"
              size="large"
            >
              <Row gutter={[16, 0]}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Company Name"
                    name="companyName"
                    rules={[{ required: true, message: 'Please enter company name' }]}
                  >
                    <Input placeholder="Please enter company name" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Contact Name"
                    name="contactName"
                    rules={[{ required: true, message: 'Please enter contact name' }]}
                  >
                    <Input placeholder="Please enter contact name" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 0]}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Phone Number"
                    name="phone"
                    rules={[{ required: true, message: 'Please enter phone number' }]}
                  >
                    <Input placeholder="Please enter phone number" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Email Address"
                    name="email"
                    rules={[
                      { required: true, message: 'Please enter email address' },
                      { type: 'email', message: 'Please enter valid email format' }
                    ]}
                  >
                    <Input placeholder="Please enter email address" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Service Plan"
                name="package"
                rules={[{ required: true, message: 'Please select service plan' }]}
              >
                <Select placeholder="Please select service plan">
                  <Select.Option value="basic">Basic Plan - ¥299/month</Select.Option>
                  <Select.Option value="professional">Professional Plan - ¥599/month</Select.Option>
                  <Select.Option value="enterprise">Enterprise Plan - ¥1299/month</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="Business Requirements Description"
                name="requirements"
              >
                <Input.TextArea 
                  rows={4} 
                  placeholder="Please briefly describe your business requirements and usage scenarios"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  style={{
                    height: '48px',
                    fontSize: '16px',
                    background: '#219BF3',
                    borderColor: '#219BF3',
                    marginTop: '16px'
                  }}
                >
                  Submit Application
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default TunnelPage;