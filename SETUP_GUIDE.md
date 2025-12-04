# River Guardians AI - Complete Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```env
# OpenAI API Key (for AI Chatbot)
VITE_OPENAI_API_KEY="sk-proj-your-actual-key-here"

# Google Maps API Key (for Map Features)
VITE_GOOGLE_MAPS_API_KEY="AIza-your-actual-key-here"
```

### 3. Run Development Server
```bash
npm run dev
```
Visit: http://localhost:5173

---

## API Key Setup Instructions

### OpenAI API Key (Required for Chatbot)

1. **Create OpenAI Account**
   - Visit: https://platform.openai.com/signup
   - Sign up or log in

2. **Generate API Key**
   - Go to: https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Copy the key (starts with `sk-proj-...`)
   - **Important:** Save it immediately - you won't see it again!

3. **Add to .env file**
   ```env
   VITE_OPENAI_API_KEY="sk-proj-your-key-here"
   ```

4. **Set Up Billing** (Required)
   - Go to: https://platform.openai.com/account/billing
   - Add payment method
   - Add credits (minimum $5 recommended)

5. **Cost Estimate**
   - Model: gpt-3.5-turbo
   - Cost: ~$0.002 per 1K tokens
   - Average chat: ~$0.01-0.05
   - Monthly estimate: $5-20 for moderate use

---

### Google Maps API Key (Required for Map)

1. **Create Google Cloud Project**
   - Visit: https://console.cloud.google.com
   - Create new project or select existing

2. **Enable Required APIs**
   - Go to: APIs & Services → Library
   - Enable these APIs:
     - ✅ Maps JavaScript API
     - ✅ Geocoding API
     - ✅ Places API (optional)

3. **Create API Key**
   - Go to: APIs & Services → Credentials
   - Click "Create Credentials" → "API Key"
   - Copy the key (starts with `AIza...`)

4. **Restrict API Key (Recommended)**
   - Click on the created key
   - Under "Application restrictions":
     - Select "HTTP referrers"
     - Add: `localhost:5173/*` (development)
     - Add: `yourdomain.com/*` (production)
   - Under "API restrictions":
     - Select "Restrict key"
     - Choose: Maps JavaScript API, Geocoding API

5. **Enable Billing** (Required)
   - Go to: Billing
   - Link billing account
   - Google provides $200 free credit monthly

6. **Add to .env file**
   ```env
   VITE_GOOGLE_MAPS_API_KEY="AIza-your-key-here"
   ```

---

## Features Enabled

### ✅ AI Chatbot
- **Location:** `/chatbot` page
- **Functionality:**
  - Real-time AI responses using GPT-3.5-turbo
  - Environmental expertise (rivers, pollution, waste management)
  - Conversation history
  - Auto-scroll to latest message
  - Loading states and error handling

### ✅ Interactive Map
- **Location:** `/map` page
- **Functionality:**
  - Google Maps integration
  - Waste report markers (color-coded by status)
  - Info windows with report details
  - Live user location (with permission)
  - Auto-center on user location
  - Legend showing report statuses

---

## Build & Deployment

### Development
```bash
npm run dev
# Runs on http://localhost:5173
```

### Production Build
```bash
npm run build
# Output: dist/ directory
```

### Preview Production Build
```bash
npm run preview
# Runs on http://localhost:4173
```

### Deploy to Lovable
1. Visit: https://lovable.dev/projects/2c5353ee-15c5-4889-8045-2416428f3889
2. Click: Share → Publish
3. Add environment variables in Settings

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```
Add environment variables in Vercel dashboard

### Deploy to Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```
Add environment variables in Netlify dashboard

---

## Environment Variables Reference

| Variable | Required | Purpose | Example |
|----------|----------|---------|---------|
| `VITE_OPENAI_API_KEY` | Yes (Chatbot) | OpenAI API access | `sk-proj-...` |
| `VITE_GOOGLE_MAPS_API_KEY` | Yes (Map) | Google Maps access | `AIza...` |
| `VITE_SUPABASE_URL` | Yes | Database connection | `https://xxx.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Yes | Database auth | `eyJh...` |
| `VITE_SUPABASE_PROJECT_ID` | Yes | Project identifier | `xxx` |

---

## Troubleshooting

### Chatbot Issues

**Problem:** "API Key Required" error
- **Solution:** Check `.env` file has `VITE_OPENAI_API_KEY` set
- **Solution:** Restart dev server after adding key: `npm run dev`

**Problem:** "Failed to get response" error
- **Solution:** Verify API key is valid at https://platform.openai.com/api-keys
- **Solution:** Check billing is enabled and has credits
- **Solution:** Check browser console for detailed error

**Problem:** Chatbot not responding
- **Solution:** Check OpenAI API status: https://status.openai.com
- **Solution:** Verify rate limits not exceeded
- **Solution:** Check network tab in browser DevTools

### Map Issues

**Problem:** Map not loading
- **Solution:** Check `.env` file has `VITE_GOOGLE_MAPS_API_KEY` set
- **Solution:** Restart dev server after adding key

**Problem:** "This page can't load Google Maps correctly"
- **Solution:** Verify Maps JavaScript API is enabled in Google Cloud Console
- **Solution:** Check billing is enabled on Google Cloud project
- **Solution:** Verify API key restrictions allow your domain

**Problem:** Location not showing
- **Solution:** Grant location permission in browser
- **Solution:** Use HTTPS (required for geolocation)
- **Solution:** Check browser console for permission errors

### Build Issues

**Problem:** Build fails
- **Solution:** Run `npm install` to ensure dependencies are installed
- **Solution:** Clear cache: `rm -rf node_modules dist && npm install`
- **Solution:** Check Node.js version: `node -v` (18+ required)

**Problem:** Environment variables not working in production
- **Solution:** Ensure variables are prefixed with `VITE_`
- **Solution:** Add variables to hosting platform (Vercel/Netlify/etc.)
- **Solution:** Rebuild after adding variables

---

## Security Best Practices

1. **Never commit `.env` file** - Already in `.gitignore`
2. **Restrict API keys** - Use domain/IP restrictions
3. **Use separate keys** - Different keys for dev/staging/prod
4. **Monitor usage** - Set up billing alerts
5. **Rotate keys regularly** - Change keys every 3-6 months
6. **Limit API permissions** - Only enable required APIs

---

## Cost Management

### OpenAI Costs
- Set usage limits in OpenAI dashboard
- Monitor usage: https://platform.openai.com/usage
- Set up billing alerts
- Consider caching common responses

### Google Maps Costs
- $200 free credit monthly (covers ~28,000 map loads)
- Set daily quotas in Google Cloud Console
- Monitor usage in billing dashboard
- Restrict API key to prevent abuse

---

## Support & Resources

- **OpenAI Documentation:** https://platform.openai.com/docs
- **Google Maps Documentation:** https://developers.google.com/maps/documentation
- **Supabase Documentation:** https://supabase.com/docs
- **Project Repository:** Check README.md for Git URL
- **Lovable Project:** https://lovable.dev/projects/2c5353ee-15c5-4889-8045-2416428f3889

---

## Testing Checklist

- [ ] Environment variables configured in `.env`
- [ ] Development server starts: `npm run dev`
- [ ] Chatbot page loads at `/chatbot`
- [ ] Chatbot responds to messages
- [ ] Map page loads at `/map`
- [ ] Map displays with markers
- [ ] User location shows on map (if permission granted)
- [ ] Production build succeeds: `npm run build`
- [ ] Preview works: `npm run preview`

---

## Next Steps

1. ✅ Configure API keys in `.env`
2. ✅ Test chatbot functionality
3. ✅ Test map functionality
4. ✅ Build for production
5. ✅ Deploy to hosting platform
6. ✅ Add environment variables to hosting platform
7. ✅ Test production deployment
8. ✅ Set up monitoring and alerts
