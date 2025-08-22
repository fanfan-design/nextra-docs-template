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
      // 模拟登录API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      message.success('登录成功！');
      // 登录成功后跳转到首页
      router.push('/');
    } catch (error) {
      message.error('登录失败，请检查用户名和密码');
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
        <title>用户登录 - 网云穿</title>
        <meta name="description" content="网云穿用户登录页面" />
      </Head>
      
      <div style={{
        minHeight: '100vh',
        background: `url('/images/login-background.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'flex-end',
        position: 'relative'
      }}>
        {/* 背景遮罩层 */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
          zIndex: 1
        }} />
        
        {/* 右侧面板 - 640x1080，紧贴右边无边距 */}
        <div style={{
          width: '640px',
          height: '100vh',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2,
          position: 'relative'
        }}>
          {/* 主要内容区域 */}
          <div style={{
            width: '100%',
            maxWidth: '360px',
            padding: '40px 32px',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            {/* Logo和标题 */}
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #219BF3 0%, #1890ff 100%)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginRight: '12px'
                }}>
                  W
                </div>
                <Title level={2} style={{ 
                  margin: 0, 
                  color: '#333',
                  fontSize: '20px'
                }}>
                  网云穿
                </Title>
              </div>
            </div>

            {/* 登录表单选项卡 */}
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <Space size="middle">
                <Text 
                  style={{ 
                    color: '#219BF3', 
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    borderBottom: '2px solid #219BF3',
                    paddingBottom: '4px'
                  }}
                >
                  一键注册/登录
                </Text>
                <Text 
                  style={{ 
                    color: '#999', 
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  密码登录
                </Text>
              </Space>
            </div>

            {/* 登录表单 */}
            <Form
              form={form}
              onFinish={handleLogin}
              layout="vertical"
              size="large"
            >
              <Form.Item
                label="用户名/手机号"
                name="username"
                rules={[{ required: true, message: '请输入用户名或手机号' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请输入用户名或手机号"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="密码"
                name="password"
                rules={[{ required: true, message: '请输入密码' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请输入登录密码"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              {/* 记住登录和忘记密码 */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <Checkbox>记住登录</Checkbox>
                <Link style={{ color: '#219BF3', fontSize: '12px' }}>
                  忘记密码？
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
                  登录
                </Button>
              </Form.Item>

              {/* 注册链接 */}
              <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                <Text style={{ color: '#999', fontSize: '12px' }}>
                  还没有账号？
                  <Link 
                    style={{ color: '#219BF3', marginLeft: '8px' }}
                    onClick={handleGoToRegister}
                  >
                    立即注册
                  </Link>
                </Text>
              </div>

              {/* 协议提示 */}
              <div style={{ textAlign: 'center', marginTop: '12px' }}>
                <Text style={{ 
                  color: '#999', 
                  fontSize: '10px',
                  lineHeight: '1.5'
                }}>
                  登录即代表同意
                  <Link style={{ color: '#219BF3' }}>《网云穿用户协议》</Link>
                </Text>
              </div>
            </Form>
          </div>
          
          {/* 底部法律声明 - 固定在面板底部，14px字体，不换行 */}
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
              <Link style={{ color: '#999', marginRight: '16px' }}>法律声明</Link>
              <Link style={{ color: '#999', marginRight: '16px' }}>隐私权保护声明</Link>
              <Link style={{ color: '#999', marginRight: '16px' }}>可能发生的隐性收费</Link>
              <Link style={{ color: '#999', marginRight: '16px' }}>用户协议</Link>
              <Link style={{ color: '#999' }}>账号申诉</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;