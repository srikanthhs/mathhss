#!/bin/bash

echo "🚀 MathVision AI - Quick Setup Script"
echo "======================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Initialize project
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

# Check if Firebase config exists
if [ ! -f "firebase-config.js" ]; then
    echo "⚠️  Firebase config not found. Creating template..."
    cat > firebase-config.js << 'EOF'
// Firebase Configuration Template
// Replace with your actual Firebase project credentials

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
EOF
    echo "✅ Template firebase-config.js created"
    echo "   Please update it with your Firebase credentials"
fi

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Update firebase-config.js with your Firebase credentials"
echo "2. Run 'npm run dev' to start development server"
echo "3. Open http://localhost:5173 in your browser"
echo ""
echo "For deployment:"
echo "- Run 'npm run build' to create production build"
echo "- See DEPLOYMENT_GUIDE.md for detailed instructions"
echo ""
echo "Demo accounts:"
echo "- Student: student@example.com (any password)"
echo "- Admin: admin@example.com (any password)"
echo ""
echo "Happy coding! 🚀"
