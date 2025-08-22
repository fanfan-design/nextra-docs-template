import { ConfigProvider } from 'antd';
import { AppProps } from 'next/app';
import Head from 'next/head';
import zhCN from 'antd/locale/zh_CN';
import '../styles/globals.css';

// Custom theme configuration
const theme = {
  token: {
    // Primary color
    colorPrimary: '#219BF3',
    
    // Font family
    fontFamily: "'Alibaba PuHuiTi', sans-serif",
    
    // Font sizes
    fontSize: 16,
    fontSizeSM: 14,
    fontSizeLG: 18,
    fontSizeXL: 20,
    
    // Border radius
    borderRadius: 6,
    borderRadiusLG: 8,
    borderRadiusSM: 4,
    
    // Spacing
    marginXS: 4,
    marginSM: 8,
    margin: 16,
    marginMD: 20,
    marginLG: 24,
    marginXL: 32,
    
    paddingXS: 4,
    paddingSM: 8,
    padding: 16,
    paddingMD: 20,
    paddingLG: 24,
    paddingXL: 32,
    
    // Line height
    lineHeight: 1.6,
    lineHeightLG: 1.8,
    lineHeightSM: 1.4,
    
    // Colors
    colorText: '#0A0B0D',
    colorTextSecondary: '#6A6E73',
    colorTextTertiary: '#9EA2A6',
    
    // Success, warning, error colors
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    
    // Background colors
    colorBgContainer: '#ffffff',
    colorBgLayout: '#f5f5f5',
    colorBgElevated: '#ffffff',
  },
  components: {
    Button: {
      borderRadius: 6,
      controlHeight: 40,
      paddingContentHorizontal: 24,
    },
    Card: {
      borderRadiusLG: 8,
      paddingLG: 24,
    },
    Typography: {
      titleMarginBottom: 16,
      titleMarginTop: 0,
    },
  },
};

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>网云穿 - 你的专属远程接入专家</title>
        <meta name="description" content="网云穿提供专业的远程接入解决方案，支持各种企业级应用场景，连接99%以上主流软件。" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="keywords" content="网云穿,远程接入,VPN,内网穿透,远程桌面,企业级应用" />
        <meta name="author" content="网云穿团队" />
        
        {/* Open Graph */}
        <meta property="og:title" content="网云穿 - 你的专属远程接入专家" />
        <meta property="og:description" content="网云穿提供专业的远程接入解决方案，支持各种企业级应用场景，连接99%以上主流软件。" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="zh_CN" />
        
        {/* Preconnect for Alibaba PuHuiTi Font */}
        <link rel="preconnect" href="https://puhuiti.oss-cn-hangzhou.aliyuncs.com" />
      </Head>
      
      <ConfigProvider 
        theme={theme} 
        locale={zhCN}
      >
        <Component {...pageProps} />
      </ConfigProvider>
    </>
  );
}

export default MyApp;