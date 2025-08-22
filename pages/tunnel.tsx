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
      title: '安全加密',
      description: '采用军用级加密技术，确保数据传输安全'
    },
    {
      icon: <GlobalOutlined style={{ fontSize: '32px', color: '#219BF3' }} />,
      title: '全球节点',
      description: '遍布全球的服务器节点，就近接入更稳定'
    },
    {
      icon: <SettingOutlined style={{ fontSize: '32px', color: '#219BF3' }} />,
      title: '灵活配置',
      description: '支持多种隧道配置，满足不同业务需求'
    }
  ];

  const setupSteps = [
    {
      title: '注册账号',
      description: '完成账号注册和实名认证'
    },
    {
      title: '选择套餐',
      description: '根据需求选择合适的服务套餐'
    },
    {
      title: '配置隧道',
      description: '设置隧道参数和访问规则'
    },
    {
      title: '开始使用',
      description: '配置完成，开始享受服务'
    }
  ];

  return (
    <AppLayout>
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #f5f9ff 0%, #e8f4fd 100%)',
        padding: '80px 24px 40px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <Title level={1} style={{ fontSize: '36px', color: '#333', marginBottom: '16px' }}>
            开通专属隧道
          </Title>
          <Paragraph style={{ fontSize: '18px', color: '#666', marginBottom: '32px' }}>
            快速开通您的专属网络隧道，享受安全、稳定、高速的远程连接服务
          </Paragraph>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: '60px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Row gutter={[32, 32]}>
            {tunnelFeatures.map((feature, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  style={{ textAlign: 'center', height: '200px', border: 'none' }}
                  styles={{ body: { padding: '32px 24px' } }}
                >
                  <div style={{ marginBottom: '16px' }}>
                    {feature.icon}
                  </div>
                  <Title level={4} style={{ marginBottom: '12px' }}>
                    {feature.title}
                  </Title>
                  <Text style={{ color: '#666' }}>
                    {feature.description}
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Setup Process */}
      <div style={{ padding: '60px 24px', background: '#fafbfc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: '48px' }}>
            开通流程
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
                申请开通隧道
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
                    label="企业名称"
                    name="companyName"
                    rules={[{ required: true, message: '请输入企业名称' }]}
                  >
                    <Input placeholder="请输入企业名称" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="联系人姓名"
                    name="contactName"
                    rules={[{ required: true, message: '请输入联系人姓名' }]}
                  >
                    <Input placeholder="请输入联系人姓名" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 0]}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="联系电话"
                    name="phone"
                    rules={[{ required: true, message: '请输入联系电话' }]}
                  >
                    <Input placeholder="请输入联系电话" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="邮箱地址"
                    name="email"
                    rules={[
                      { required: true, message: '请输入邮箱地址' },
                      { type: 'email', message: '请输入正确的邮箱格式' }
                    ]}
                  >
                    <Input placeholder="请输入邮箱地址" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="服务套餐"
                name="package"
                rules={[{ required: true, message: '请选择服务套餐' }]}
              >
                <Select placeholder="请选择服务套餐">
                  <Select.Option value="basic">基础版 - ¥299/月</Select.Option>
                  <Select.Option value="professional">专业版 - ¥599/月</Select.Option>
                  <Select.Option value="enterprise">企业版 - ¥1299/月</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="业务需求描述"
                name="requirements"
              >
                <Input.TextArea 
                  rows={4} 
                  placeholder="请简述您的业务需求和使用场景"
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
                  提交申请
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