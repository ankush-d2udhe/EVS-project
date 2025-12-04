# Admin Quick Reference Card

## 🔑 Environment Variables (Add to .env file)

```env
# AI Chatbot
VITE_OPENAI_API_KEY="sk-proj-..."

# Google Maps
VITE_GOOGLE_MAPS_API_KEY="AIza..."

# Database (Already configured)
VITE_SUPABASE_URL="https://elyunfejqovlktfleqrb.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJh..."
VITE_SUPABASE_PROJECT_ID="elyunfejqovlktfleqrb"
```

---

## 🚀 Commands

| Command | Purpose | Port |
|---------|---------|------|
| `npm install` | Install dependencies | - |
| `npm run dev` | Start development | 5173 |
| `npm run build` | Build for production | - |
| `npm run preview` | Preview production build | 4173 |
| `npm run lint` | Check code quality | - |

---

## 🔗 Important URLs

### Get API Keys
- **OpenAI:** https://platform.openai.com/api-keys
- **Google Maps:** https://console.cloud.google.com/google/maps-apis
- **Supabase:** https://supabase.com/dashboard

### Monitor Usage
- **OpenAI Usage:** https://platform.openai.com/usage
- **Google Cloud Billing:** https://console.cloud.google.com/billing
- **OpenAI Status:** https://status.openai.com

### Project Management
- **Lovable Project:** https://lovable.dev/projects/2c5353ee-15c5-4889-8045-2416428f3889
- **Deploy:** Click Share → Publish in Lovable

---

## 📊 API Costs (Approximate)

### OpenAI (Chatbot)
- **Model:** gpt-3.5-turbo
- **Cost:** $0.002 per 1K tokens (~$0.01-0.05 per conversation)
- **Monthly:** $5-20 for moderate use
- **Free Credit:** None (billing required)

### Google Maps
- **Free Credit:** $200/month
- **Map Loads:** ~28,000 free per month
- **After Free:** $7 per 1,000 loads

---

## 🛠️ Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Chatbot not working | Check `VITE_OPENAI_API_KEY` in .env, restart server |
| Map not loading | Check `VITE_GOOGLE_MAPS_API_KEY` in .env, restart server |
| "API Key Required" | Add key to .env, run `npm run dev` |
| Build fails | Run `npm install`, check Node.js 18+ |
| Env vars not working | Prefix with `VITE_`, rebuild project |

---

## 📁 Project Structure

```
river-guardians-ai-main/
├── .env                    # Environment variables (DO NOT COMMIT)
├── .env.example            # Example environment file
├── src/
│   ├── pages/
│   │   ├── Chatbot.tsx    # AI chatbot page
│   │   └── MapPage.tsx    # Google Maps page
│   └── components/
├── dist/                   # Production build output
└── node_modules/           # Dependencies
```

---

## 🔒 Security Checklist

- [ ] `.env` file is in `.gitignore`
- [ ] API keys are restricted by domain
- [ ] Billing alerts are set up
- [ ] Separate keys for dev/prod
- [ ] Keys rotated every 3-6 months

---

## 📞 Common Admin Questions

**Q: How do I add my API keys?**
A: Edit `.env` file, add keys, restart server with `npm run dev`

**Q: Where do I deploy?**
A: Lovable (easiest), Vercel, or Netlify. Add env vars in platform settings.

**Q: How much will this cost?**
A: ~$5-20/month for OpenAI + Google Maps free tier ($200 credit)

**Q: Chatbot says "API Key Required"?**
A: Add `VITE_OPENAI_API_KEY` to `.env`, restart server

**Q: Map shows "Setup Required"?**
A: Add `VITE_GOOGLE_MAPS_API_KEY` to `.env`, restart server

**Q: How do I update the code?**
A: Pull from Git, run `npm install`, restart server

**Q: Where are environment variables in production?**
A: Add them in your hosting platform's dashboard (Vercel/Netlify/Lovable)

---

## 🎯 Feature Status

| Feature | Status | Requires |
|---------|--------|----------|
| AI Chatbot | ✅ Enabled | OpenAI API Key |
| Google Maps | ✅ Enabled | Google Maps API Key |
| Live Location | ✅ Enabled | Browser permission |
| Waste Reports | ✅ Enabled | Supabase (configured) |
| User Auth | ✅ Enabled | Supabase (configured) |

---

## 📝 Deployment Checklist

1. [ ] Configure `.env` with all API keys
2. [ ] Test locally: `npm run dev`
3. [ ] Build: `npm run build`
4. [ ] Deploy to platform
5. [ ] Add environment variables to platform
6. [ ] Test production URL
7. [ ] Set up monitoring/alerts

---

## 🆘 Emergency Contacts

- **OpenAI Support:** https://help.openai.com
- **Google Cloud Support:** https://cloud.google.com/support
- **Supabase Support:** https://supabase.com/support

---

## 📚 Full Documentation

- **Setup Guide:** See `SETUP_GUIDE.md`
- **Environment Config:** See `ENVIRONMENT_CONFIG.md`
- **Project README:** See `README.md`
