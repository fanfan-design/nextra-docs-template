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
      // 模拟注册API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      message.success('注册成功！');
      // 注册成功后跳转到登录页
      router.push('/login');
    } catch (error) {
      message.error('注册失败，请重试');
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
        <title>用户注册 - 网云穿</title>
        <meta name="description" content="网云穿用户注册页面" />
      </Head>
      
      <div style={{
        minHeight: '100vh',
        background: `url('/images/register-bg.png')`,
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
            padding: '32px 24px',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            {/* Logo和标题 */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px'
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

            {/* 表单选项卡 */}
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
                  用户注册
                </Text>
                <Text 
                  style={{ 
                    color: '#999', 
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                  onClick={handleBackToLogin}
                >
                  返回登录
                </Text>
              </Space>
            </div>

            {/* 注册表单 */}
            <Form
              form={form}
              onFinish={handleRegister}
              layout="vertical"
              size="large"
            >
              <Form.Item
                label="用户名"
                name="username"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请输入用户名"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="邮箱"
                name="email"
                rules={[
                  { required: true, message: '请输入邮箱' },
                  { type: 'email', message: '请输入正确的邮箱格式' }
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请输入邮箱地址"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="手机号"
                name="phone"
                rules={[{ required: true, message: '请输入手机号' }]}
              >
                <Input
                  prefix={<PhoneOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请输入手机号码"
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
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 6, message: '密码至少6位' }
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请设置登录密码"
                  style={{
                    height: '40px',
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}
                />
              </Form.Item>

              <Form.Item
                label="确认密码"
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: '请确认密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次输入的密码不一致'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="请确认登录密码"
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
                  注册
                </Button>
              </Form.Item>

              {/* 协议提示 */}
              <div style={{ textAlign: 'center', marginTop: '24px' }}>
                <Text style={{ 
                  color: '#999', 
                  fontSize: '10px',
                  lineHeight: '1.5'
                }}>
                  注册即代表同意
                  <Link style={{ color: '#219BF3' }}>《网云穿用户协议》</Link>
                </Text>
              </div>
            </Form>
          </div>

          {/* 底部法律声明 - 固定在面板底部，14px字体，不换行 */}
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

export default RegisterPage;