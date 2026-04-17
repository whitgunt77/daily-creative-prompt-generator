import { useEffect, useState } from 'react';
import CategorySelector from './components/CategorySelector';
import ChallengeHistory from './components/ChallengeHistory';
import ChallengeStats from './components/ChallengeStats';
import ChallengeTimer from './components/ChallengeTimer';
import DailyPrompt from './components/DailyPrompt';
import PromptCard from './components/PromptCard';
import SavedPrompts from './components/SavedPrompts';
import Toast from './components/Toast';
import VibeSelector from './components/VibeSelector';
import { prompts } from './data/prompts';
import { getDailyPrompt } from './utils/getDailyPrompt';
import { getRandomPrompt } from './utils/getRandomPrompt';
import { remixPrompt } from './utils/remixPrompt';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('design');
  const [selectedVibe, setSelectedVibe] = useState('All');
  const [currentPrompt, setCurrentPrompt] = useState(null);

  const [savedPrompts, setSavedPrompts] = useState(() => {
    const storedPrompts = localStorage.getItem('savedPrompts');

    if (!storedPrompts) return [];

    try {
      return JSON.parse(storedPrompts);
    } catch (error) {
      console.error('Failed to parse saved prompts from localStorage:', error);
      return [];
    }
  });

  const [toast, setToast] = useState({ message: '', type: 'info' });

  const [challengeTime, setChallengeTime] = useState(600);
  const [timeLeft, setTimeLeft] = useState(600);
  const [isChallengeActive, setIsChallengeActive] = useState(false);

  const [challengeStats, setChallengeStats] = useState(() => {
    const storedStats = localStorage.getItem('challengeStats');

    if (!storedStats) {
      return {
        completedTotal: 0,
        completedToday: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
      };
    }

    try {
      return JSON.parse(storedStats);
    } catch (error) {
      console.error('Failed to parse challenge stats:', error);
      return {
        completedTotal: 0,
        completedToday: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
      };
    }
  });

  const [challengeHistory, setChallengeHistory] = useState(() => {
    const storedHistory = localStorage.getItem('challengeHistory');

    if (!storedHistory) return [];

    try {
      return JSON.parse(storedHistory);
    } catch (error) {
      console.error('Failed to parse challenge history:', error);
      return [];
    }
  });

  const dailyPrompt = getDailyPrompt(prompts);

  const getTodayDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });

    setTimeout(() => {
      setToast({ message: '', type: 'info' });
    }, 2000);
  };

  useEffect(() => {
    localStorage.setItem('savedPrompts', JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  useEffect(() => {
    localStorage.setItem('challengeStats', JSON.stringify(challengeStats));
  }, [challengeStats]);

  useEffect(() => {
    localStorage.setItem('challengeHistory', JSON.stringify(challengeHistory));
  }, [challengeHistory]);

  useEffect(() => {
    const today = getTodayDateString();

    if (
      challengeStats.lastCompletedDate &&
      challengeStats.lastCompletedDate !== today &&
      challengeStats.completedToday !== 0
    ) {
      setChallengeStats((prevStats) => ({
        ...prevStats,
        completedToday: 0,
      }));
    }
  }, [challengeStats.completedToday, challengeStats.lastCompletedDate]);

  useEffect(() => {
    if (!isChallengeActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isChallengeActive, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && isChallengeActive) {
      setIsChallengeActive(false);
      showToast('Challenge complete!', 'success');

      const today = getTodayDateString();

      setChallengeStats((prevStats) => {
        let newStreak = 1;
        let newCompletedToday = prevStats.completedToday;

        if (prevStats.lastCompletedDate === today) {
          newCompletedToday = prevStats.completedToday + 1;
          newStreak = prevStats.currentStreak;
        } else {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayString = yesterday.toISOString().split('T')[0];

          newCompletedToday = 1;

          if (prevStats.lastCompletedDate === yesterdayString) {
            newStreak = prevStats.currentStreak + 1;
          } else {
            newStreak = 1;
          }
        }

        return {
          completedTotal: prevStats.completedTotal + 1,
          completedToday: newCompletedToday,
          currentStreak: newStreak,
          longestStreak: Math.max(prevStats.longestStreak, newStreak),
          lastCompletedDate: today,
        };
      });

      if (currentPrompt) {
        const historyEntry = {
          id: Date.now(),
          completedAt: new Date().toISOString(),
          promptText: currentPrompt.text,
          category: currentPrompt.category,
          difficulty: currentPrompt.difficulty,
          vibe: currentPrompt.vibe,
          duration: challengeTime,
        };

        setChallengeHistory((prevHistory) => [historyEntry, ...prevHistory].slice(0, 20));
      }
    }
  }, [timeLeft, isChallengeActive, challengeTime, currentPrompt]);

  const getFilteredPrompts = () => {
    let promptPool = [];

    if (selectedCategory === 'random') {
      promptPool = [
        ...prompts.design,
        ...prompts.coding,
        ...prompts.writing,
        ...prompts.content,
      ];
    } else {
      promptPool = prompts[selectedCategory];
    }

    if (selectedVibe === 'All') {
      return promptPool;
    }

    const filtered = promptPool.filter(
      (prompt) => prompt.vibe === selectedVibe
    );

    return filtered.length > 0 ? filtered : promptPool;
  };

  const handleGeneratePrompt = () => {
    const filteredPrompts = getFilteredPrompts();
    const randomPrompt = getRandomPrompt(filteredPrompts);
    setCurrentPrompt(randomPrompt);
  };

  const handleUseDailyPrompt = (prompt) => {
    setCurrentPrompt(prompt);
    showToast('Daily prompt loaded!', 'success');
  };

  const handleCopyPrompt = async () => {
    if (!currentPrompt) return;

    try {
      await navigator.clipboard.writeText(currentPrompt.text);
      showToast('Copied prompt!', 'success');
    } catch (error) {
      console.error(error);
      showToast('Copy failed.', 'error');
    }
  };

  const handleSavePrompt = () => {
    if (!currentPrompt) return;

    const alreadySaved = savedPrompts.some(
      (prompt) => prompt.id === currentPrompt.id
    );

    if (alreadySaved) {
      showToast('Prompt already saved.', 'info');
      return;
    }

    setSavedPrompts((prevPrompts) => [currentPrompt, ...prevPrompts]);
    showToast('Prompt saved!', 'success');
  };

  const handleRemovePrompt = (id) => {
    const updatedPrompts = savedPrompts.filter((prompt) => prompt.id !== id);
    setSavedPrompts(updatedPrompts);
    showToast('Prompt removed.', 'info');
  };

  const handleRemixPrompt = () => {
    if (!currentPrompt) {
      showToast('Generate a prompt first.', 'info');
      return;
    }

    const remixed = remixPrompt(currentPrompt);
    setCurrentPrompt(remixed);
    showToast('Prompt remixed!', 'success');
  };

  const handleSetChallengeTime = (seconds) => {
    setChallengeTime(seconds);
    setTimeLeft(seconds);
    setIsChallengeActive(false);
  };

  const handleStartChallenge = () => {
    if (!currentPrompt) {
      showToast('Generate a prompt first.', 'info');
      return;
    }

    setTimeLeft(challengeTime);
    setIsChallengeActive(true);
    showToast('Challenge started!', 'success');
  };

  const handleResetChallenge = () => {
    setIsChallengeActive(false);
    setTimeLeft(challengeTime);
    showToast('Challenge reset.', 'info');
  };

  const handleClearSavedPrompts = () => {
    const confirmed = window.confirm(
      'Are you sure you want to clear all saved prompts?'
    );

    if (!confirmed) return;

    setSavedPrompts([]);
    showToast('All saved prompts cleared.', 'info');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fce7f3,#ede9fe_35%,#dbeafe_70%,#f8fafc_100%)] px-4 py-10">
      <div className="pointer-events-none absolute -left-20px -top-20px h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-15px top-40 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20px left-1/3 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl" />

      <Toast message={toast.message} type={toast.type} />

      <div className="relative mx-auto max-w-6xl">
        <header className="mb-10 text-center">
          <p className="mb-4 inline-block rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm font-medium text-purple-700 shadow-sm">
            Daily inspiration for your creative brain
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Daily Creative Prompt Generator ✨
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-700 md:text-lg">
            Pick a category, match the vibe, generate a fresh idea, and turn
            blank-page panic into something surprisingly cute and productive.
          </p>
        </header>

        <DailyPrompt
          prompt={dailyPrompt}
          onUsePrompt={handleUseDailyPrompt}
        />

        <section className="mb-8 rounded-[28px] border border-white/50 bg-white/75 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
          <CategorySelector
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <VibeSelector
            selectedVibe={selectedVibe}
            setSelectedVibe={setSelectedVibe}
          />

          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              onClick={handleGeneratePrompt}
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-slate-800"
            >
              Generate Prompt
            </button>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <PromptCard
              prompt={currentPrompt}
              onCopy={handleCopyPrompt}
              onSave={handleSavePrompt}
              onRemix={handleRemixPrompt}
            />

            <ChallengeTimer
              challengeTime={challengeTime}
              timeLeft={timeLeft}
              isChallengeActive={isChallengeActive}
              onSetChallengeTime={handleSetChallengeTime}
              onStartChallenge={handleStartChallenge}
              onResetChallenge={handleResetChallenge}
            />

            <ChallengeStats stats={challengeStats} />
            <ChallengeHistory history={challengeHistory} />
          </div>

          <SavedPrompts
            savedPrompts={savedPrompts}
            onRemove={handleRemovePrompt}
            onClearAll={handleClearSavedPrompts}
          />
        </div>
      </div>
    </div>
  );
}

export default App;