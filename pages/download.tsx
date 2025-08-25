import React from 'react';
import { Row, Col, Card, Button, Typography, Space } from 'antd';
import { DownloadOutlined, WindowsOutlined, AppleOutlined, AndroidOutlined } from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text, Paragraph } = Typography;

const DownloadPage: React.FC = () => {
  const handleDownload = () => {
    alert('The software has not yet been launched, so please look forward to it');
  };

  const downloadOptions = [
    {
      platform: 'Windows',
      icon: <WindowsOutlined style={{ fontSize: '48px', color: '#219BF3' }} />,
      version: 'V2.3.1',
      size: '15.2MB',
      description: 'Supports Windows 7/8/10/11 systems',
      downloadUrl: '#'
    },
    {
      platform: 'macOS',
      icon: <AppleOutlined style={{ fontSize: '48px', color: '#219BF3' }} />,
      version: 'V2.3.1',
      size: '18.5MB',
      description: 'Supports macOS 10.12 and above',
      downloadUrl: '#'
    },
    {
      platform: 'Android',
      icon: <AndroidOutlined style={{ fontSize: '48px', color: '#219BF3' }} />,
      version: 'V1.8.2',
      size: '8.7MB',
      description: 'Supports Android 6.0 and above',
      downloadUrl: '#'
    }
  ];

  return (
    <AppLayout>
      <div 
        style={{ 
          padding: '60px 16px', 
          background: `url('/images/download-page-bg.png')`,
          minHeight: '100vh'
        }}
        className="section-responsive bg-responsive"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <Title 
              level={1} 
              style={{ fontSize: '32px', color: '#333', marginBottom: '16px' }}
              className="title-mobile-large"
            >
              Client Download
            </Title>
            <Paragraph 
              style={{ fontSize: '16px', color: '#666', maxWidth: '100%', margin: '0 auto' }}
              className="text-mobile-body"
            >
              Choose the client version suitable for your device and enjoy efficient and stable remote connection services
            </Paragraph>
          </div>

          <div className="download-cards-grid">
            {downloadOptions.map((option, index) => (
              <Card
                key={index}
                hoverable
                style={{
                  textAlign: 'center',
                  border: '1px solid #f0f0f0',
                  borderRadius: '12px'
                }}
                styles={{
                  body: { padding: '32px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                }}
                className="card-mobile-padding"
              >
                  <div style={{ marginBottom: '24px' }}>
                    {option.icon}
                  </div>
                  <Title 
                    level={3} 
                    style={{ marginBottom: '8px', color: '#333', fontSize: '18px' }}
                    className="title-mobile-medium"
                  >
                    {option.platform}
                  </Title>
                  <Text 
                    type="secondary" 
                    style={{ display: 'block', marginBottom: '8px', fontSize: '13px' }}
                    className="text-mobile-body"
                  >
                    Version: {option.version} | Size: {option.size}
                  </Text>
                  <Text 
                    style={{ color: '#666', fontSize: '13px', display: 'block', marginBottom: '20px' }}
                    className="text-mobile-body"
                  >
                    {option.description}
                  </Text>
                  <Button 
                    type="primary" 
                    icon={<DownloadOutlined />}
                    size="large"
                    onClick={handleDownload}
                    style={{
                      background: '#219BF3',
                      borderColor: '#219BF3',
                      width: '100%'
                    }}
                  >
                    Download Now
                  </Button>
                </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default DownloadPage;