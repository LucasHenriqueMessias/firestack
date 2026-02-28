const fs = require('fs');
const path = require('path');

// Função para criar versão de deploy
function createDeployVersion() {
  console.log('🚀 Preparando versão para deploy...');
  
  // Backup da configuração original
  const originalConfig = path.join(__dirname, 'next.config.mjs');
  const backupConfig = path.join(__dirname, 'next.config.backup.mjs');
  
  if (fs.existsSync(originalConfig)) {
    fs.copyFileSync(originalConfig, backupConfig);
  }
  
  // Configuração para deploy
  const deployConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'utfs.io',
      'img.clerk.com',
      'subdomain',
    ],
    unoptimized: true,
  },
  reactStrictMode: false,
  output: 'export',
  distDir: 'out',
  trailingSlash: true,
  basePath: '',
  async exportPathMap() {
    return {
      '/': { page: '/' },
      '/404': { page: '/404' },
    };
  },
};

export default nextConfig;`;

  // Escreve configuração de deploy
  fs.writeFileSync(originalConfig, deployConfig);
  
  // Remove páginas de autenticação temporariamente
  const signInDir = path.join(__dirname, 'src/app/(auth)');
  const signInBackup = path.join(__dirname, 'src/app/(auth).backup');
  
  if (fs.existsSync(signInDir)) {
    fs.renameSync(signInDir, signInBackup);
  }
  
  console.log('✅ Versão de deploy preparada!');
}

// Função para restaurar versão original
function restoreOriginalVersion() {
  console.log('🔄 Restaurando versão original...');
  
  const originalConfig = path.join(__dirname, 'next.config.mjs');
  const backupConfig = path.join(__dirname, 'next.config.backup.mjs');
  
  if (fs.existsSync(backupConfig)) {
    fs.copyFileSync(backupConfig, originalConfig);
    fs.unlinkSync(backupConfig);
  }
  
  // Restaura páginas de autenticação
  const signInDir = path.join(__dirname, 'src/app/(auth)');
  const signInBackup = path.join(__dirname, 'src/app/(auth).backup');
  
  if (fs.existsSync(signInBackup)) {
    fs.renameSync(signInBackup, signInDir);
  }
  
  console.log('✅ Versão original restaurada!');
}

// Verifica comando
const command = process.argv[2];

if (command === 'prepare') {
  createDeployVersion();
} else if (command === 'restore') {
  restoreOriginalVersion();
} else {
  console.log('Uso: node deploy-helper.js [prepare|restore]');
}
