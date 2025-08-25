import React, { useState } from 'react';
import { Form, Input, Button, Typography, Space, message, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import Head from 'next/head';

const { Title, Text, Link } = Typography;

const LoginPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (values: any) => {
    setLoading(true);
    try {
      // Simulate login API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      message.success('Login successful!');
      // Redirect to homepage after successful login
      router.push('/');
    } catch (error) {
      message.error('Login failed, please check your username and password');
    } finally {
      setLoading(false);
    }
  };

  const handleGoToRegister = () => {
    router.push('/register');
  };

  return (
    <>
      <Head>
        <title>User Login - NetCloudTunnel</title>
        <meta name="description" content="NetCloudTunnel user login page" />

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
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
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
                <Title 
                  level={2} 
                  style={{ 
                    margin: 0, 
                    color: '#333',
                    fontSize: '18px'
                  }}
                  className="title-mobile-small"
                >
                  NetCloudTunnel
                </Title>
              </div>
            </div>

            {/* Login form tabs */}
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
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
                  className="text-mobile-body"
                >
                  Quick Register/Login
                </Text>
                <Text 
                  style={{ 
                    color: '#999', 
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  Password Login
                </Text>
              </Space>
            </div>

            {/* Login form */}
            <Form
              form={form}
              onFinish={handleLogin}
              layout="vertical"
              size="large"
            >
              <Form.Item
                label="Username/Phone"
                name="username"
                rules={[{ required: true, message: 'Please enter username or phone number' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please enter username or phone number"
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
                rules={[{ required: true, message: 'Please enter password' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Please enter login password"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              {/* Remember login and forgot password */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <Checkbox>Remember me</Checkbox>
                <Link style={{ color: '#219BF3', fontSize: '12px' }}>
                  Forgot password?
                </Link>
              </div>

              <Form.Item style={{ marginBottom: '12px' }}>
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
                  Login
                </Button>
              </Form.Item>

              {/* Register link */}
              <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                <Text style={{ color: '#999', fontSize: '12px' }}>
                  Don't have an account?
                  <Link 
                    style={{ color: '#219BF3', marginLeft: '8px' }}
                    onClick={handleGoToRegister}
                  >
                    Register now
                  </Link>
                </Text>
              </div>

              {/* Agreement notice */}
              <div style={{ textAlign: 'center', marginTop: '12px' }}>
                <Text style={{ 
                  color: '#999', 
                  fontSize: '10px',
                  lineHeight: '1.5'
                }}>
                  Login means you agree to
                  <Link style={{ color: '#219BF3' }}> NetCloudTunnel User Agreement</Link>
                </Text>
              </div>
            </Form>
          </div>
          
          {/* Bottom legal statements - fixed at panel bottom, 12px font, no wrapping */}
          <div style={{
            width: '100%',
            textAlign: 'center',
            paddingBottom: '32px',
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
              <Link style={{ color: '#fff', marginRight: '16px' }}>Privacy Policy</Link>
              <Link style={{ color: '#fff', marginRight: '16px' }}>Potential Hidden Charges</Link>
              <Link style={{ color: '#fff', marginRight: '16px' }}>User Agreement</Link>
              <Link style={{ color: '#fff' }}>Account Appeal</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;