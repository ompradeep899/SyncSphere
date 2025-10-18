// Email Onebox Demo - Standalone Version
// This demo simulates the email system without external dependencies

class EmailOneboxDemo {
  constructor() {
    this.emails = this.generateSampleEmails();
    this.categories = ['interested', 'meeting_booked', 'not_interested', 'spam', 'out_of_office', 'uncategorized'];
    this.accounts = ['account1', 'account2'];
  }

  generateSampleEmails() {
    return [
      {
        id: 'email_1',
        from: 'john.doe@company.com',
        subject: 'Interested in your product demo',
        body: 'Hi, I saw your product and I am very interested. Can we schedule a demo?',
        date: new Date('2025-01-15T10:30:00Z'),
        accountId: 'account1',
        folder: 'INBOX',
        category: 'interested',
        confidence: 0.92
      },
      {
        id: 'email_2',
        from: 'jane.smith@startup.io',
        subject: 'Meeting confirmed for tomorrow',
        body: 'Thanks for scheduling the meeting. Looking forward to our discussion tomorrow at 2 PM.',
        date: new Date('2025-01-15T14:20:00Z'),
        accountId: 'account1',
        folder: 'INBOX',
        category: 'meeting_booked',
        confidence: 0.95
      },
      {
        id: 'email_3',
        from: 'spam@promotional.com',
        subject: 'URGENT: Claim your prize now!',
        body: 'Congratulations! You have won $1000. Click here to claim your prize immediately!',
        date: new Date('2025-01-15T09:15:00Z'),
        accountId: 'account2',
        folder: 'INBOX',
        category: 'spam',
        confidence: 0.98
      },
      {
        id: 'email_4',
        from: 'sarah.wilson@techcorp.com',
        subject: 'Out of Office Auto-Reply',
        body: 'I am currently out of office and will return on Monday. For urgent matters, please contact my assistant.',
        date: new Date('2025-01-15T11:45:00Z'),
        accountId: 'account1',
        folder: 'INBOX',
        category: 'out_of_office',
        confidence: 0.99
      },
      {
        id: 'email_5',
        from: 'mike.johnson@enterprise.com',
        subject: 'Not interested at this time',
        body: 'Thank you for reaching out, but we are not interested in your services at this time.',
        date: new Date('2025-01-15T16:10:00Z'),
        accountId: 'account2',
        folder: 'INBOX',
        category: 'not_interested',
        confidence: 0.88
      }
    ];
  }

  // Simulate AI categorization
  categorizeEmail(email) {
    const text = `${email.subject} ${email.body}`.toLowerCase();
    
    if (text.includes('interested') || text.includes('demo') || text.includes('tell me more')) {
      return { category: 'interested', confidence: 0.9 };
    }
    if (text.includes('meeting') || text.includes('confirmed') || text.includes('scheduled')) {
      return { category: 'meeting_booked', confidence: 0.95 };
    }
    if (text.includes('not interested') || text.includes('no thank you')) {
      return { category: 'not_interested', confidence: 0.85 };
    }
    if (text.includes('out of office') || text.includes('auto-reply')) {
      return { category: 'out_of_office', confidence: 0.99 };
    }
    if (text.includes('prize') || text.includes('urgent') || text.includes('claim')) {
      return { category: 'spam', confidence: 0.95 };
    }
    
    return { category: 'uncategorized', confidence: 0.5 };
  }

  // Simulate suggested reply generation
  generateSuggestedReply(email) {
    const meetingLink = 'https://cal.com/example';
    
    if (email.category === 'interested') {
      return {
        reply: `Thank you for your interest! I'd be happy to discuss our product further. You can schedule a demo at your convenience: ${meetingLink}`,
        confidence: 0.9,
        context: ['Similar interested emails', 'Product demo requests']
      };
    }
    
    if (email.category === 'meeting_booked') {
      return {
        reply: `Thank you for confirming! I'm looking forward to our meeting. I'll send you the agenda shortly.`,
        confidence: 0.85,
        context: ['Meeting confirmations', 'Follow-up responses']
      };
    }
    
    return {
      reply: `Thank you for your email. I'll get back to you shortly.`,
      confidence: 0.6,
      context: ['Generic responses']
    };
  }

  // Search emails
  searchEmails(query = {}) {
    let results = [...this.emails];
    
    if (query.q) {
      const searchTerm = query.q.toLowerCase();
      results = results.filter(email => 
        email.subject.toLowerCase().includes(searchTerm) ||
        email.body.toLowerCase().includes(searchTerm) ||
        email.from.toLowerCase().includes(searchTerm)
      );
    }
    
    if (query.category) {
      results = results.filter(email => email.category === query.category);
    }
    
    if (query.accountId) {
      results = results.filter(email => email.accountId === query.accountId);
    }
    
    return {
      emails: results.slice(0, query.limit || 20),
      total: results.length
    };
  }

