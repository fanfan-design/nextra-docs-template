import React from 'react';
import { Row, Col, Card, Button, Typography, Space } from 'antd';
import { DownloadOutlined, WindowsOutlined, AppleOutlined, AndroidOutlined } from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text, Paragraph } = Typography;

const DownloadPage: React.FC = () => {
  const downloadOptions = [
    {
      platform: 'Windows',
      icon: <WindowsOutlined style={{ fontSize: '48px', color: '#219BF3' }} />,
      version: 'V2.3.1',
      size: '15.2MB',
      description: '支持Windows 7/8/10/11系统',
      downloadUrl: '#'
    },
    {
      platform: 'macOS',
      icon: <AppleOutlined style={{ fontSize: '48px', color: '#219BF3' }} />,
      version: 'V2.3.1',
      size: '18.5MB',
      description: '支持macOS 10.12及以上版本',
      downloadUrl: '#'
    },
    {
      platform: 'Android',
      icon: <AndroidOutlined style={{ fontSize: '48px', color: '#219BF3' }} />,
      version: 'V1.8.2',
      size: '8.7MB',
      description: '支持Android 6.0及以上版本',
      downloadUrl: '#'
    }
  ];

  return (
    <AppLayout>
      <div style={{ 
        padding: '80px 24px', 
        background: `url('/images/download-page-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <Title level={1} style={{ fontSize: '36px', color: '#333', marginBottom: '16px' }}>
              客户端下载
            </Title>
            <Paragraph style={{ fontSize: '18px', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
              选择适合您设备的客户端版本，享受高效稳定的远程连接服务
            </Paragraph>
          </div>

          <Row gutter={[32, 32]} justify="center">
            {downloadOptions.map((option, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  hoverable
                  style={{
                    textAlign: 'center',
                    height: '320px',
                    border: '1px solid #f0f0f0',
                    borderRadius: '12px'
                  }}
                  styles={{
                    body: { padding: '40px 24px' }
                  }}
                >
                  <div style={{ marginBottom: '24px' }}>
                    {option.icon}
                  </div>
                  <Title level={3} style={{ marginBottom: '8px', color: '#333' }}>
                    {option.platform}
                  </Title>
                  <Text type="secondary" style={{ display: 'block', marginBottom: '8px' }}>
                    版本：{option.version} | 大小：{option.size}
                  </Text>
                  <Text style={{ color: '#666', fontSize: '14px', display: 'block', marginBottom: '24px' }}>
                    {option.description}
                  </Text>
                  <Button 
                    type="primary" 
                    icon={<DownloadOutlined />}
                    size="large"
                    style={{
                      background: '#219BF3',
                      borderColor: '#219BF3',
                      width: '100%'
                    }}
                  >
                    立即下载
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </AppLayout>
  );
};

export default DownloadPage;