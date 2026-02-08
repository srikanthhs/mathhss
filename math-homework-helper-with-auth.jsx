import React, { useState, useEffect } from 'react';
import { Camera, Upload, TrendingUp, CheckCircle, Clock, Brain, ChevronRight, Sparkles, Award, Target, Star, BookOpen, Flame, BookmarkPlus, Bookmark, Moon, Sun, BarChart3, Lightbulb, LogOut, Users, Shield, Eye, Download, Share2 } from 'lucide-react';

export default function MathHomeworkHelper() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: '', password: '', name: '' });
  const [isSignup, setIsSignup] = useState(false);
  
  const [problems, setProblems] = useState([]);
  const [currentProblem, setCurrentProblem] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [view, setView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const [studyStreak, setStudyStreak] = useState({ current: 0, best: 0, lastStudyDate: null });
  const [quizState, setQuizState] = useState({
    currentQuestion: 0,
    answers: [],
    score: 0,
    completed: false,
    startTime: null
  });
  const [quizHistory, setQuizHistory] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allUsersData, setAllUsersData] = useState([]);

  const nmmsMathQuestions = [
    {
      id: 1,
      category: 'கணிதம் (Mathematics)',
      topic: 'Area & Perimeter',
      difficulty: 'எளிது',
      question: 'ஒரு செவ்வகத்தின் நீளம் 15 செ.மீ மற்றும் அகலம் 10 செ.மீ எனில், அதன் பரப்பளவு என்ன?',
      options: ['150 சதுர செ.மீ', '125 சதுர செ.மீ', '175 சதுர செ.மீ', '200 சதுர செ.மீ'],
      correct: 0,
      explanation: 'செவ்வகத்தின் பரப்பளவு = நீளம் × அகலம் = 15 × 10 = 150 சதுர செ.மீ'
    },
    {
      id: 2,
      category: 'கணிதம் (Mathematics)',
      topic: 'Percentages',
      difficulty: 'நடுத்தர',
      question: 'ஒரு எண்ணின் 25% என்பது 50 எனில், அந்த எண் என்ன?',
      options: ['150', '200', '250', '300'],
      correct: 1,
      explanation: 'x இன் 25% = 50 → (25/100) × x = 50 → x = 50 × 4 = 200'
    },
    {
      id: 3,
      category: 'மனத் திறன் (Mental Ability)',
      topic: 'Number Series',
      difficulty: 'எளிது',
      question: 'தொடர்: 2, 4, 6, 8, ___ அடுத்த எண் என்ன?',
      options: ['9', '10', '11', '12'],
      correct: 1,
      explanation: 'இது இரட்டை எண்களின் தொடர். ஒவ்வொன்றும் 2 அதிகரிக்கிறது, எனவே 8 + 2 = 10'
    },
    {
      id: 4,
      category: 'கணிதம் (Mathematics)',
      topic: 'Geometry',
      difficulty: 'நடுத்தர',
      question: 'ஒரு முக்கோணத்தின் இரண்டு கோணங்கள் 60° மற்றும் 70° எனில், மூன்றாவது கோணம் என்ன?',
      options: ['40°', '50°', '60°', '70°'],
      correct: 1,
      explanation: 'முக்கோணத்தின் மூன்று கோணங்களின் கூட்டுத்தொகை = 180° → மூன்றாவது கோணம் = 180° - (60° + 70°) = 50°'
    },
    {
      id: 5,
      category: 'மனத் திறன் (Mental Ability)',
      topic: 'Analogies',
      difficulty: 'எளிது',
      question: 'உறவுமுறை: தந்தை : மகன் :: தாய் : ?',
      options: ['சகோதரி', 'மகள்', 'சகோதரன்', 'பாட்டி'],
      correct: 1,
      explanation: 'தந்தைக்கு மகன் என்பது போல், தாய்க்கு மகள் உறவு'
    },
    {
      id: 6,
      category: 'கணிதம் (Mathematics)',
      topic: 'Profit & Loss',
      difficulty: 'கடினம்',
      question: 'ஒரு கடைக்காரர் ஒரு பொருளை ₹120க்கு வாங்கி, 25% லாபத்தில் விற்றால் விற்பனை விலை என்ன?',
      options: ['₹135', '₹145', '₹150', '₹160'],
      correct: 2,
      explanation: 'லாபம் = 120 இன் 25% = 30 → விற்பனை விலை = 120 + 30 = ₹150'
    },
    {
      id: 7,
      category: 'கணிதம் (Mathematics)',
      topic: 'LCM & GCD',
      difficulty: 'நடுத்தர',
      question: '12 மற்றும் 18 இன் மீச்சிறு பொது மடங்கு (LCM) என்ன?',
      options: ['24', '36', '48', '72'],
      correct: 1,
      explanation: '12 = 2² × 3, 18 = 2 × 3² → LCM = 2² × 3² = 4 × 9 = 36'
    },
    {
      id: 8,
      category: 'மனத் திறன் (Mental Ability)',
      topic: 'Classification',
      difficulty: 'நடுத்தர',
      question: 'வகைப்பாடு: CAT, DOG, COW, ?',
      options: ['BIRD', 'FISH', 'PIG', 'LION'],
      correct: 2,
      explanation: 'அனைத்தும் பண்ணை விலங்குகள். PIG (பன்றி) என்பது மற்ற பண்ணை விலங்கு'
    },
    {
      id: 9,
      category: 'கணிதம் (Mathematics)',
      topic: 'Speed & Distance',
      difficulty: 'கடினம்',
      question: 'ஒரு ரயில் 72 கி.மீ/மணி வேகத்தில் செல்கிறது. அதன் வேகம் மீ/வி இல் என்ன?',
      options: ['15 மீ/வி', '20 மீ/வி', '25 மீ/வி', '30 மீ/வி'],
      correct: 1,
      explanation: '72 கி.மீ/மணி = 72 × (1000/3600) = 72 × (5/18) = 20 மீ/வி'
    },
    {
      id: 10,
      category: 'கணிதம் (Mathematics)',
      topic: 'Geometry',
      difficulty: 'எளிது',
      question: 'ஒரு வட்டத்தின் விட்டம் 14 செ.மீ எனில், அதன் ஆரம் என்ன?',
      options: ['5 செ.மீ', '6 செ.மீ', '7 செ.மீ', '8 செ.மீ'],
      correct: 2,
      explanation: 'ஆரம் = விட்டம் ÷ 2 = 14 ÷ 2 = 7 செ.மீ'
    },
    {
      id: 11,
      category: 'மனத் திறன் (Mental Ability)',
      topic: 'Coding-Decoding',
      difficulty: 'நடுத்தர',
      question: 'குறியீடு: BOOK என்பது 5 எண்களால் குறிக்கப்பட்டால் BOOK = 2-15-15-11, அதே போல் PAGE = ?',
      options: ['16-1-7-5', '15-2-6-4', '17-3-8-6', '14-1-5-3'],
      correct: 0,
      explanation: 'ஒவ்வொரு எழுத்தும் அதன் அகர வரிசை எண்ணாகும்: P=16, A=1, G=7, E=5'
    },
    {
      id: 12,
      category: 'கணிதம் (Mathematics)',
      topic: 'Fractions',
      difficulty: 'நடுத்தர',
      question: '0.75 என்பதை பின்னமாக மாற்றினால்?',
      options: ['3/4', '2/3', '3/5', '4/5'],
      correct: 0,
      explanation: '0.75 = 75/100 = 3/4 (எண்ணும் வகுப்பையும் 25 ஆல் வகுத்தல்)'
    },
    {
      id: 13,
      category: 'மனத் திறன் (Mental Ability)',
      topic: 'Number Series',
      difficulty: 'கடினம்',
      question: 'தொடர்: 1, 4, 9, 16, 25, ___ அடுத்த எண் என்ன?',
      options: ['30', '32', '36', '40'],
      correct: 2,
      explanation: 'இது வர்க்க எண்களின் தொடர்: 1², 2², 3², 4², 5², 6² = 36'
    },
    {
      id: 14,
      category: 'கணிதம் (Mathematics)',
      topic: 'Percentages',
      difficulty: 'கடினம்',
      question: 'ஒரு வகுப்பில் 40 மாணவர்கள் உள்ளனர். அவர்களில் 60% ஆண்கள் எனில், பெண்கள் எத்தனை பேர்?',
      options: ['14', '16', '18', '20'],
      correct: 1,
      explanation: 'ஆண்கள் = 40 இன் 60% = 24 → பெண்கள் = 40 - 24 = 16'
    },
    {
      id: 15,
      category: 'மனத் திறன் (Mental Ability)',
      topic: 'Analogies',
      difficulty: 'எளிது',
      question: 'உறவுமுறை: புத்தகம் : வாசிக்க :: உணவு : ?',
      options: ['சமைக்க', 'சாப்பிட', 'வாங்க', 'விற்க'],
      correct: 1,
      explanation: 'புத்தகத்தை வாசிப்பது போல், உணவை சாப்பிடுகிறோம்'
    }
  ];

  // Simulate authentication (In production, use Firebase Auth)
  const handleLogin = async () => {
    if (!loginForm.email || !loginForm.password) {
      alert('Please enter email and password');
      return;
    }

    // Demo login - In production, validate against Firebase
    const userId = loginForm.email.replace(/[^a-zA-Z0-9]/g, '_');
    const isAdminUser = loginForm.email.includes('admin');
    
    const userData = {
      id: userId,
      email: loginForm.email,
      name: loginForm.name || loginForm.email.split('@')[0],
      isAdmin: isAdminUser,
      createdAt: new Date().toISOString()
    };

    setUser(userData);
    setIsAdmin(isAdminUser);
    setShowLogin(false);

    // Save user to shared storage
    try {
      const usersResult = await window.storage.get('all_users', true);
      const allUsersArray = usersResult?.value ? JSON.parse(usersResult.value) : [];
      
      const existingUserIndex = allUsersArray.findIndex(u => u.id === userId);
      if (existingUserIndex >= 0) {
        allUsersArray[existingUserIndex] = userData;
      } else {
        allUsersArray.push(userData);
      }
      
      await window.storage.set('all_users', JSON.stringify(allUsersArray), true);
      setAllUsers(allUsersArray);
    } catch (error) {
      console.error('Error saving user:', error);
    }

    loadUserData(userId);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    setShowLogin(true);
    setProblems([]);
    setQuizHistory([]);
    setBookmarks([]);
    setView('dashboard');
  };

  const loadUserData = async (userId) => {
    try {
      const [problemsResult, quizResult, bookmarksResult, streakResult, darkModeResult] = await Promise.all([
        window.storage.get(`user_${userId}_problems`),
        window.storage.get(`user_${userId}_quiz`),
        window.storage.get(`user_${userId}_bookmarks`),
        window.storage.get(`user_${userId}_streak`),
        window.storage.get(`user_${userId}_darkmode`)
      ]);

      if (problemsResult?.value) setProblems(JSON.parse(problemsResult.value));
      if (quizResult?.value) setQuizHistory(JSON.parse(quizResult.value));
      if (bookmarksResult?.value) setBookmarks(JSON.parse(bookmarksResult.value));
      if (streakResult?.value) setStudyStreak(JSON.parse(streakResult.value));
      if (darkModeResult?.value) setDarkMode(JSON.parse(darkModeResult.value));
    } catch (error) {
      console.log('Loading user data...');
    }
  };

  // Load all users data for admin
  useEffect(() => {
    const loadAllUsersData = async () => {
      if (!isAdmin) return;
      
      try {
        const usersResult = await window.storage.get('all_users', true);
        if (!usersResult?.value) return;
        
        const users = JSON.parse(usersResult.value);
        setAllUsers(users);

        const usersDataPromises = users.map(async (u) => {
          const [problems, quizzes, streak] = await Promise.all([
            window.storage.get(`user_${u.id}_problems`),
            window.storage.get(`user_${u.id}_quiz`),
            window.storage.get(`user_${u.id}_streak`)
          ]);

          return {
            ...u,
            problemsCount: problems?.value ? JSON.parse(problems.value).length : 0,
            quizzesCount: quizzes?.value ? JSON.parse(quizzes.value).length : 0,
            avgScore: quizzes?.value 
              ? Math.round(JSON.parse(quizzes.value).reduce((sum, q) => sum + q.percentage, 0) / JSON.parse(quizzes.value).length) 
              : 0,
            streak: streak?.value ? JSON.parse(streak.value).current : 0
          };
        });

        const usersData = await Promise.all(usersDataPromises);
        setAllUsersData(usersData);
      } catch (error) {
        console.error('Error loading users data:', error);
      }
    };

    loadAllUsersData();
  }, [isAdmin, view]);

  useEffect(() => {
    const updateStreak = async () => {
      if (!user) return;
      
      const today = new Date().toDateString();
      const lastStudy = studyStreak.lastStudyDate;

      if (lastStudy !== today && (problems.length > 0 || quizHistory.length > 0)) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const wasYesterday = lastStudy === yesterday.toDateString();

        const newStreak = {
          current: wasYesterday ? studyStreak.current + 1 : 1,
          best: Math.max(studyStreak.best, wasYesterday ? studyStreak.current + 1 : 1),
          lastStudyDate: today
        };

        setStudyStreak(newStreak);
        await window.storage.set(`user_${user.id}_streak`, JSON.stringify(newStreak));
      }
    };
    updateStreak();
  }, [problems.length, quizHistory.length, user]);

  const saveProblems = async (updatedProblems) => {
    if (!user) return;
    try {
      await window.storage.set(`user_${user.id}_problems`, JSON.stringify(updatedProblems));
      setProblems(updatedProblems);
    } catch (error) {
      console.error('Error saving:', error);
    }
  };

  const saveQuizHistory = async (history) => {
    if (!user) return;
    try {
      await window.storage.set(`user_${user.id}_quiz`, JSON.stringify(history));
      setQuizHistory(history);
    } catch (error) {
      console.error('Error saving quiz history:', error);
    }
  };

  const toggleBookmark = async (problemId) => {
    if (!user) return;
    const newBookmarks = bookmarks.includes(problemId)
      ? bookmarks.filter(id => id !== problemId)
      : [...bookmarks, problemId];
    
    setBookmarks(newBookmarks);
    await window.storage.set(`user_${user.id}_bookmarks`, JSON.stringify(newBookmarks));
  };

  const toggleDarkMode = async () => {
    if (!user) return;
    const newMode = !darkMode;
    setDarkMode(newMode);
    await window.storage.set(`user_${user.id}_darkmode`, JSON.stringify(newMode));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAnalyzing(true);
    setView('solve');

    try {
      const base64Data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const mediaType = file.type || 'image/jpeg';

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: {
                    type: 'base64',
                    media_type: mediaType,
                    data: base64Data
                  }
                },
                {
                  type: 'text',
                  text: 'Analyze this math problem. First, identify the problem clearly. Then provide a detailed step-by-step solution in Tamil if the problem is in Tamil, otherwise in English. Format your response as: Problem: [state the problem], Solution: [step-by-step solution], Answer: [final answer]'
                }
              ]
            }
          ]
        })
      });

      const data = await response.json();
      const solution = data.content.find(c => c.type === 'text')?.text || 'Unable to analyze';

      const newProblem = {
        id: Date.now(),
        image: `data:${mediaType};base64,${base64Data}`,
        solution,
        timestamp: new Date().toISOString(),
        solved: true,
        userId: user.id
      };

      setCurrentProblem(newProblem);
      const updatedProblems = [newProblem, ...problems];
      await saveProblems(updatedProblems);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to analyze image. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const startQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      answers: [],
      score: 0,
      completed: false,
      startTime: Date.now()
    });
  };

  const handleQuizAnswer = (answerIndex) => {
    const currentQ = nmmsMathQuestions[quizState.currentQuestion];
    const isCorrect = answerIndex === currentQ.correct;
    
    const newAnswers = [...quizState.answers, {
      questionId: currentQ.id,
      selected: answerIndex,
      correct: currentQ.correct,
      isCorrect,
      topic: currentQ.topic
    }];

    const newScore = quizState.score + (isCorrect ? 1 : 0);

    if (quizState.currentQuestion < nmmsMathQuestions.length - 1) {
      setQuizState({
        ...quizState,
        currentQuestion: quizState.currentQuestion + 1,
        answers: newAnswers,
        score: newScore
      });
    } else {
      const endTime = Date.now();
      const timeTaken = Math.floor((endTime - quizState.startTime) / 1000);
      
      const quizResult = {
        id: Date.now(),
        date: new Date().toISOString(),
        score: newScore,
        total: nmmsMathQuestions.length,
        percentage: Math.round((newScore / nmmsMathQuestions.length) * 100),
        timeTaken,
        answers: newAnswers,
        userId: user.id
      };

      const updatedHistory = [quizResult, ...quizHistory];
      saveQuizHistory(updatedHistory);

      setQuizState({
        ...quizState,
        answers: newAnswers,
        score: newScore,
        completed: true
      });
    }
  };

  const getTopicPerformance = () => {
    const topicStats = {};
    
    quizHistory.forEach(quiz => {
      quiz.answers.forEach(answer => {
        if (!topicStats[answer.topic]) {
          topicStats[answer.topic] = { correct: 0, total: 0 };
        }
        topicStats[answer.topic].total += 1;
        if (answer.isCorrect) {
          topicStats[answer.topic].correct += 1;
        }
      });
    });

    return Object.entries(topicStats)
      .map(([topic, stats]) => ({
        topic,
        accuracy: Math.round((stats.correct / stats.total) * 100),
        total: stats.total
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
  };

  const exportUserData = () => {
    const data = {
      user,
      problems,
      quizHistory,
      bookmarks,
      studyStreak
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mathvision-data-${user.name}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const stats = {
    total: problems.length,
    today: problems.filter(p => {
      const problemDate = new Date(p.timestamp).toDateString();
      const today = new Date().toDateString();
      return problemDate === today;
    }).length,
    thisWeek: problems.filter(p => {
      const problemDate = new Date(p.timestamp);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return problemDate >= weekAgo;
    }).length,
    quizzesCompleted: quizHistory.length,
    averageQuizScore: quizHistory.length > 0 
      ? Math.round(quizHistory.reduce((sum, q) => sum + q.percentage, 0) / quizHistory.length)
      : 0,
    bookmarkedCount: bookmarks.length
  };

  const topicPerformance = getTopicPerformance();
  const weakTopics = topicPerformance.filter(t => t.accuracy < 60);
  const strongTopics = topicPerformance.filter(t => t.accuracy >= 80);

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-300' : 'text-gray-600';
  const borderColor = darkMode ? 'border-gray-700' : 'border-purple-200';

  // Login Screen
  if (showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-8">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');
          * { font-family: 'Inter', sans-serif; }
          h1, h2, h3 { font-family: 'Poppins', sans-serif; }
        `}</style>
        
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Brain className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">MathVision AI</h1>
            <p className="text-gray-600">உங்கள் AI கணித துணை</p>
          </div>

          <div className="space-y-4">
            {isSignup && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={loginForm.name}
                  onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                  placeholder="Enter your name"
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                placeholder="student@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                placeholder="Enter password"
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              {isSignup ? 'Sign Up' : 'Login'}
            </button>

            <button
              onClick={() => setIsSignup(!isSignup)}
              className="w-full text-purple-600 py-2 rounded-xl font-semibold hover:bg-purple-50 transition-all"
            >
              {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-800 font-semibold mb-2">Demo Accounts:</p>
            <p className="text-xs text-blue-700">👨‍🎓 Student: student@example.com</p>
            <p className="text-xs text-blue-700">👨‍💼 Admin: admin@example.com</p>
            <p className="text-xs text-gray-600 mt-2">Password: any password</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap');
        * { font-family: 'Inter', 'Noto Sans Tamil', sans-serif; }
        h1, h2, h3, .stat-number { font-family: 'Poppins', 'Noto Sans Tamil', sans-serif; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes flame-flicker { 0%, 100% { transform: scale(1) rotate(0deg); } 25% { transform: scale(1.1) rotate(-5deg); } 75% { transform: scale(1.05) rotate(5deg); } }
        .animate-slide-up { animation: slideUp 0.6s ease-out; }
        .float-animation { animation: float 3s ease-in-out infinite; }
        .flame-animation { animation: flame-flicker 2s ease-in-out infinite; }
        .stat-card {
          background: ${darkMode ? 'linear-gradient(135deg, rgba(55,65,81,0.9), rgba(31,41,55,0.6))' : 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.6))'};
          backdrop-filter: blur(10px);
        }
      `}</style>

      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6 shadow-2xl">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-2xl float-animation">
                <Brain className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">MathVision AI</h1>
                <p className="text-purple-100 text-sm">Welcome, {user?.name}! {isAdmin && '👨‍💼 Admin'}</p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              {user && (
                <button
                  onClick={exportUserData}
                  className="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-all"
                  title="Export Data"
                >
                  <Download className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={toggleDarkMode}
                className="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-all"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={() => setView('dashboard')} className={`px-4 py-2 rounded-xl font-semibold transition-all ${view === 'dashboard' ? 'bg-white text-purple-600' : 'bg-white/20'}`}>
                Dashboard
              </button>
              <button onClick={() => setView('solve')} className={`px-4 py-2 rounded-xl font-semibold transition-all ${view === 'solve' ? 'bg-white text-purple-600' : 'bg-white/20'}`}>
                Solve
              </button>
              <button onClick={() => setView('quiz')} className={`px-4 py-2 rounded-xl font-semibold transition-all ${view === 'quiz' ? 'bg-white text-purple-600' : 'bg-white/20'}`}>
                Quiz
              </button>
              {isAdmin && (
                <button onClick={() => setView('admin')} className={`px-4 py-2 rounded-xl font-semibold transition-all ${view === 'admin' ? 'bg-white text-purple-600' : 'bg-white/20'}`}>
                  <Users className="w-5 h-5" />
                </button>
              )}
              <button onClick={handleLogout} className="p-3 bg-red-500/80 hover:bg-red-600 rounded-xl transition-all">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {view === 'admin' && isAdmin ? (
          <div className="animate-slide-up">
            <div className={`${cardBg} rounded-2xl shadow-xl p-8`}>
              <h2 className={`text-3xl font-bold ${textPrimary} mb-6 flex items-center gap-3`}>
                <Shield className="w-8 h-8 text-purple-600" />
                Administrator Dashboard
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="stat-card p-6 rounded-2xl shadow-lg">
                  <div className="text-sm text-gray-500 uppercase mb-2">Total Users</div>
                  <div className={`text-4xl font-bold ${textPrimary}`}>{allUsers.length}</div>
                </div>
                <div className="stat-card p-6 rounded-2xl shadow-lg">
                  <div className="text-sm text-gray-500 uppercase mb-2">Total Problems</div>
                  <div className={`text-4xl font-bold ${textPrimary}`}>
                    {allUsersData.reduce((sum, u) => sum + u.problemsCount, 0)}
                  </div>
                </div>
                <div className="stat-card p-6 rounded-2xl shadow-lg">
                  <div className="text-sm text-gray-500 uppercase mb-2">Total Quizzes</div>
                  <div className={`text-4xl font-bold ${textPrimary}`}>
                    {allUsersData.reduce((sum, u) => sum + u.quizzesCount, 0)}
                  </div>
                </div>
                <div className="stat-card p-6 rounded-2xl shadow-lg">
                  <div className="text-sm text-gray-500 uppercase mb-2">Avg Score</div>
                  <div className={`text-4xl font-bold ${textPrimary}`}>
                    {allUsersData.length > 0
                      ? Math.round(allUsersData.reduce((sum, u) => sum + u.avgScore, 0) / allUsersData.length)
                      : 0}%
                  </div>
                </div>
              </div>

              <h3 className={`text-2xl font-bold ${textPrimary} mb-4`}>All Students</h3>
              <div className="space-y-3">
                {allUsersData.map((userData) => (
                  <div key={userData.id} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} border-2 ${borderColor}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                          {userData.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 className={`font-bold ${textPrimary} text-lg`}>{userData.name}</h4>
                          <p className={`text-sm ${textSecondary}`}>{userData.email}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-6 text-center">
                        <div>
                          <div className={`text-2xl font-bold ${textPrimary}`}>{userData.problemsCount}</div>
                          <div className="text-xs text-gray-500">Problems</div>
                        </div>
                        <div>
                          <div className={`text-2xl font-bold ${textPrimary}`}>{userData.quizzesCount}</div>
                          <div className="text-xs text-gray-500">Quizzes</div>
                        </div>
                        <div>
                          <div className={`text-2xl font-bold ${textPrimary}`}>{userData.avgScore}%</div>
                          <div className="text-xs text-gray-500">Avg Score</div>
                        </div>
                        <div>
                          <div className={`text-2xl font-bold ${textPrimary}`}>{userData.streak}</div>
                          <div className="text-xs text-gray-500">Streak</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : view === 'dashboard' ? (
          <div className="animate-slide-up">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="stat-card p-6 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-xl flame-animation">
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className={`stat-number text-4xl font-bold ${textPrimary} mb-1`}>{studyStreak.current}</div>
                <p className={`${textSecondary} font-medium text-sm`}>Day Streak</p>
              </div>
              <div className="stat-card p-6 rounded-2xl shadow-lg">
                <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-3 rounded-xl mb-3">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div className={`stat-number text-4xl font-bold ${textPrimary} mb-1`}>{stats.today}</div>
                <p className={`${textSecondary} font-medium`}>Today</p>
              </div>
              <div className="stat-card p-6 rounded-2xl shadow-lg">
                <div className="bg-gradient-to-br from-blue-400 to-indigo-500 p-3 rounded-xl mb-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className={`stat-number text-4xl font-bold ${textPrimary} mb-1`}>{stats.thisWeek}</div>
                <p className={`${textSecondary} font-medium`}>This Week</p>
              </div>
              <div className="stat-card p-6 rounded-2xl shadow-lg">
                <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-3 rounded-xl mb-3">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className={`stat-number text-4xl font-bold ${textPrimary} mb-1`}>{stats.averageQuizScore}%</div>
                <p className={`${textSecondary} font-medium`}>Avg Score</p>
              </div>
              <div className="stat-card p-6 rounded-2xl shadow-lg">
                <div className="bg-gradient-to-br from-pink-400 to-rose-500 p-3 rounded-xl mb-3">
                  <Bookmark className="w-6 h-6 text-white" />
                </div>
                <div className={`stat-number text-4xl font-bold ${textPrimary} mb-1`}>{stats.bookmarkedCount}</div>
                <p className={`${textSecondary} font-medium`}>Bookmarks</p>
              </div>
            </div>

            {problems.length === 0 ? (
              <div className={`${cardBg} rounded-2xl shadow-xl p-12 text-center`}>
                <Brain className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-400 mb-4">Welcome to MathVision AI!</h3>
                <p className={`${textSecondary} mb-6`}>Start your learning journey by solving your first problem or taking a quiz</p>
                <div className="flex gap-4 justify-center">
                  <button onClick={() => setView('solve')} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold">
                    Solve Problem
                  </button>
                  <button onClick={() => setView('quiz')} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold">
                    Take Quiz
                  </button>
                </div>
              </div>
            ) : (
              <div className={`${cardBg} rounded-2xl shadow-xl p-8`}>
                <h2 className={`text-2xl font-bold ${textPrimary} mb-4`}>Recent Problems</h2>
                <div className="space-y-3">
                  {problems.slice(0, 5).map((problem, index) => (
                    <div key={problem.id} className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} cursor-pointer hover:shadow-lg transition-all`} onClick={() => { setCurrentProblem(problem); setView('solve'); }}>
                      <div className="flex items-center gap-3">
                        <img src={problem.image} alt="Math problem" className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <div className={`font-semibold ${textPrimary}`}>Problem #{problems.length - index}</div>
                          <p className={`text-sm ${textSecondary}`}>{new Date(problem.timestamp).toLocaleDateString()}</p>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); toggleBookmark(problem.id); }}>
                          {bookmarks.includes(problem.id) ? <Bookmark className="w-5 h-5 text-pink-500 fill-pink-500" /> : <BookmarkPlus className="w-5 h-5 text-gray-400" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : view === 'solve' ? (
          <div className="animate-slide-up">
            <div className={`${cardBg} rounded-2xl shadow-xl p-8 mb-8`}>
              <h2 className={`text-2xl font-bold ${textPrimary} mb-4`}>Solve New Problem</h2>
              <label className="block">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={analyzing} />
                <div className={`border-4 border-dashed ${borderColor} rounded-xl p-12 text-center cursor-pointer ${darkMode ? 'bg-gray-700' : 'bg-purple-50'}`}>
                  {analyzing ? (
                    <>
                      <Brain className="w-16 h-16 text-purple-600 mx-auto mb-3 animate-pulse" />
                      <h3 className={`text-xl font-bold ${textPrimary}`}>Analyzing...</h3>
                    </>
                  ) : (
                    <>
                      <Upload className="w-16 h-16 text-purple-600 mx-auto mb-3" />
                      <h3 className={`text-xl font-bold ${textPrimary}`}>Upload Math Problem</h3>
                      <p className={textSecondary}>Click to upload image</p>
                    </>
                  )}
                </div>
              </label>
            </div>

            {currentProblem && (
              <div className={`${cardBg} rounded-2xl shadow-xl p-8`}>
                <div className="flex justify-between mb-4">
                  <h2 className={`text-2xl font-bold ${textPrimary}`}>Solution</h2>
                  <button onClick={() => toggleBookmark(currentProblem.id)}>
                    {bookmarks.includes(currentProblem.id) ? <Bookmark className="w-6 h-6 text-pink-500 fill-pink-500" /> : <BookmarkPlus className="w-6 h-6 text-gray-400" />}
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <img src={currentProblem.image} alt="Problem" className="w-full rounded-xl border-4 border-purple-200" />
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-purple-50'}`}>
                    <pre className={`whitespace-pre-wrap ${textPrimary} leading-relaxed`}>{currentProblem.solution}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="animate-slide-up">
            {!quizState.completed && quizState.currentQuestion === 0 && quizState.answers.length === 0 ? (
              <div className={`${cardBg} rounded-2xl shadow-xl p-12 text-center`}>
                <BookOpen className="w-20 h-20 text-purple-600 mx-auto mb-4" />
                <h2 className={`text-3xl font-bold ${textPrimary} mb-4`}>NMMS Quiz</h2>
                <p className={`${textSecondary} mb-8`}>{nmmsMathQuestions.length} Questions in Tamil</p>
                <button onClick={startQuiz} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-5 rounded-xl text-xl font-semibold">
                  Start Quiz
                </button>
              </div>
            ) : !quizState.completed ? (
              <div className={`${cardBg} rounded-2xl shadow-xl p-8`}>
                <div className="flex justify-between mb-6">
                  <div className="text-3xl font-bold text-purple-600">{quizState.currentQuestion + 1} / {nmmsMathQuestions.length}</div>
                  <div className="text-3xl font-bold text-green-600">{quizState.score}</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all" style={{ width: `${(quizState.currentQuestion / nmmsMathQuestions.length) * 100}%` }}></div>
                </div>
                <h3 className={`text-2xl font-bold ${textPrimary} mb-6`}>{nmmsMathQuestions[quizState.currentQuestion].question}</h3>
                <div className="space-y-3">
                  {nmmsMathQuestions[quizState.currentQuestion].options.map((option, index) => (
                    <button key={index} onClick={() => handleQuizAnswer(index)} className={`w-full p-5 text-left rounded-xl font-medium border-2 ${borderColor} ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} hover:border-purple-400 transition-all`}>
                      <span className="inline-block w-8 h-8 bg-purple-600 text-white rounded-full text-center leading-8 mr-3 font-bold">{String.fromCharCode(65 + index)}</span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className={`${cardBg} rounded-2xl shadow-xl p-12 text-center`}>
                <Award className="w-24 h-24 text-green-500 mx-auto mb-4" />
                <h2 className={`text-4xl font-bold ${textPrimary} mb-4`}>Quiz Complete!</h2>
                <div className="text-6xl font-bold text-purple-600 mb-6">{Math.round((quizState.score / nmmsMathQuestions.length) * 100)}%</div>
                <p className={`text-2xl ${textPrimary} mb-8`}>{quizState.score} / {nmmsMathQuestions.length} Correct</p>
                <div className="flex gap-4 justify-center">
                  <button onClick={startQuiz} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold">Try Again</button>
                  <button onClick={() => setView('dashboard')} className="bg-gray-200 text-gray-800 px-8 py-4 rounded-xl font-semibold">Dashboard</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
