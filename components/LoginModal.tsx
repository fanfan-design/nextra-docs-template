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
        message.success('Login successful!');
      } else {
        message.success('Registration successful!');
      }
      
      form.resetFields();
      onCancel();
    } catch (error) {
      message.error('Operation failed, please try again');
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
        rules={[{ required: true, message: 'Please enter username' }]}
      >
        <Input
          prefix={<UserOutlined style={{ color: '#219BF3' }} />}
          placeholder="Username/Email/Phone"
        />
      </Form.Item>
      
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Please enter password' }]}
      >
        <Input.Password
          prefix={<LockOutlined style={{ color: '#219BF3' }} />}
          placeholder="Password"
        />
      </Form.Item>

      <Form.Item>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link style={{ color: '#219BF3' }}>Forgot password?</Link>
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
          Login
        </Button>
      </Form.Item>

      <Divider plain>
        <Text type="secondary" style={{ fontSize: '14px' }}>Other login methods</Text>
      </Divider>

      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Button 
          block 
          style={{ height: '40px' }}
          icon={<PhoneOutlined />}
        >
          Quick phone login
        </Button>
      </Space>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Text type="secondary">
          Don't have an account?
          <Link 
            onClick={() => onTypeChange('register')}
            style={{ color: '#219BF3', marginLeft: '4px' }}
          >
            Register now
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
        rules={[{ required: true, message: 'Please enter username' }]}
      >
        <Input
          prefix={<UserOutlined style={{ color: '#219BF3' }} />}
          placeholder="Username"
        />
      </Form.Item>

      <Form.Item
        name="email"
        rules={[
          { required: true, message: 'Please enter email' },
          { type: 'email', message: 'Please enter valid email format' }
        ]}
      >
        <Input
          prefix={<MailOutlined style={{ color: '#219BF3' }} />}
          placeholder="Email"
        />
      </Form.Item>

      <Form.Item
        name="phone"
        rules={[{ required: true, message: 'Please enter phone number' }]}
      >
        <Input
          prefix={<PhoneOutlined style={{ color: '#219BF3' }} />}
          placeholder="Phone number"
        />
      </Form.Item>
      
      <Form.Item
        name="password"
        rules={[
          { required: true, message: 'Please enter password' },
          { min: 6, message: 'Password must be at least 6 characters' }
        ]}
      >
        <Input.Password
          prefix={<LockOutlined style={{ color: '#219BF3' }} />}
          placeholder="Password"
        />
      </Form.Item>

      <Form.Item
        name="confirmPassword"
        dependencies={['password']}
        rules={[
          { required: true, message: 'Please confirm password' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Passwords do not match'));
            },
          }),
        ]}
      >
        <Input.Password
          prefix={<LockOutlined style={{ color: '#219BF3' }} />}
          placeholder="Confirm password"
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
          Register
        </Button>
      </Form.Item>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Text type="secondary">
          Already have an account?
          <Link 
            onClick={() => onTypeChange('login')}
            style={{ color: '#219BF3', marginLeft: '4px' }}
          >
            Login now
          </Link>
        </Text>
      </div>
    </Form>
  );

  return (
    <Modal
      title={
        <div style={{ textAlign: 'center', fontSize: '20px', fontWeight: '600' }}>
          {type === 'login' ? 'User Login' : 'User Registration'}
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