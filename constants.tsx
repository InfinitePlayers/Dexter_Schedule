import { DayData, ScheduleBlock } from './types';

export const AUDIO_URLS = {
  tick: "https://infiniteplayers.github.io/Lesson/back-tick-107822.mp3",
  chime: "https://infiniteplayers.github.io/Lesson/bingbong-42645.mp3",
  reward: "https://infiniteplayers.github.io/Lesson/string-ending-14456.mp3"
};

const COMMON_DESC = {
  core: `<ul class="list-decimal list-inside space-y-2 mb-4 text-gray-600"><li><b>Check Teams:</b> Look for assignments.</li><li><b>Fallback:</b> <a href="https://www.bbc.co.uk/bitesize/levels/z4l9kqt" target="_blank" class="text-blue-600 underline hover:text-blue-800">BBC Bitesize Year 8</a> (English/Science focus).</li></ul>`,
  maths: `<ul class="list-decimal list-inside space-y-2 mb-4 text-gray-600"><li><b>Check Teams:</b> Look for class work.</li><li><b>Fallback:</b> <a href="https://www.sparxmaths.com/" target="_blank" class="text-blue-600 underline hover:text-blue-800">Sparx Maths</a>.</li></ul>`,
  general: `<ul class="list-decimal list-inside space-y-2 mb-4 text-gray-600"><li><b>Check Teams:</b> See what the class is doing.</li><li><b>Fallback:</b> <a href="https://www.bbc.co.uk/bitesize/levels/z4l9kqt" target="_blank" class="text-blue-600 underline hover:text-blue-800">BBC Bitesize</a> (Select Topic).</li></ul>`
};

const EVENING_ROUTINE: Omit<ScheduleBlock, 'id'>[] = [
  { start: [16, 30], end: [17, 30], title: 'Gaming Time', type: 'reward', icon: '🎮', html: 'Reward for school attendance.' },
  { start: [17, 30], end: [18, 30], title: 'Free Time / Dinner', type: 'break', icon: '🍽️' },
  { start: [18, 30], end: [19, 30], title: 'NO DEVICES ZONE', type: 'device-free', icon: '📵', html: '<p class="text-rose-600 font-bold">No Internet. No Screens.</p>' },
  { start: [19, 30], end: [20, 45], title: 'Earning Time / Wind Down', type: 'info', icon: '💰', html: '<p>Discuss with Lisa & Ben.</p>' },
  { start: [20, 45], end: [21, 0], title: 'Teeth & Bed', type: 'info', icon: '🛏️', html: '<p>Phone downstairs. Goodnight.</p>' }
];

