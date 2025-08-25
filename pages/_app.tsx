import { ConfigProvider } from 'antd';
import { AppProps } from 'next/app';
import Head from 'next/head';
import enUS from 'antd/locale/en_US';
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
        <title>NetCloudTunnel - Your Dedicated Remote Access Expert</title>
        <meta name="description" content="NetCloudTunnel provides professional remote access solutions, supporting various enterprise-level application scenarios and connecting to over 99% of mainstream software." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/logo.png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <link rel="shortcut icon" href="/images/logo.png" type="image/png" />
        <meta name="keywords" content="NetCloudTunnel,remote access,VPN,network penetration,remote desktop,enterprise applications" />
        <meta name="author" content="NetCloudTunnel Team" />
        
        {/* Open Graph */}
        <meta property="og:title" content="NetCloudTunnel - Your Dedicated Remote Access Expert" />
        <meta property="og:description" content="NetCloudTunnel provides professional remote access solutions, supporting various enterprise-level application scenarios and connecting to over 99% of mainstream software." />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        
        {/* Preconnect for Alibaba PuHuiTi Font */}
        <link rel="preconnect" href="https://puhuiti.oss-cn-hangzhou.aliyuncs.com" />
      </Head>
      
      <ConfigProvider 
        theme={theme} 
        locale={enUS}
      >
        <Component {...pageProps} />
      </ConfigProvider>
    </>
  );
}

export default MyApp;