  // Get statistics
  getStats() {
    const stats = {
      total: this.emails.length,
      by_category: {},
      by_account: {}
    };
    
    this.emails.forEach(email => {
      stats.by_category[email.category] = (stats.by_category[email.category] || 0) + 1;
      stats.by_account[email.accountId] = (stats.by_account[email.accountId] || 0) + 1;
    });
    
    return stats;
  }

  // Simulate webhook trigger
  triggerWebhook(email) {
    const payload = {
      event: 'email.interested',
      timestamp: new Date().toISOString(),
      data: {
        email: {
          id: email.id,
          from: email.from,
          subject: email.subject,
          category: email.category,
          confidence: email.confidence
        }
      }
    };
    
    console.log('🔗 Webhook triggered:', JSON.stringify(payload, null, 2));
    return true;
  }

  // Simulate Slack notification
  sendSlackNotification(email) {
    const message = `📧 New Interested Email
From: ${email.from}
Subject: ${email.subject}
Confidence: ${Math.round(email.confidence * 100)}%`;
    
    console.log('💬 Slack notification sent:', message);
    return true;
  }

  // Run demo
  runDemo() {
    console.log('🚀 Email Onebox Demo Starting...');
    console.log('=====================================\n');

    // 1. Show all emails
    console.log('📧 All Emails:');
    this.emails.forEach((email, index) => {
      console.log(`${index + 1}. [${email.category.toUpperCase()}] ${email.subject}`);
      console.log(`   From: ${email.from} | Confidence: ${Math.round(email.confidence * 100)}%`);
    });

    // 2. Search functionality
    console.log('\n🔍 Search Demo:');
    const searchResults = this.searchEmails({ q: 'interested' });
    console.log(`Found ${searchResults.total} emails matching "interested":`);
    searchResults.emails.forEach(email => {
      console.log(`   - ${email.subject} (${email.category})`);
    });

    // 3. Category filtering
    console.log('\n📊 Category Statistics:');
    const stats = this.getStats();
    Object.entries(stats.by_category).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} emails`);
    });

    // 4. AI Reply Suggestion
    console.log('\n🤖 AI Reply Suggestions:');
    const interestedEmail = this.emails.find(e => e.category === 'interested');
    if (interestedEmail) {
      const suggestion = this.generateSuggestedReply(interestedEmail);
      console.log(`For email: "${interestedEmail.subject}"`);
      console.log(`Suggested reply: "${suggestion.reply}"`);
      console.log(`Confidence: ${Math.round(suggestion.confidence * 100)}%`);
    }

    // 5. Integration demos
    console.log('\n🔗 Integration Demos:');
    const interestedEmails = this.emails.filter(e => e.category === 'interested');
    interestedEmails.forEach(email => {
      this.triggerWebhook(email);
      this.sendSlackNotification(email);
    });

    // 6. Real-time simulation
    console.log('\n⚡ Real-time Email Processing Simulation:');
    const newEmail = {
      id: 'email_new',
      from: 'prospect@newcompany.com',
      subject: 'Very interested in your solution',
      body: 'I would like to know more about your product. Can we schedule a call?',
      date: new Date(),
      accountId: 'account1',
      folder: 'INBOX'
    };

    console.log('📨 New email received...');
    const categorization = this.categorizeEmail(newEmail);
    newEmail.category = categorization.category;
    newEmail.confidence = categorization.confidence;
    
    console.log(`✅ Email categorized as: ${newEmail.category} (${Math.round(newEmail.confidence * 100)}% confidence)`);
    
    if (newEmail.category === 'interested') {
      this.triggerWebhook(newEmail);
      this.sendSlackNotification(newEmail);
      
      const reply = this.generateSuggestedReply(newEmail);
      console.log(`🤖 Suggested reply generated: "${reply.reply.substring(0, 50)}..."`);
    }

    console.log('\n✅ Demo completed successfully!');
    console.log('\nFeatures demonstrated:');
    console.log('✓ Email synchronization (simulated)');
    console.log('✓ AI-based categorization');
    console.log('✓ Search and filtering');
    console.log('✓ Slack notifications');
    console.log('✓ Webhook integration');
    console.log('✓ AI-powered reply suggestions');
    console.log('✓ Real-time processing');
  }
}

// Run the demo
const demo = new EmailOneboxDemo();
demo.runDemo();