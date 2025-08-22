import React from 'react';
import { Layout, Menu, Button, Typography } from 'antd';
import { 
  HomeOutlined, 
  DownloadOutlined, 
  ShoppingOutlined,
  LoginOutlined 
} from '@ant-design/icons';
import { useRouter } from 'next/router';

const { Header, Content, Footer } = Layout;
const { Text } = Typography;

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const router = useRouter();

  // Navigation items
  const navigationItems = [
    {
      key: 'home',
      label: '首页',
      href: '/',
    },
    {
      key: 'download',
      label: '软件下载',
      href: '/download',
    },
    {
      key: 'purchase',
      label: '服务购买',
      href: '/purchase',
    },
  ];



  const handleNavigation = (href: string) => {
    router.push(href);
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      {/* Header */}
      <Header 
        style={{ 
          background: '#fff', 
          padding: '0 24px',
          borderBottom: '1px solid #f0f0f0',
          height: '72px',
          lineHeight: '72px',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)'
        }}
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          height: '100%',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img 
              src="/images/logo.png" 
              alt="网云穿logo" 
              style={{
                height: '36px',
                width: 'auto',
                objectFit: 'contain'
              }}
            />
            <div>
              <Text 
                strong 
                style={{ 
                  fontSize: '24px', 
                  color: '#0A0B0D',
                  fontWeight: '600'
                }}
              >
                网云穿
              </Text>
            </div>
          </div>

          {/* Navigation */}
          <Menu
            mode="horizontal"
            style={{ 
              border: 'none',
              background: 'transparent',
              fontSize: '16px',
              flex: 1,
              justifyContent: 'center'
            }}
            onClick={({ key }) => {
              const item = navigationItems.find(nav => nav.key === key);
              if (item) {
                handleNavigation(item.href);
              }
            }}
            items={navigationItems.map(item => ({
              key: item.key,
              icon: item.icon,
              label: item.label,
            }))}
          />

          {/* Right side buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Button 
              type="text"
              onClick={() => router.push('/register')}
              style={{
                color: '#219BF3',
                fontSize: '16px',
                fontWeight: '500',
                padding: '4px 16px'
              }}
            >
              注册
            </Button>
            <Button 
              type="primary"
              onClick={() => router.push('/trial')}
              style={{
                background: '#219BF3',
                borderColor: '#219BF3',
                borderRadius: '6px',            
                fontSize: '16px',
                fontWeight: '500',
                padding: '8px 24px',
                height: '60px'
              }}
            >
              免费试用
            </Button>
          </div>
        </div>
      </Header>

      {/* Content */}
      <Content style={{ background: '#F9FAFB' }}>
        {children}
      </Content>

      {/* Footer */}
      <Footer style={{ 
        background: '#15181F', 
        color: '#fff',
        padding: '0',
        marginTop: '-60px'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          padding: '0 24px'
        }}>
          {/* Top service icons section - Left Right Layout */}
          <div style={{ 
            padding: '48px 0 32px 0',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px',
              flexWrap: 'wrap'
            }}>
              {/* VIP专属服务 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/vip-service.png" 
                  alt="VIP专属服务" 
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    VIP专属服务
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    个性化定制服务
                  </p>
                </div>
              </div>

              {/* 0元免费使用 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/free-use.png" 
                  alt="0元免费使用" 
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    0元免费使用
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    无费用体验服务
                  </p>
                </div>
              </div>

              {/* 反馈与投诉 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/feedback.png" 
                  alt="反馈与投诉" 
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    反馈与投诉
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    用户意见收集
                  </p>
                </div>
              </div>

              {/* 多渠道服务支持 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '200px' }}>
                <img 
                  src="/images/multi-channel.png" 
                  alt="多渠道服务支持" 
                  style={{ width: '32px', height: '32px' }}
                />
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600' }}>
                    多渠道服务支持
                  </h4>
                  <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
                    全方位技术支持
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main footer content */}
          <div style={{ 
            padding: '40px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '32px'
          }}>
            {/* Column 1 - Company Info */}
            <div>
              <h3 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>
                网云穿
              </h3>
              <div style={{ marginBottom: '16px' }}>
                <p style={{ color: '#9CA3AF', margin: '0 0 8px 0', fontSize: '14px' }}>
                  公司地址：
                </p>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px', lineHeight: '1.5' }}>
                  广东省深圳市南山区高新南四道18号创维半导体设计大厦西座14层
                </p>
              </div>
              <div>
                <p style={{ color: '#9CA3AF', margin: '0 0 8px 0', fontSize: '14px' }}>
                  联系电话：
                </p>
                <p style={{ color: '#fff', margin: '0', fontSize: '14px', fontWeight: '500' }}>
                  400-028-1024
                </p>
              </div>
            </div>

            {/* Column 2 - Products */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                产品服务
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    内网穿透
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    远程访问
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    智能路由
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    企业解决方案
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 - Support */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                技术支持
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    使用教程
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    常见问题
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    技术文档
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    联系客服
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4 - Company */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                关于我们
              </h4>
              <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    公司介绍
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    新闻动态
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    招贤纳士
                  </a>
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                    合作伙伴
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5 - QR Codes */}
            <div>
              <h4 style={{ color: '#fff', margin: '0 0 24px 0', fontSize: '16px', fontWeight: '600' }}>
                扫码关注
              </h4>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  background: '#fff',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>微信</span>
                </div>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '12px' }}>
                  微信公众号
                </p>
              </div>
              <div>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  background: '#fff',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>APP</span>
                </div>
                <p style={{ color: '#9CA3AF', margin: '0', fontSize: '12px' }}>
                  手机客户端
                </p>
              </div>
            </div>
          </div>

          {/* Bottom links */}
          <div style={{ 
            padding: '24px 0',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                隐私政策
              </a>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                服务条款
              </a>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                免责声明
              </a>
              <a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}>
                网站地图
              </a>
            </div>
            <p style={{ color: '#9CA3AF', margin: '0', fontSize: '14px' }}>
              © 2024 网云穿. 保留所有权利 | 粤ICP备xxxxxxxx号
            </p>
          </div>
        </div>
      </Footer>
    </Layout>
  );
};

export default AppLayout;