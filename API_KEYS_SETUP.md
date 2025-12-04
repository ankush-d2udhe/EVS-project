# 🔑 API Keys Setup - Simple Guide

## What You Need

You need **2 API keys** to enable all features:

1. **OpenAI API Key** - For AI Chatbot
2. **Google Maps API Key** - For Interactive Map

---

## 1️⃣ OpenAI API Key (AI Chatbot)

### Get Your Key (5 minutes)

**Step 1:** Go to https://platform.openai.com/api-keys

**Step 2:** Sign up or log in

**Step 3:** Click "Create new secret key"

**Step 4:** Copy the key (looks like: `sk-proj-abc123...`)

**Step 5:** Add to `.env` file:
```env
VITE_OPENAI_API_KEY="sk-proj-YOUR-KEY-HERE"
```

### Enable Billing (Required!)

**Step 1:** Go to https://platform.openai.com/account/billing

**Step 2:** Click "Add payment method"

**Step 3:** Add credit card

**Step 4:** Add credits (minimum $5 recommended)

### Cost
- ~$0.01-0.05 per conversation
- ~$5-20 per month for moderate use

---

## 2️⃣ Google Maps API Key (Interactive Map)

### Get Your Key (10 minutes)

**Step 1:** Go to https://console.cloud.google.com

**Step 2:** Create new project (or select existing)

**Step 3:** Go to "APIs & Services" → "Library"

**Step 4:** Enable these APIs:
- ✅ Maps JavaScript API
- ✅ Geocoding API

**Step 5:** Go to "APIs & Services" → "Credentials"

**Step 6:** Click "Create Credentials" → "API Key"

**Step 7:** Copy the key (looks like: `AIzaSyAbc123...`)

**Step 8:** Add to `.env` file:
```env
VITE_GOOGLE_MAPS_API_KEY="AIzaSyA-YOUR-KEY-HERE"
```

### Enable Billing (Required!)

**Step 1:** Go to "Billing" in Google Cloud Console

**Step 2:** Link billing account

**Step 3:** Add payment method

### Cost
- **FREE:** $200 credit per month
- Covers ~28,000 map loads
- Most users stay within free tier

---

## 3️⃣ Add Keys to Your Project

### Edit .env File

Open `.env` file in your project root and add both keys:

```env
# OpenAI API Key (for AI Chatbot)
VITE_OPENAI_API_KEY="sk-proj-your-actual-openai-key-here"

# Google Maps API Key (for Map Features)
VITE_GOOGLE_MAPS_API_KEY="AIzaSyA-your-actual-google-key-here"

# Database (Already configured - don't change)
VITE_SUPABASE_URL="https://elyunfejqovlktfleqrb.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
VITE_SUPABASE_PROJECT_ID="elyunfejqovlktfleqrb"
```

### Restart Server

After adding keys, restart the development server:

```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
```

---

## 4️⃣ Test Everything

### Test Chatbot
1. Visit: http://localhost:5173/chatbot
2. Type a message
3. Should get AI response

### Test Map
1. Visit: http://localhost:5173/map
2. Should see interactive map
3. Should see waste report markers

### Check Status
1. Visit: http://localhost:5173/dashboard
2. Look at "System Configuration Status"
3. All should show "✓ Ready"

---

## ✅ Quick Checklist

- [ ] OpenAI account created
- [ ] OpenAI API key generated
- [ ] OpenAI billing enabled
- [ ] Google Cloud project created
- [ ] Maps JavaScript API enabled
- [ ] Geocoding API enabled
- [ ] Google Maps API key generated
- [ ] Google Cloud billing enabled
- [ ] Both keys added to `.env` file
- [ ] Server restarted
- [ ] Chatbot tested and working
- [ ] Map tested and working
- [ ] Dashboard shows all features ready

---

## 🆘 Common Issues

### "API Key Required" Error

**Problem:** Chatbot shows "API Key Required"

**Solution:**
1. Check `.env` file has `VITE_OPENAI_API_KEY`
2. Make sure key starts with `sk-proj-` or `sk-`
3. Restart server: `npm run dev`

### "Setup Required" on Map

**Problem:** Map shows "Setup Required"

**Solution:**
1. Check `.env` file has `VITE_GOOGLE_MAPS_API_KEY`
2. Make sure key starts with `AIza`
3. Restart server: `npm run dev`

### "Failed to get response"

**Problem:** Chatbot doesn't respond

**Solution:**
1. Check OpenAI billing is enabled
2. Check you have credits
3. Verify API key is correct
4. Check https://status.openai.com

### Map Not Loading

**Problem:** Map shows error or blank

**Solution:**
1. Check Maps JavaScript API is enabled
2. Check Google Cloud billing is enabled
3. Verify API key is correct
4. Check browser console for errors

---

## 💡 Pro Tips

### Security
- ✅ Never share your API keys
- ✅ Never commit `.env` to Git (already protected)
- ✅ Use different keys for development and production
- ✅ Rotate keys every 3-6 months

### Cost Management
- ✅ Set up billing alerts in OpenAI dashboard
- ✅ Set up budget alerts in Google Cloud
- ✅ Monitor usage weekly
- ✅ Start with minimum credits ($5 for OpenAI)

### Testing
- ✅ Test in development before deploying
- ✅ Check Dashboard configuration status
- ✅ Test on mobile devices
- ✅ Test with different browsers

---

## 📞 Need Help?

### Get API Keys
- **OpenAI:** https://platform.openai.com/api-keys
- **Google Maps:** https://console.cloud.google.com/google/maps-apis

### Check Status
- **OpenAI Status:** https://status.openai.com
- **Google Cloud Status:** https://status.cloud.google.com

### Documentation
- **Full Setup Guide:** See `SETUP_GUIDE.md`
- **Chatbot Guide:** See `CHATBOT_README.md`
- **Admin Reference:** See `ADMIN_QUICK_REFERENCE.md`

---

## 🎉 That's It!

Once you add both API keys and restart the server, everything will work!

**Total time:** ~15 minutes
**Total cost:** ~$5-20/month

---

## Example .env File

Here's what your `.env` file should look like with keys added:

```env
# Supabase Configuration (Already set - don't change)
VITE_SUPABASE_PROJECT_ID="elyunfejqovlktfleqrb"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVseXVuZmVqcW92bGt0ZmxlcXJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNjAzMTksImV4cCI6MjA3NzgzNjMxOX0.6X4Jj2WG2r-nqTXtmUB918sA7zrj7xFemS4I_Jcsm2Y"
VITE_SUPABASE_URL="https://elyunfejqovlktfleqrb.supabase.co"

# OpenAI Configuration (ADD YOUR KEY HERE)
VITE_OPENAI_API_KEY="sk-proj-abc123xyz789..."

# Google Maps Configuration (ADD YOUR KEY HERE)
VITE_GOOGLE_MAPS_API_KEY="AIzaSyAbc123xyz789..."
```

Replace `sk-proj-abc123xyz789...` and `AIzaSyAbc123xyz789...` with your actual keys!