export const WEEK_DATA: DayData = {
  1: [
    { start: [8, 30], end: [9, 0], title: 'Tutor (School)', type: 'info', icon: '🏫', html: 'Mr J Kubik (H104)' },
    { start: [9, 0], end: [9, 50], title: 'Chemistry (School)', type: 'academic', icon: '🧪', html: 'Miss C Davidson (Lab 3)' },
    { start: [9, 50], end: [10, 0], title: 'Travel Home', type: 'travel', icon: '🚗', kickoff: "School done. Time to head home." },
    { start: [10, 0], end: [10, 45], title: 'Drama (Home)', type: 'academic', icon: '🎭', html: COMMON_DESC.general },
    { start: [10, 45], end: [11, 15], title: 'Morning Break', type: 'break', icon: '☕' },
    { start: [11, 15], end: [12, 5], title: 'Maths (Home)', type: 'academic', icon: '📐', html: COMMON_DESC.maths },
    { start: [12, 10], end: [13, 0], title: 'Integrated Learning (Home)', type: 'academic', icon: '💻', html: COMMON_DESC.general },
    { start: [13, 0], end: [14, 0], title: 'Lunch', type: 'break', icon: '🥪' },
    { start: [14, 0], end: [14, 15], title: 'Tutor PM', type: 'info', icon: '📝' },
    ...EVENING_ROUTINE
  ],
  2: [
    { start: [8, 30], end: [9, 0], title: 'Tutor (School)', type: 'info', icon: '🏫', html: 'Miss M Bourke' },
    { start: [9, 0], end: [9, 50], title: 'Maths (School)', type: 'academic', icon: '📐', html: 'Miss E Jenkinson (H102)' },
    { start: [9, 55], end: [10, 45], title: 'Art (School)', type: 'academic', icon: '🎨', html: 'Mrs K Wilson (Art Room)' },
    { start: [10, 45], end: [10, 55], title: 'Travel Home', type: 'travel', icon: '🚗', kickoff: "Period 2 done. Head home." },
    { start: [10, 55], end: [11, 15], title: 'Morning Break', type: 'break', icon: '☕' },
    { start: [11, 15], end: [12, 5], title: 'Core Skills (Home)', type: 'academic', icon: '📚', html: COMMON_DESC.core },
    { start: [12, 10], end: [13, 0], title: 'Integrated Learning (Home)', type: 'academic', icon: '💻', html: COMMON_DESC.general },
    { start: [13, 0], end: [14, 0], title: 'Lunch', type: 'break', icon: '🥪' },
    { start: [14, 0], end: [14, 15], title: 'Tutor PM', type: 'info', icon: '📝' },
    { start: [14, 15], end: [15, 5], title: 'PE (Exercise)', type: 'academic', icon: '🏃', html: 'Go for a walk or do a workout.' },
    { start: [15, 10], end: [16, 0], title: 'Biology (Home)', type: 'academic', icon: '🧬', html: COMMON_DESC.general },
    ...EVENING_ROUTINE
  ],
  3: [
    { start: [8, 30], end: [9, 0], title: 'Tutor (School)', type: 'info', icon: '🏫' },
    { start: [9, 0], end: [9, 50], title: 'Integrated Learning (School)', type: 'academic', icon: '💻', html: 'Mr H Hussain (BG01)' },
    { start: [9, 55], end: [10, 45], title: 'Core Skills (School)', type: 'academic', icon: '📚', html: 'Replaces Spanish. Focus on Maths/English.' },
    { start: [10, 45], end: [11, 15], title: 'Break (School)', type: 'break', icon: '🍎' },
    { start: [11, 15], end: [12, 5], title: 'Maths (School)', type: 'academic', icon: '📐', html: 'Miss E Jenkinson (H102)' },
    { start: [12, 5], end: [12, 15], title: 'Travel Home', type: 'travel', icon: '🚗', kickoff: "Period 3 done. Head home." },
    { start: [12, 15], end: [13, 0], title: 'Science (Home)', type: 'academic', icon: '🔬', html: COMMON_DESC.general },
    { start: [13, 0], end: [14, 0], title: 'Lunch', type: 'break', icon: '🥪' },
    { start: [14, 0], end: [14, 15], title: 'Tutor PM', type: 'info', icon: '📝' },
    { start: [14, 15], end: [15, 5], title: 'Geography (Home)', type: 'academic', icon: '🌍', html: COMMON_DESC.general },
    { start: [15, 10], end: [16, 0], title: 'Core Skills (Home)', type: 'academic', icon: '📚', html: `${COMMON_DESC.core} (Replacing French)` },
    ...EVENING_ROUTINE
  ],
  4: [
    { start: [8, 30], end: [9, 0], title: 'Tutor (School)', type: 'info', icon: '🏫', html: 'Mr J Kubik (H104)' },
    { start: [9, 0], end: [9, 50], title: 'Maths (School)', type: 'academic', icon: '📐', html: 'Miss E Jenkinson (H102)' },
    { start: [9, 55], end: [10, 45], title: 'Integrated Learning (School)', type: 'academic', icon: '💻', html: 'Mr H Hussain (BG01)' },
    { start: [10, 45], end: [11, 15], title: 'Break (School)', type: 'break', icon: '🍎' },
    { start: [11, 15], end: [12, 5], title: 'Integrated Learning (School)', type: 'academic', icon: '💻' },
    { start: [12, 10], end: [13, 0], title: 'DT (School)', type: 'academic', icon: '🔨', html: 'Mr I Gibb (DT Room)' },
    { start: [13, 0], end: [14, 0], title: 'Lunch (School)', type: 'break', icon: '🥪' },
    { start: [14, 0], end: [14, 15], title: 'Travel Home', type: 'travel', icon: '🚗', kickoff: "School day finished. Head home." },
    { start: [14, 15], end: [15, 5], title: 'Music (Home)', type: 'academic', icon: '🎵', html: COMMON_DESC.general },
    { start: [15, 10], end: [16, 0], title: 'Integrated Learning (Home)', type: 'academic', icon: '💻', html: COMMON_DESC.general },
    ...EVENING_ROUTINE
  ],
  5: [
    { start: [8, 30], end: [9, 0], title: 'Tutor (School)', type: 'info', icon: '🏫' },
    { start: [9, 0], end: [9, 50], title: 'Global Citizenship (School)', type: 'academic', icon: '🌍', html: 'Mrs K Wilson (B201)' },
    { start: [9, 55], end: [10, 45], title: 'Physics (School)', type: 'academic', icon: '⚛️', html: 'Miss E McGrath (Lab 3)' },
    { start: [10, 45], end: [11, 15], title: 'Break (School)', type: 'break', icon: '🍎' },
    { start: [11, 15], end: [12, 5], title: 'Computer Science (School)', type: 'academic', icon: '💻', html: 'Mr I Gibb (Comp Lab)' },
    { start: [12, 10], end: [13, 0], title: 'Geography (School)', type: 'academic', icon: '🌍', html: 'Mr J Harte (B102)' },
    { start: [13, 0], end: [14, 0], title: 'Lunch (School)', type: 'break', icon: '🥪' },
    { start: [14, 0], end: [14, 15], title: 'Travel Home', type: 'travel', icon: '🚗', kickoff: "School week done! Head home." },
    { start: [14, 15], end: [15, 5], title: 'Core Skills (Home)', type: 'academic', icon: '📚', html: `${COMMON_DESC.core} (Replacing Spanish)` },
    { start: [15, 10], end: [16, 0], title: 'Integrated Learning (Home)', type: 'academic', icon: '💻', html: COMMON_DESC.general },
    ...EVENING_ROUTINE
  ]
};