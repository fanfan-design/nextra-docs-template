import React, { useState } from 'react';
import { Form, Input, Button, Typography, Space, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import Head from 'next/head';

const { Title, Text, Link } = Typography;

const RegisterPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (values: any) => {
    setLoading(true);
    try {
      // Simulate registration API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      message.success('Registration successful!');
      // Redirect to login page after successful registration
      router.push('/login');
    } catch (error) {
      message.error('Registration failed, please try again');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    router.push('/login');
  };

  return (
    <>
      <Head>
        <title>User Registration - NetCloudTunnel</title>
        <meta name="description" content="NetCloudTunnel user registration page" />
      </Head>
      
      <div 
        style={{
          minHeight: '100vh',
          background: `url('/images/login-background.png')`,
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'flex-end',
          position: 'relative'
        }}
        className="login-page-container bg-responsive"
      >
        {/* Background overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
          zIndex: 1
        }} />
        
        {/* Right panel - responsive width */}
        <div 
          style={{
            width: '100%',
            maxWidth: '640px',
            height: '100vh',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2,
            position: 'relative'
          }}
          className="login-panel-responsive"
        >
          {/* Main content area */}
          <div 
            style={{
              width: '100%',
              maxWidth: '360px',
              padding: '32px 24px',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
            className="login-content-responsive"
          >
            {/* Logo and title */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px'
              }}>
                <img
                  src="/images/logo.png"
                  alt="NetCloudTunnel Logo"
                  className="logo-responsive"
                  style={{
                    height: '36px',
                    width: 'auto',
                    marginRight: '12px',
                    objectFit: 'contain'
                  }}
                />
                <Title level={2} style={{ 
                  margin: 0, 
                  color: '#333',
                  fontSize: '20px'
                }}>
                  NetCloudTunnel
                </Title>
              </div>
            </div>

            {/* Form tabs */}
            <div style={{ marginBottom: '32px', textAlign: 'center' }}>
              <Space size="middle">
                <Text 
                  style={{ 
                    color: '#219BF3', 
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    borderBottom: '2px solid #219BF3',
                    paddingBottom: '4px'
                  }}
                >
                  User Registration
                </Text>
                <Text 
                  style={{ 
                    color: '#999', 
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                  onClick={handleBackToLogin}
                >
                  Back to Login
                </Text>
              </Space>
            </div>

            {/* Registration form */}
            <Form
              form={form}
              onFinish={handleRegister}
              layout="vertical"
              size="large"
            >
              <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: 'Please enter username' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please enter your username"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: 'Please enter email address' },
                  { type: 'email', message: 'Please enter a valid email format' }
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please enter your email address"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: 'Please enter phone number' }]}
              >
                <Input
                  prefix={<PhoneOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please enter your phone number"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: 'Please enter password' },
                  { min: 6, message: 'Password must be at least 6 characters' }
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please set your login password"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Please confirm password' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('The two passwords do not match'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please confirm your login password"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: '32px' }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  style={{
                    height: '40px',
                    fontSize: '14px',
                    fontWeight: '500',
                    background: '#219BF3',
                    borderColor: '#219BF3',
                    borderRadius: '6px'
                  }}
                >
                  Register
                </Button>
              </Form.Item>

              {/* Agreement notice */}
              <div style={{ textAlign: 'center', marginTop: '24px' }}>
                <Text style={{ 
                  color: '#999', 
                  fontSize: '10px',
                  lineHeight: '1.5'
                }}>
                  By registering, you agree to the
                  <Link style={{ color: '#219BF3' }}> NetCloudTunnel User Agreement</Link>
                </Text>
              </div>
            </Form>
          </div>

          {/* Footer legal notice - Fixed at panel bottom, 14px font, no line break */}
          <div style={{
            width: '100%',
            textAlign: 'center',
            paddingBottom: '24px',
            marginTop: 'auto'
          }}>
            <div style={{ 
              fontSize: '12px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              padding: '0 20px'
            }}>
              <Link style={{ color: '#fff', marginRight: '16px' }}>Legal Notice</Link>
              <Link style={{ color: '#fff', marginRight: '16px' }}>Privacy Protection Statement</Link>
              <Link style={{ color: '#fff', marginRight: '16px' }}>Possible Hidden Charges</Link>
              <Link style={{ color: '#fff', marginRight: '16px' }}>User Agreement</Link>
              <Link style={{ color: '#fff' }}>Account Appeals</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;