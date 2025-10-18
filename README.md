# Email Onebox - Feature-Rich Email Aggregator

A comprehensive email management system with real-time IMAP synchronization, AI-powered categorization, and intelligent reply suggestions.

## 🚀 Features Implemented

### ✅ 1. Real-Time Email Synchronization
- **Multiple IMAP accounts** - Supports Gmail, Outlook, and other IMAP providers
- **Real-time sync** - Uses IMAP IDLE mode for instant email updates (no polling!)
- **30-day history** - Fetches and syncs last 30 days of emails
- **Persistent connections** - Maintains stable IMAP connections with auto-reconnect

### ✅ 2. Elasticsearch Integration
- **Local Elasticsearch** - Dockerized Elasticsearch instance for email storage
- **Advanced indexing** - Full-text search across subject, body, and sender
- **Smart filtering** - Filter by account, folder, category, and date range
- **Performance optimized** - Efficient search with pagination and aggregations

### ✅ 3. AI-Based Email Categorization
- **Machine Learning** - Natural language processing for email classification
- **6 Categories**: Interested, Meeting Booked, Not Interested, Spam, Out of Office, Uncategorized
- **Business rules** - Enhanced accuracy with custom business logic
- **Confidence scoring** - AI confidence levels for each categorization

### ✅ 4. Slack & Webhook Integration
- **Slack notifications** - Rich notifications for interested emails
- **Webhook triggers** - External automation via webhook.site
- **Retry logic** - Robust error handling with exponential backoff
- **Custom payloads** - Structured data for external integrations

### ✅ 5. Frontend Interface
- **Modern UI** - Clean, responsive React/Next.js interface
- **Real-time updates** - Socket.IO for live email notifications
- **Advanced search** - Elasticsearch-powered search with filters
- **Email management** - View, categorize, and manage emails efficiently

### ✅ 6. AI-Powered Suggested Replies (RAG)
- **Vector database** - OpenAI embeddings for context matching
- **RAG system** - Retrieval-Augmented Generation for intelligent replies
- **Context-aware** - Learns from similar email patterns
- **Customizable** - Configurable product info and meeting links

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Services      │
│   (Next.js)     │◄──►│   (Node.js)     │◄──►│   (Docker)      │
│                 │    │                 │    │                 │
│ • React UI      │    │ • Express API   │    │ • Elasticsearch │
│ • Socket.IO     │    │ • IMAP Sync     │    │ • Kibana        │
│ • Tailwind CSS  │    │ • AI Services   │    │ • Vector DB     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technology Stack

**Backend:**
- Node.js + TypeScript
- Express.js for REST API
- Socket.IO for real-time updates
- IMAP client for email sync
- Natural.js for ML categorization
- OpenAI API for reply generation

**Frontend:**
- Next.js + React + TypeScript
- Tailwind CSS for styling
- Socket.IO client for real-time updates
- Axios for API communication

**Infrastructure:**
- Docker Compose for services
- Elasticsearch for email storage
- Kibana for data visualization

## 📋 Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- Email accounts with IMAP access (Gmail, Outlook, etc.)
- OpenAI API key (for AI replies)
- Slack Bot Token (optional)

## 🚀 Quick Start

### 1. Clone and Setup

```bash
git clone <repository-url>
cd email-onebox
npm install
cd frontend && npm install && cd ..
```

### 2. Environment Configuration

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

**Required Configuration:**
```env
# Email Accounts
EMAIL_ACCOUNT_1_HOST=imap.gmail.com
EMAIL_ACCOUNT_1_PORT=993
EMAIL_ACCOUNT_1_USER=your-email@gmail.com
EMAIL_ACCOUNT_1_PASSWORD=your-app-password
EMAIL_ACCOUNT_1_TLS=true

# OpenAI (for AI replies)
OPENAI_API_KEY=your-openai-api-key

# Webhook URL
WEBHOOK_URL=https://webhook.site/your-unique-url
```

**Optional Configuration:**
```env
# Slack Integration
SLACK_BOT_TOKEN=xoxb-your-slack-bot-token
SLACK_CHANNEL=#email-notifications
```

### 3. Start Services

