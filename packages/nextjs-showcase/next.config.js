/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@fhevm-sdk'],
  
  // CORS headers for FHEVM WebAssembly
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'credentialless',
          },
        ],
      },
    ];
  },
  
  // Webpack configuration for wallet dependencies
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Fallback：忽略所有可选的钱包 SDK 依赖
      config.resolve.fallback = {
        ...config.resolve.fallback,
        // React Native 依赖
        '@react-native-async-storage/async-storage': false,
        'pino-pretty': false,
        'lokijs': false,
        'encoding': false,
        
        // 各种钱包 SDK（全部忽略）
        '@base-org/account': false,
        '@coinbase/wallet-sdk': false,
        '@gemini-wallet/core': false,
        '@okxconnect/ui': false,
        '@bifrost-wallet/sdk': false,
        '@0xsequence/waas': false,
        '@zerodev/sdk': false,
        'permissionless': false,
        'porto': false,
        '@safe-global/safe-apps-sdk': false,
        '@safe-global/safe-apps-provider': false,
        '@ledgerhq/connect-kit-loader': false,
        
        // Node.js 模块
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        http: false,
        https: false,
        zlib: false,
        path: false,
      };
    }
    
    // 抑制所有钱包相关的警告
    config.ignoreWarnings = [
      { module: /@metamask/ },
      { module: /@react-native-async-storage/ },
      { module: /pino-pretty/ },
      { module: /@base-org/ },
      { module: /@coinbase/ },
      { module: /@gemini-wallet/ },
      { module: /@okxconnect/ },
      { module: /@bifrost-wallet/ },
      { module: /@0xsequence/ },
      { module: /@zerodev/ },
      { module: /porto/ },
      { module: /@safe-global/ },
      { module: /@ledgerhq/ },
      { module: /@wagmi\/connectors/ },
    ];
    
    return config;
  },
}

module.exports = nextConfig
