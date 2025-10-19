# 🔮 Kaga Palmistry - Professional Palm Reading App

<div align="center">

**Master Palmist • Ancient Wisdom • Modern Technology**

A professional palmistry application powered by Google's Gemini AI, featuring detailed palm line analysis, personalized predictions, and interactive consultations with Kaga, your personal palm reading expert.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/kaga-palmistry)

[Live Demo](#) | [Documentation](DEPLOYMENT_GUIDE.md) | [Report Bug](#) | [Request Feature](#)

</div>

---

## ✨ Features

### 🖐️ **Advanced Palm Analysis**
- Real-time palm scanning with camera
- Automatic background removal for clearer readings
- Identification of 4 major palm lines:
  - ❤️ Heart Line (emotions & relationships)
  - 🧠 Head Line (intellect & decision-making)
  - 🌱 Life Line (vitality & life path)
  - ⭐ Fate Line (career & destiny)
- Interactive line visualization with detailed descriptions

### 📅 **Personalized Predictions**
- **Today**: Daily guidance based on your palm
- **Tomorrow**: What to expect and prepare for
- **This Week**: Key themes and opportunities
- **This Month**: Broader patterns and important guidance

### 💬 **Chat with Kaga**
- Direct consultation with AI palmistry expert
- Personalized responses based on your palm reading
- Natural, human-like conversation
- 40+ years of palmistry wisdom

### 🎨 **Professional Design**
- Beautiful mystical UI with gradient effects
- Smooth animations and transitions
- Responsive design for all devices
- Dark theme optimized for readability

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your API key:**
   - Open `.env.local` in the project root
   - Replace `your_gemini_api_key_here` with your actual Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Run the app:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Navigate to `http://localhost:3000`
   - Allow camera permissions when prompted

---

## 🎯 How It Works

1. **Welcome Screen**: Learn about Kaga and the palmistry process
2. **Palm Scan**: Position your palm and let the camera capture it
3. **Analysis**: AI identifies and analyzes your palm lines
4. **Predictions**: Receive personalized guidance for today, tomorrow, this week, and this month
5. **Chat**: Ask Kaga questions about your reading or life path

---

## 🛠️ Technology Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **AI**: Google Gemini 2.5 Flash
- **Styling**: Tailwind CSS
- **Fonts**: Cinzel (headings) + Lato (body)

---

## 📱 Camera Requirements

For best results:
- Use good lighting
- Keep your hand flat and steady
- Fill the guide with your palm
- Avoid cluttered backgrounds

---

## 🔒 Privacy & Security

- Images are processed securely through Google's Gemini API
- No images are stored permanently
- All processing happens in real-time
- Your privacy is our priority

---

## 🎨 Customization

The app uses a professional color scheme:
- **Primary**: Amber/Gold (#FBB F24)
- **Secondary**: Indigo/Purple (#4F46E5)
- **Background**: Deep space blues and blacks
- **Accents**: Mystical purples and golds

---

## 📄 Project Structure

```
├── components/
│   ├── WelcomeScreen.tsx      # Landing page
│   ├── PalmScanner.tsx        # Camera capture
│   ├── AnalysisScreen.tsx     # Palm line visualization
│   ├── PredictionScreen.tsx   # Horoscope display
│   └── ChatScreen.tsx         # Kaga chat interface
├── services/
│   └── geminiService.ts       # AI integration
├── App.tsx                     # Main app logic
├── constants.tsx               # Shared components
├── types.ts                    # TypeScript types
└── index.css                   # Custom styles

```

---

## 🤝 Support

For issues or questions:
1. Check that your Gemini API key is correctly set
2. Ensure camera permissions are granted
3. Verify you have a stable internet connection

---

## 📜 License

This project is for educational and entertainment purposes.

---

<div align="center">

**Made with ✨ by Kaga Palmistry**

*Your destiny awaits in the lines of your palm*

</div>