```bash
# Start Elasticsearch and supporting services
npm run docker:up

# Wait for Elasticsearch to be ready (30-60 seconds)
# Check: http://localhost:9200

# Start backend
npm run dev

# In another terminal, start frontend
cd frontend && npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **Elasticsearch**: http://localhost:9200
- **Kibana**: http://localhost:5601

## 📧 Email Account Setup

### Gmail Setup
1. Enable 2-factor authentication
2. Generate App Password: Google Account → Security → App passwords
3. Use app password in EMAIL_ACCOUNT_X_PASSWORD

### Outlook Setup
1. Enable IMAP in Outlook settings
2. Use regular password or app password
3. Host: `imap-mail.outlook.com`, Port: `993`

## 🔧 API Endpoints

### Email Management
```
GET    /api/emails/search              # Search emails
GET    /api/emails/:id                 # Get specific email
GET    /api/emails/:id/suggest-reply   # Get AI reply suggestion
PATCH  /api/emails/:id/category        # Update email category
GET    /api/emails/stats/overview      # Get email statistics
```

### Account Management
```
GET    /api/emails/accounts/status     # Get account sync status
GET    /api/emails/recent/list         # Get recent emails
GET    /api/emails/category/:category  # Get emails by category
```

## 🤖 AI Features

### Email Categorization
The system automatically categorizes emails using:
- **Natural Language Processing** - Analyzes subject and body content
- **Business Rules** - Custom logic for improved accuracy
- **Confidence Scoring** - Provides confidence levels for each prediction

### Suggested Replies (RAG)
- **Vector Embeddings** - Uses OpenAI embeddings for semantic similarity
- **Context Matching** - Finds similar email patterns from training data
- **Intelligent Generation** - Creates contextually appropriate replies
- **Customizable Templates** - Adapts to your product and meeting links

## 📊 Monitoring & Analytics

### Elasticsearch Queries
```bash
# Get all emails
curl "http://localhost:9200/emails/_search"

# Search by category
curl "http://localhost:9200/emails/_search?q=category:interested"
```

### Kibana Dashboards
Access Kibana at http://localhost:5601 to create custom dashboards for:
- Email volume over time
- Category distribution
- Account performance
- AI accuracy metrics

## 🔍 Testing

### Test Email Sync
```bash
# Check account status
curl http://localhost:3000/api/emails/accounts/status

# Search emails
curl "http://localhost:3000/api/emails/search?q=test"
```

### Test AI Features
```bash
# Get suggested reply
curl http://localhost:3000/api/emails/{email-id}/suggest-reply

# Update category
curl -X PATCH http://localhost:3000/api/emails/{email-id}/category \
  -H "Content-Type: application/json" \
  -d '{"category": "interested"}'
```

### Test Integrations
```bash
# Test webhook
curl -X POST https://webhook.site/your-unique-url \
  -H "Content-Type: application/json" \
  -d '{"test": "webhook"}'
```

## 🚨 Troubleshooting

### Common Issues

**Elasticsearch not starting:**
```bash
# Check Docker logs
docker-compose logs elasticsearch

# Increase memory if needed
# Add to docker-compose.yml: ES_JAVA_OPTS=-Xms1g -Xmx1g
```

**IMAP connection failed:**
- Verify email credentials
- Check if IMAP is enabled
- Ensure app passwords are used for Gmail
- Check firewall/network restrictions

**AI features not working:**
- Verify OpenAI API key
- Check API quota and billing
- Ensure internet connectivity

## 📈 Performance Optimization

### Email Sync
- Uses IMAP IDLE for real-time updates (no polling)
- Persistent connections with auto-reconnect
- Efficient incremental sync

### Search Performance
- Elasticsearch indexing with optimized mappings
- Pagination for large result sets
- Cached aggregations for statistics

### AI Performance
- Vector embeddings cached in memory
- Batch processing for multiple emails
- Fallback templates for offline scenarios

## 🔒 Security Considerations

- Email credentials stored in environment variables
- HTTPS recommended for production
- API rate limiting implemented
- Input validation and sanitization
- Secure webhook payload verification

## 📝 Development

### Project Structure
```
├── src/
│   ├── services/          # Core business logic
│   ├── controllers/       # API controllers
│   ├── routes/           # Express routes
│   ├── types/            # TypeScript interfaces
│   └── utils/            # Utility functions
├── frontend/
│   ├── components/       # React components
│   ├── pages/           # Next.js pages
│   ├── lib/             # API client
│   └── styles/          # CSS styles
└── docker-compose.yml    # Service orchestration
```

### Adding New Features
1. Define types in `src/types/`
2. Implement service logic in `src/services/`
3. Add API endpoints in `src/controllers/` and `src/routes/`
4. Update frontend components as needed

## 🎯 Future Enhancements

- [ ] Email templates and signatures
- [ ] Advanced AI training with user feedback
- [ ] Multi-language support
- [ ] Email scheduling and reminders
- [ ] Advanced analytics and reporting
- [ ] Mobile app support
- [ ] Enterprise SSO integration

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

**Built with ❤️ for the NxtWave assignment**

For questions or support, please check the troubleshooting section or create an issue.