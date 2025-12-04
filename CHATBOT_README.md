# AI Chatbot Configuration & Usage

## Overview
The River Guardians AI chatbot is powered by OpenAI's GPT-3.5-turbo model and provides expert guidance on environmental protection, river conservation, waste management, and sustainability.

## Quick Setup

### 1. Get OpenAI API Key
```
1. Visit: https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with sk-proj-...)
5. Save it securely (you won't see it again!)
```

### 2. Add to Environment
Edit `.env` file:
```env
VITE_OPENAI_API_KEY="sk-proj-your-actual-key-here"
```

### 3. Restart Server
```bash
npm run dev
```

### 4. Test Chatbot
Visit: http://localhost:5173/chatbot

---

## Features

### ✅ Real-time AI Responses
- Powered by GPT-3.5-turbo
- Specialized in environmental topics
- Context-aware conversations
- Fast response times (~2-5 seconds)

### ✅ Environmental Expertise
The chatbot can help with:
- River pollution identification
- Waste management strategies
- Water quality assessment
- Conservation best practices
- Sustainable living tips
- Environmental regulations
- Cleanup procedures
- Reporting guidelines

### ✅ User Experience
- Clean, modern interface
- Message history
- Auto-scroll to latest message
- Loading indicators
- Error handling
- Mobile responsive

---

## Technical Details

### API Configuration
```typescript
Endpoint: https://api.openai.com/v1/chat/completions
Method: POST
Model: gpt-3.5-turbo
Temperature: 0.7
Max Tokens: 500
```

### System Prompt
```
You are an environmental assistant specializing in river conservation, 
waste management, water quality, pollution prevention, and sustainable 
practices. Provide helpful, accurate, and actionable advice. Keep 
responses concise and practical.
```

### Request Format
```json
{
  "model": "gpt-3.5-turbo",
  "messages": [
    {"role": "system", "content": "..."},
    {"role": "user", "content": "..."},
    {"role": "assistant", "content": "..."}
  ],
  "temperature": 0.7,
  "max_tokens": 500
}
```

---

## Cost Management

### Pricing (as of 2024)
- **Input:** $0.0015 per 1K tokens
- **Output:** $0.002 per 1K tokens
- **Average conversation:** $0.01-0.05
- **100 conversations:** ~$1-5

### Cost Optimization Tips
1. **Set max_tokens:** Limits response length (currently 500)
2. **Monitor usage:** Check https://platform.openai.com/usage
3. **Set budget alerts:** In OpenAI dashboard
4. **Use caching:** For common questions (future enhancement)
5. **Rate limiting:** Prevent abuse (future enhancement)

### Monthly Estimates
- **Light use** (50 conversations): $2-5
- **Moderate use** (200 conversations): $10-20
- **Heavy use** (500 conversations): $25-50

---

## Troubleshooting

### "API Key Required" Error
**Cause:** API key not configured or invalid
**Solution:**
1. Check `.env` file has `VITE_OPENAI_API_KEY`
2. Verify key starts with `sk-proj-` or `sk-`
3. Restart dev server: `npm run dev`

### "Failed to get response" Error
**Cause:** API request failed
**Solution:**
1. Verify API key is valid at https://platform.openai.com/api-keys
2. Check billing is enabled and has credits
3. Check OpenAI status: https://status.openai.com
4. Check browser console for detailed error

### Slow Responses
**Cause:** Network latency or API load
**Solution:**
1. Check internet connection
2. Reduce max_tokens for faster responses
3. Check OpenAI status page
4. Try again during off-peak hours

### Rate Limit Errors
**Cause:** Too many requests
**Solution:**
1. Wait a few seconds between requests
2. Upgrade OpenAI plan for higher limits
3. Implement request queuing (future enhancement)

---

## Security Best Practices

### API Key Security
- ✅ Never commit `.env` to Git
- ✅ Use environment variables (VITE_ prefix)
- ✅ Rotate keys every 3-6 months
- ✅ Use separate keys for dev/prod
- ✅ Monitor usage for anomalies

### Production Considerations
- Set up rate limiting
- Implement request validation
- Add user authentication
- Monitor costs daily
- Set spending limits
- Log all requests

---

## Customization

### Change AI Model
Edit `src/pages/Chatbot.tsx`:
```typescript
model: "gpt-4" // or "gpt-3.5-turbo-16k"
```

### Adjust Response Length
```typescript
max_tokens: 1000 // Increase for longer responses
```

### Modify Temperature
```typescript
temperature: 0.5 // Lower = more focused, Higher = more creative
```

