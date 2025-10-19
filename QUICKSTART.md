# 🚀 Quick Start Guide

## Get Your Kaga Palmistry App Running in 3 Minutes

### Step 1: Get Your Gemini API Key (1 minute)
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key

### Step 2: Configure the App (30 seconds)
1. Open `.env.local` in your project root
2. Replace `your_gemini_api_key_here` with your actual API key:
   ```
   GEMINI_API_KEY=AIzaSy...your_actual_key_here
   ```
3. Save the file

### Step 3: Run the App (30 seconds)
```bash
npm run dev
```

### Step 4: Open in Browser (10 seconds)
Navigate to: **http://localhost:3000**

---

## 🎉 You're Ready!

The app is now running at http://localhost:3000

### First Time Using?

1. **Click "Begin Your Palm Reading"** on the welcome screen
2. **Allow camera access** when prompted by your browser
3. **Position your palm** within the guide on screen
4. **Hold steady** - the app will auto-capture in 3 seconds
5. **Explore your palm lines** by tapping each one
6. **View your predictions** for today, tomorrow, this week, and this month
7. **Chat with Kaga** for personalized guidance

---

## 💡 Tips for Best Results

### Camera Setup
- ✅ Use good lighting (natural light works best)
- ✅ Keep your hand flat and steady
- ✅ Fill the guide with your palm
- ✅ Avoid busy backgrounds

### Getting Better Readings
- 📱 Use a phone or tablet for easier palm positioning
- 💡 Bright, even lighting shows lines more clearly
- 🖐️ Relax your hand - tension can affect line visibility
- 🔄 If the reading isn't accurate, try retaking the photo

---

## 🆘 Troubleshooting

### Camera Not Working?
- Check browser permissions (usually in address bar)
- Try a different browser (Chrome/Edge work best)
- Ensure no other app is using the camera

### API Errors?
- Verify your API key is correct in `.env.local`
- Check you have internet connection
- Ensure your Gemini API key is active

### App Not Loading?
- Make sure you ran `npm install` first
- Check that port 3000 isn't already in use
- Try stopping and restarting with `npm run dev`

---

## 📱 Recommended Browsers

- ✅ Chrome (best)
- ✅ Edge
- ✅ Safari
- ⚠️ Firefox (camera may need extra permissions)

---

## 🎯 What to Expect

### Analysis Time
- Palm scan: Instant
- Background removal: 5-10 seconds
- Line analysis: 10-15 seconds
- Predictions: 5-10 seconds
- Chat responses: 2-5 seconds

### Accuracy
The AI provides interpretations based on traditional palmistry principles. Results are for entertainment and self-reflection purposes.

---

## 🔒 Privacy Note

- Images are processed through Google's Gemini API
- No images are stored permanently
- All processing happens in real-time
- Your data is secure

---

## 🎨 Enjoy Your Reading!

Kaga is ready to reveal the secrets in your palm. Your destiny awaits! 🔮

---

**Need Help?** Check the main README.md for detailed documentation.
