const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Email Onebox Setup Script');
console.log('=============================\n');

function runCommand(command, description) {
  console.log(`📋 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log('✅ Success!\n');
  } catch (error) {
    console.error(`❌ Failed: ${error.message}\n`);
    process.exit(1);
  }
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${description} exists`);
  } else {
    console.log(`❌ ${description} missing: ${filePath}`);
    return false;
  }
  return true;
}

async function setup() {
  console.log('1. Checking prerequisites...');
  
  // Check if .env exists
  if (!checkFile('.env', 'Environment configuration')) {
    console.log('📝 Please copy .env.example to .env and configure your settings:');
    console.log('   cp .env.example .env');
    console.log('   Then edit .env with your email credentials and API keys\n');
  }

  // Install backend dependencies
  runCommand('npm install', 'Installing backend dependencies');

  // Install frontend dependencies
  runCommand('cd frontend && npm install', 'Installing frontend dependencies');

  // Build TypeScript
  runCommand('npm run build', 'Building TypeScript backend');

  console.log('2. Setting up Docker services...');
  
  // Start Docker services
  runCommand('docker-compose up -d', 'Starting Elasticsearch and supporting services');

  console.log('3. Waiting for Elasticsearch to be ready...');
  
  // Wait for Elasticsearch
  let retries = 30;
  while (retries > 0) {
    try {
      execSync('curl -s http://localhost:9200/_cluster/health', { stdio: 'ignore' });
      console.log('✅ Elasticsearch is ready!\n');
      break;
    } catch (error) {
      retries--;
      if (retries === 0) {
        console.log('❌ Elasticsearch failed to start. Check Docker logs:\n');
        console.log('   docker-compose logs elasticsearch\n');
        process.exit(1);
      }
      process.stdout.write('.');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  console.log('4. Setup complete! 🎉\n');
  
  console.log('Next steps:');
  console.log('1. Configure your .env file with email credentials');
  console.log('2. Start the backend: npm run dev');
  console.log('3. Start the frontend: cd frontend && npm run dev');
  console.log('4. Open http://localhost:3001 in your browser\n');
  
  console.log('Useful URLs:');
  console.log('• Frontend: http://localhost:3001');
  console.log('• Backend API: http://localhost:3000');
  console.log('• Elasticsearch: http://localhost:9200');
  console.log('• Kibana: http://localhost:5601\n');
  
  console.log('For testing, run: node demo-setup.js');
}

setup().catch(console.error);