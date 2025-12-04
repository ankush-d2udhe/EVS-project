# Environment Configuration Guide

## Required Environment Variables

### 1. Supabase Configuration
```
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="your-publishable-anon-key"
VITE_SUPABASE_URL="https://your-project.supabase.co"
```
**Where to get:** https://supabase.com/dashboard/project/_/settings/api

### 2. OpenAI API Key (AI Chatbot)
```
VITE_OPENAI_API_KEY="sk-proj-..."
```
**Where to get:** https://platform.openai.com/api-keys
**Required for:** AI chatbot functionality
**Model used:** gpt-3.5-turbo (configurable)

### 3. Google Maps API Key
```
VITE_GOOGLE_MAPS_API_KEY="AIza..."
```
**Where to get:** https://console.cloud.google.com/google/maps-apis
**Required APIs to enable:**
- Maps JavaScript API
- Geocoding API
- Places API (optional, for location search)

## Port Configuration
- **Development:** 5173 (default Vite port)
- **Preview:** 4173
- **Production:** Configured by hosting provider

## Build & Run Commands

### Development
```bash
npm run dev
# Runs on http://localhost:5173
```

### Build for Production
```bash
npm run build
# Output: dist/ directory
```

### Preview Production Build
```bash
npm run preview
# Runs on http://localhost:4173
```

### Linting
```bash
npm run lint
```

## Deployment Steps

### Option 1: Lovable Platform (Recommended)
1. Visit https://lovable.dev/projects/2c5353ee-15c5-4889-8045-2416428f3889
2. Click Share → Publish
3. Add environment variables in project settings

### Option 2: Vercel
```bash
npm install -g vercel
vercel
```
Add environment variables in Vercel dashboard

### Option 3: Netlify
```bash
npm run build
# Deploy dist/ folder
```
Add environment variables in Netlify dashboard

### Option 4: Custom Server
```bash
npm run build
# Serve dist/ folder with any static file server
# Example: npx serve dist -p 3000
```

## Environment Variable Setup

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Fill in your API keys in `.env`

3. Never commit `.env` to version control (already in .gitignore)

## API Endpoints

### OpenAI API
- **Endpoint:** https://api.openai.com/v1/chat/completions
- **Method:** POST
- **Rate Limits:** Depends on your OpenAI plan

### Google Maps API
- **Maps JavaScript API:** Loaded via script tag
- **Geocoding API:** https://maps.googleapis.com/maps/api/geocode/json

### Supabase API
- **Base URL:** Your VITE_SUPABASE_URL
- **Authentication:** Handled by Supabase client

## Troubleshooting

### Chatbot not responding
- Verify VITE_OPENAI_API_KEY is set correctly
- Check OpenAI API quota and billing
- Check browser console for errors

### Map not loading
- Verify VITE_GOOGLE_MAPS_API_KEY is set correctly
- Ensure Maps JavaScript API is enabled in Google Cloud Console
- Check for billing enabled on Google Cloud project

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Clear cache: `rm -rf node_modules dist && npm install`
- Check Node.js version (18+ recommended)

## Security Notes

- All environment variables prefixed with `VITE_` are exposed to the client
- Never commit API keys to version control
- Use environment-specific keys (dev/staging/prod)
- Restrict API keys by domain/IP in provider dashboards
- Rotate keys regularly
