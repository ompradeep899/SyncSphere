const axios = require('axios');

const API_BASE = 'http://localhost:3000/api';

async function demoSetup() {
  console.log('🚀 Email Onebox Demo Setup');
  console.log('================================');

  try {
    // Check health
    console.log('\n1. Checking API health...');
    const health = await axios.get(`${API_BASE}/../health`);
    console.log('✅ API is healthy:', health.data);

    // Check account status
    console.log('\n2. Checking email accounts...');
    const accounts = await axios.get(`${API_BASE}/emails/accounts/status`);
    console.log('📧 Account status:', accounts.data);

    // Get recent emails
    console.log('\n3. Fetching recent emails...');
    const emails = await axios.get(`${API_BASE}/emails/recent/list?limit=5`);
    console.log(`📬 Found ${emails.data.data.length} recent emails`);

    if (emails.data.data.length > 0) {
      const firstEmail = emails.data.data[0];
      console.log(`   Latest: "${firstEmail.subject}" from ${firstEmail.from}`);

      // Test AI categorization
      console.log('\n4. Testing AI reply suggestion...');
      try {
        const reply = await axios.get(`${API_BASE}/emails/${firstEmail.id}/suggest-reply`);
        console.log('🤖 AI Reply generated:', reply.data.data.reply.substring(0, 100) + '...');
      } catch (error) {
        console.log('⚠️ AI Reply service not available (OpenAI key needed)');
      }
    }

    // Get statistics
    console.log('\n5. Getting email statistics...');
    const stats = await axios.get(`${API_BASE}/emails/stats/overview`);
    console.log('📊 Email stats:', {
      totalAccounts: stats.data.data.sync.totalAccounts,
      syncedEmails: stats.data.data.sync.syncedEmails
    });

    console.log('\n✅ Demo setup complete!');
    console.log('🌐 Frontend: http://localhost:3001');
    console.log('🔍 Elasticsearch: http://localhost:9200');
    console.log('📊 Kibana: http://localhost:5601');

  } catch (error) {
    console.error('❌ Demo setup failed:', error.message);
    console.log('\nTroubleshooting:');
    console.log('1. Ensure backend is running: npm run dev');
    console.log('2. Check Elasticsearch: docker-compose up -d');
    console.log('3. Verify .env configuration');
  }
}

// Run demo if called directly
if (require.main === module) {
  demoSetup();
}

module.exports = demoSetup;