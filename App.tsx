import React, { useState, useEffect, useRef } from 'react';
import StartOverlay from './components/StartOverlay';
import Header from './components/Header';
import StatusSticky from './components/StatusSticky';
import BlockCard from './components/BlockCard';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { WEEK_DATA, AUDIO_URLS } from './constants';
import { ScheduleBlock, TaskCompletionState } from './types';

// Declare confetti global
declare global {
  interface Window {
    confetti: any;
  }
}

const STORAGE_KEY_PREFIX = 'dexter_week_v2_';

function App() {
  const [started, setStarted] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | 'auto'>('auto');
  const [wentToSchool, setWentToSchool] = useState(true);
  
  const [activeSchedule, setActiveSchedule] = useState<ScheduleBlock[]>([]);
  const [taskCompletion, setTaskCompletion] = useState<TaskCompletionState>({});
  
  // State for active block logic
  const [currentBlockId, setCurrentBlockId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  
  // Refs for audio and state tracking to avoid closures in interval
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});
  const lastSpokenRef = useRef<string | null>(null);
  const fiveMinWarningRef = useRef<{ [key: string]: boolean }>({});

  // Initialize Storage Key
  const getStorageKey = () => `${STORAGE_KEY_PREFIX}${new Date().toLocaleDateString('en-GB')}`;

  // --- Audio Logic ---
  const playSound = (type: 'tick' | 'chime' | 'reward') => {
    if (audioRefs.current[type]) {
      audioRefs.current[type].currentTime = 0;
      audioRefs.current[type].play().catch(err => console.warn("Audio blocked:", err));
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel pending to avoid queue buildup
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v => v.name.includes('Google UK English Female')) || voices[0];
      if (preferred) u.voice = preferred;
      window.speechSynthesis.speak(u);
    }
  };

  // --- Initialization ---
  useEffect(() => {
    // Preload audio
    Object.entries(AUDIO_URLS).forEach(([key, url]) => {
      audioRefs.current[key] = new Audio(url);
    });

    // Load Tasks
    const saved = localStorage.getItem(getStorageKey());
    if (saved) {
      try {
        setTaskCompletion(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse task completion", e);
      }
    }

    // Timer Interval
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // --- Schedule Generation ---
  useEffect(() => {
    let day = selectedDay === 'auto' ? currentDate.getDay() : selectedDay;
    
    // Default to a weekend block if no data for the day
    if (!WEEK_DATA[day as number]) {
      const weekendBlock: ScheduleBlock = {
        id: 'weekend-1',
        start: [9, 0],
        end: [21, 0],
        title: 'Weekend / Day Off',
        type: 'info',
        icon: '🎉',
        html: '<p class="text-lg">Enjoy your free time!</p>'
      };
      setActiveSchedule([weekendBlock]);
      return;
    }

    // Generate Schedule and Apply Logic (e.g. School Attendance)
    const daySchedule = WEEK_DATA[day as number].map((block, index) => {
      const newBlock = { ...block, id: `d${day}-b${index}` };
      
      // LOGIC: If 'Gaming Time' and NOT went to school, start at 17:00 instead of 16:30
      if (newBlock.title === 'Gaming Time' && !wentToSchool) {
        newBlock.start = [17, 0];
      }
      
      return newBlock;
    });

    setActiveSchedule(daySchedule);
  }, [selectedDay, currentDate.getDay(), wentToSchool]); // Recalc on day or school state change

  // --- Active Block Monitor ---
  useEffect(() => {
    if (!started) return;

    const now = currentDate;
    const nowTime = now.getTime();
    let foundActive = null;

    activeSchedule.forEach(block => {
      const startTime = new Date(now).setHours(block.start[0], block.start[1], 0, 0);
      const endTime = new Date(now).setHours(block.end[0], block.end[1], 0, 0);

      if (nowTime >= startTime && nowTime < endTime) {
        foundActive = block;
        
        // Progress Calculation
        const total = endTime - startTime;
        const elapsed = nowTime - startTime;
        setProgress((elapsed / total) * 100);
        
        // Time Left
        const minsLeft = Math.floor((endTime - nowTime) / 60000);
        setTimeLeft(minsLeft);

        // 5 Min Warning Logic
        if (minsLeft === 5 && !fiveMinWarningRef.current[block.id]) {
          playSound('chime');
          const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
          // "Bing bong. The time is XX:XX. 5 minutes left for [Activity]"
          speak(`The time is ${timeStr}. 5 minutes left for ${block.title}`);
          fiveMinWarningRef.current[block.id] = true;
        }
      }
    });

    // Block Change Detection
    if (foundActive && foundActive.id !== lastSpokenRef.current) {
        // New block started
        playSound('chime');
        if (foundActive.kickoff) {
            setTimeout(() => speak(foundActive.kickoff!), 1000);
        }
        lastSpokenRef.current = foundActive.id;
        setCurrentBlockId(foundActive.id);
        
        // Scroll to view
        const el = document.getElementById(foundActive.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (!foundActive) {
        setCurrentBlockId(null);
    }

  }, [currentDate, activeSchedule, started]);

  // --- Handlers ---
  const handleStart = () => {
    setStarted(true);
    // Resume audio context
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (AC) new AC().resume();
    // Pre-init speech
    if (window.speechSynthesis) window.speechSynthesis.getVoices();
  };

  const handleTaskComplete = (id: string) => {
    const newState = { ...taskCompletion, [id]: true };
    setTaskCompletion(newState);
    localStorage.setItem(getStorageKey(), JSON.stringify(newState));
    
    playSound('tick');
    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    }
  };

  const handleReset = () => {
    if (confirm("Reset all task progress for today?")) {
      setTaskCompletion({});
      localStorage.removeItem(getStorageKey());
      window.location.reload();
    }
  };

  // --- Derived State for UI ---
  const currentBlock = activeSchedule.find(b => b.id === currentBlockId) || null;

  if (!started) return <StartOverlay onStart={handleStart} />;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 min-h-screen">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Header & Schedule */}
        <div className="lg:col-span-2 space-y-6">
          <Header currentDate={currentDate} />

          <StatusSticky 
            currentBlock={currentBlock} 
            progress={progress} 
            timeLeft={timeLeft} 
          />

          <div className="space-y-4 pb-12">
            {activeSchedule.map((block) => {
               // Determine state
               const startTime = new Date(currentDate).setHours(block.start[0], block.start[1], 0, 0);
               const endTime = new Date(currentDate).setHours(block.end[0], block.end[1], 0, 0);
               const nowTime = currentDate.getTime();

               const isActive = nowTime >= startTime && nowTime < endTime;
               const isPast = nowTime >= endTime;
               const isCompleted = !!taskCompletion[block.id];

               return (
                 <BlockCard 
                   key={block.id}
                   block={block}
                   isActive={isActive}
                   isCompleted={isCompleted}
                   isPast={isPast}
                   onComplete={handleTaskComplete}
                 />
               );
            })}
          </div>
        </div>

        {/* Right Col: Sidebar */}
        <div className="lg:col-span-1">
          <Sidebar 
            currentDate={currentDate}
            wentToSchool={wentToSchool}
            onWentToSchoolChange={setWentToSchool}
          />
        </div>
      </div>

      <Footer 
        day={selectedDay} 
        onDayChange={setSelectedDay}
        onReset={handleReset}
        onTestSound={() => {
          playSound('chime');
          const timeStr = currentDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
          speak(`The time is ${timeStr}. 5 minutes left.`);
        }}
      />
    </div>
  );
}

export default App;