### Update System Prompt
```typescript
{
  role: "system",
  content: "Your custom instructions here..."
}
```

---

## Example Conversations

### Example 1: Pollution Identification
**User:** "I found plastic bottles in the river. What should I do?"
**Bot:** "Great that you're taking action! Here's what to do:
1. Document the location with photos
2. Report it through our dashboard
3. If safe, collect the bottles with gloves
4. Dispose in recycling bins
5. Share on social media to raise awareness
Never enter the water if it looks contaminated."

### Example 2: Water Quality
**User:** "How can I test if river water is safe?"
**Bot:** "To assess river water safety:
1. Visual check: Clear water is better than murky
2. Smell test: Foul odors indicate pollution
3. Use test kits for pH, dissolved oxygen, nitrates
4. Look for aquatic life - fish indicate healthier water
5. Contact local environmental agency for professional testing
Never drink untreated river water."

---

## Future Enhancements

### Planned Features
- [ ] Response caching for common questions
- [ ] Rate limiting per user
- [ ] Conversation export
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Image analysis (GPT-4 Vision)
- [ ] Suggested questions
- [ ] Feedback system

### Advanced Features
- [ ] Fine-tuned model on environmental data
- [ ] Integration with waste report system
- [ ] Personalized recommendations
- [ ] Community Q&A database
- [ ] Expert verification system

---

## API Limits

### Free Tier
- Not available - billing required

### Pay-as-you-go
- Rate limit: 3 requests/minute (default)
- Can be increased with usage history
- No monthly minimum

### Tier Upgrades
- Tier 1: $5+ spent → 3,500 RPM
- Tier 2: $50+ spent → 5,000 RPM
- Tier 3: $100+ spent → 10,000 RPM

---

## Support Resources

### OpenAI Resources
- **API Docs:** https://platform.openai.com/docs
- **Usage Dashboard:** https://platform.openai.com/usage
- **Status Page:** https://status.openai.com
- **Community:** https://community.openai.com
- **Support:** https://help.openai.com

### Project Resources
- **Setup Guide:** See `SETUP_GUIDE.md`
- **Environment Config:** See `ENVIRONMENT_CONFIG.md`
- **Admin Reference:** See `ADMIN_QUICK_REFERENCE.md`

---

## Testing Checklist

- [ ] API key added to `.env`
- [ ] Server restarted after adding key
- [ ] Chatbot page loads without errors
- [ ] Can send messages
- [ ] Receives AI responses
- [ ] Loading indicator shows during requests
- [ ] Error messages display correctly
- [ ] Messages scroll automatically
- [ ] Works on mobile devices

---

## Monitoring

### What to Monitor
1. **Usage:** Track requests per day
2. **Costs:** Monitor spending daily
3. **Errors:** Check error rates
4. **Response times:** Track latency
5. **User feedback:** Collect satisfaction data

### Where to Monitor
- **OpenAI Dashboard:** https://platform.openai.com/usage
- **Browser Console:** Check for errors
- **Application Logs:** Server-side logging (future)
- **Analytics:** User engagement metrics (future)

---

## FAQ

**Q: Do I need a paid OpenAI account?**
A: Yes, billing must be enabled. Add a payment method and credits.

**Q: How much will it cost?**
A: Approximately $5-20/month for moderate use.

**Q: Can I use GPT-4?**
A: Yes, change the model in code, but costs are ~20x higher.

**Q: Is my data private?**
A: OpenAI may use API data for improvements unless you opt out.

**Q: Can I customize responses?**
A: Yes, modify the system prompt in `Chatbot.tsx`.

**Q: What if I hit rate limits?**
A: Wait a few seconds or upgrade your OpenAI tier.

**Q: Can users see my API key?**
A: No, it's only exposed server-side (though VITE_ vars are client-side, consider backend proxy for production).

---

## Production Recommendations

### Security
1. **Use backend proxy:** Don't expose API key to client
2. **Implement authentication:** Require login
3. **Add rate limiting:** Prevent abuse
4. **Validate inputs:** Sanitize user messages
5. **Monitor usage:** Set up alerts

### Performance
1. **Add caching:** Cache common responses
2. **Implement queuing:** Handle concurrent requests
3. **Use CDN:** Serve static assets faster
4. **Optimize bundle:** Reduce JavaScript size
5. **Add loading states:** Improve UX

### Reliability
1. **Error handling:** Graceful degradation
2. **Retry logic:** Auto-retry failed requests
3. **Fallback responses:** When API is down
4. **Health checks:** Monitor API availability
5. **Backup system:** Alternative response method
