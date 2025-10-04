# Founder's AI Ally 🚀

An AI-powered web application designed to help startup founders evaluate their business ideas by checking for alignment with specific investment fields and providing actionable improvements.

## Features ✨

- **Two-Column Layout**: Clean, professional interface with input section and analysis display
- **Business Idea Analysis**: Comprehensive evaluation powered by Google Gemini AI
- **Real-Time Market Data**: Uses Google Search grounding for up-to-date investment trends
- **Visual Scoring**: Alignment score displayed with an animated progress bar
- **Detailed Feedback**: Includes strengths, weaknesses, actionable suggestions, and investor fit analysis
- **Industry Autocomplete**: Quick selection from common startup fields (AI/ML, FinTech, SaaS, etc.)
- **Beautiful UI/UX**: Modern design with Tailwind CSS and smooth animations

## Technology Stack 🛠️

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS 3
- **Build Tool**: Vite 5
- **AI Model**: Google Gemini 2.0 Flash (with Google Search grounding)
- **API**: Native Fetch API

## Prerequisites 📋

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- A Google Gemini API key

## Installation 🔧

1. **Clone or download the repository**
   ```bash
   cd /Users/amanmall/Downloads/Gaandiva_assisnment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**
   
   Create a `.env` file in the root directory:
   ```bash
   cp env.example .env
   ```
   
   Then edit `.env` and add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

   **How to get a Gemini API key:**
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key and paste it in your `.env` file

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will open in your browser at `http://localhost:3000`

## Usage Guide 📖

1. **Fill in Your Startup Details**:
   - **Project Title**: Enter your startup name (optional)
   - **Business Idea Pitch**: Describe your business idea in detail (required)
   - **Target Industry**: Select or type your industry (required)
   - **Target Investors**: List any VCs or angel investors you're targeting (optional)

2. **Click "Analyze My Idea"**:
   - The AI will process your information
   - This typically takes 5-15 seconds

3. **Review Your Analysis**:
   - **Alignment Score**: See how well your idea fits the target industry (0-100)
   - **Executive Summary**: Get a quick overview of the AI's assessment
   - **Strengths & Weaknesses**: Understand what works and what needs improvement
   - **Actionable Suggestions**: Receive specific steps to improve your idea
   - **Investor Fit**: Learn which investors might be interested

## Project Structure 📁

```
Gaandiva_assisnment/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── .gitignore          # Git ignore rules
├── env.example         # Example environment variables
└── README.md           # This file
```

## Build for Production 🏗️

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## API Configuration 🔌

The application uses the Gemini API with the following configuration:

- **Model**: `gemini-2.0-flash-exp`
- **Google Search Grounding**: Enabled for real-time market data
- **System Instruction**: Configured as "VC-GPT" persona
- **Temperature**: 0.7 (balanced creativity and consistency)
- **Max Output Tokens**: 2048

## Customization 🎨

### Changing the AI Model

Edit the API endpoint in `src/App.jsx`:

```javascript
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
  // ... rest of the configuration
);
```

### Modifying Industry Options

Update the `industryOptions` array in `src/App.jsx`:

```javascript
const industryOptions = [
  'AI/ML', 'FinTech', 'SaaS', 'Deep Tech', 'Biotech',
  // Add your custom industries here
];
```

### Customizing Colors

Edit the theme colors in `tailwind.config.js`:

```javascript
extend: {
  colors: {
    primary: {
      // Modify these color values
    },
  },
}
```

## Troubleshooting 🔍

### API Key Issues

If you see "Gemini API key not found" error:
- Ensure your `.env` file exists in the root directory
- Verify the key is named `VITE_GEMINI_API_KEY`
- Restart the development server after adding the key

### CORS Errors

The Gemini API should work from localhost. If you encounter CORS issues:
- Check your API key is valid
- Ensure you're using the correct API endpoint
- Verify your network/firewall isn't blocking the request

### Build Errors

If you encounter build errors:
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf .vite
npm run dev
```

## Security Notes 🔒

- Never commit your `.env` file to version control
- The API key is exposed in the frontend - for production, consider using a backend proxy
- Rate limiting may apply based on your Gemini API plan

## Future Enhancements 💡

Potential features to add:
- User authentication and saved analyses
- PDF export of analysis results
- Comparison tool for multiple ideas
- Historical tracking of idea iterations
- Integration with pitch deck templates
- Competitive analysis features

## Contributing 🤝

This is a demonstration project. Feel free to fork and customize for your needs!

## License 📄

This project is open source and available for educational and commercial use.

## Support 📧

For questions or issues:
1. Check the troubleshooting section above
2. Review the [Gemini API documentation](https://ai.google.dev/docs)
3. Ensure all dependencies are correctly installed

## Acknowledgments 🙏

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [Google Gemini AI](https://deepmind.google/technologies/gemini/)
- Bundled with [Vite](https://vitejs.dev/)

---

**Made with ❤️ for startup founders everywhere**

