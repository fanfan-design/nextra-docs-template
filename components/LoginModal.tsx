import React from 'react';
import { Modal, Form, Input, Button, Typography, Divider, Space, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

const { Text, Link } = Typography;

interface LoginModalProps {
  visible: boolean;
  type: 'login' | 'register';
  onCancel: () => void;
  onTypeChange: (type: 'login' | 'register') => void;
}

const LoginModal: React.FC<LoginModalProps> = ({
  visible,
  type,
  onCancel,
  onTypeChange,
}) => {
  const [form] = Form.useForm();

  const handleSubmit = async (values: any) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (type === 'login') {
        message.success('登录成功！');
      } else {
        message.success('注册成功！');
      }
      
      form.resetFields();
      onCancel();
    } catch (error) {
      message.error('操作失败，请重试');
    }
  };

  const renderLoginForm = () => (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      size="large"
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: '请输入用户名' }]}
      >
        <Input
          prefix={<UserOutlined style={{ color: '#219BF3' }} />}
          placeholder="用户名/邮箱/手机号"
        />
      </Form.Item>
      
      <Form.Item
        name="password"
        rules={[{ required: true, message: '请输入密码' }]}
      >
        <Input.Password
          prefix={<LockOutlined style={{ color: '#219BF3' }} />}
          placeholder="密码"
        />
      </Form.Item>

      <Form.Item>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link style={{ color: '#219BF3' }}>忘记密码？</Link>
        </div>
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          block
          style={{
            height: '44px',
            fontSize: '16px',
            background: '#219BF3',
            borderColor: '#219BF3'
          }}
        >
          登录
        </Button>
      </Form.Item>

      <Divider plain>
        <Text type="secondary" style={{ fontSize: '14px' }}>其他登录方式</Text>
      </Divider>

      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Button 
          block 
          style={{ height: '40px' }}
          icon={<PhoneOutlined />}
        >
          手机号快捷登录
        </Button>
      </Space>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Text type="secondary">
          还没有账号？
          <Link 
            onClick={() => onTypeChange('register')}
            style={{ color: '#219BF3', marginLeft: '4px' }}
          >
            立即注册
          </Link>
        </Text>
      </div>
    </Form>
  );

  const renderRegisterForm = () => (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      size="large"
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: '请输入用户名' }]}
      >
        <Input
          prefix={<UserOutlined style={{ color: '#219BF3' }} />}
          placeholder="用户名"
        />
      </Form.Item>

      <Form.Item
        name="email"
        rules={[
          { required: true, message: '请输入邮箱' },
          { type: 'email', message: '请输入正确的邮箱格式' }
        ]}
      >
        <Input
          prefix={<MailOutlined style={{ color: '#219BF3' }} />}
          placeholder="邮箱"
        />
      </Form.Item>

      <Form.Item
        name="phone"
        rules={[{ required: true, message: '请输入手机号' }]}
      >
        <Input
          prefix={<PhoneOutlined style={{ color: '#219BF3' }} />}
          placeholder="手机号"
        />
      </Form.Item>
      
      <Form.Item
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少6位' }
        ]}
      >
        <Input.Password
          prefix={<LockOutlined style={{ color: '#219BF3' }} />}
          placeholder="密码"
        />
      </Form.Item>

      <Form.Item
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
          prefix={<LockOutlined style={{ color: '#219BF3' }} />}
          placeholder="确认密码"
        />
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          block
          style={{
            height: '44px',
            fontSize: '16px',
            background: '#219BF3',
            borderColor: '#219BF3'
          }}
        >
          注册
        </Button>
      </Form.Item>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Text type="secondary">
          已有账号？
          <Link 
            onClick={() => onTypeChange('login')}
            style={{ color: '#219BF3', marginLeft: '4px' }}
          >
            立即登录
          </Link>
        </Text>
      </div>
    </Form>
  );

  return (
    <Modal
      title={
        <div style={{ textAlign: 'center', fontSize: '20px', fontWeight: '600' }}>
          {type === 'login' ? '用户登录' : '用户注册'}
        </div>
      }
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={480}
      centered
      destroyOnHidden
    >
      <div style={{ padding: '24px 0' }}>
        {type === 'login' ? renderLoginForm() : renderRegisterForm()}
      </div>
    </Modal>
  );
};

export default LoginModal;