import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  ListTodo, 
  Type, 
  GraduationCap, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Trophy,
  ArrowRight,
  Info,
  Lightbulb,
  X,
  Target,
  Compass,
  ArrowLeft,
  ShieldCheck,
  Star
} from 'lucide-react';
import { MODULES, Module } from './data';

type AppState = 'landing' | 'module-list' | 'module-detail' | 'teacher';

export default function App() {
  const [state, setState] = useState<AppState>('landing');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  const activeModule = MODULES.find(m => m.id === activeModuleId);

  const completeModule = (id: string) => {
    if (!completedModules.includes(id)) {
      setCompletedModules([...completedModules, id]);
      setScore(prev => prev + 100);
    }
    setState('module-list');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setState('landing')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Compass size={24} />
            </div>
            <div>
              <h1 className="font-black text-lg leading-tight text-slate-900 uppercase">Навігатор</h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Безпечне Майбутнє</p>
            </div>
          </div>
          
          <div className="flex gap-4 items-center">
             <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-xl border border-yellow-100 font-black shadow-sm">
              <Trophy size={18} />
              <span>{score}</span>
            </div>
            <button 
              onClick={() => setState('teacher')}
              className="hidden md:flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold text-sm transition-colors"
            >
              <GraduationCap size={20} /> Урок
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-8">
        <AnimatePresence mode="wait">
          {state === 'landing' && (
            <LandingScreen onStart={() => setState('module-list')} />
          )}

          {state === 'module-list' && (
            <ModuleList 
              completed={completedModules} 
              onSelect={(id) => { setActiveModuleId(id); setState('module-detail'); }} 
            />
          )}

          {state === 'module-detail' && activeModule && (
            <ModuleDetail 
              module={activeModule} 
              onBack={() => setState('module-list')} 
              onComplete={() => completeModule(activeModule.id)}
              addPoints={(p) => setScore(s => s + p)}
            />
          )}

          {state === 'teacher' && (
            <TeacherGuide onBack={() => setState('landing')} />
          )}
        </AnimatePresence>
      </main>

      {/* Footer hint */}
      {state === 'module-list' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-900 text-indigo-100 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-float border border-white/10">
          <ShieldCheck size={20} className="text-emerald-400" />
          <span className="text-xs font-black uppercase tracking-wider">Пройди всі блоки, щоб отримати статус "Майстер безпеки"</span>
        </div>
      )}
    </div>
  );
}

function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
      className="text-center space-y-8 py-12 md:py-20"
    >
      <div className="inline-block p-4 bg-indigo-50 rounded-3xl animate-float mb-4">
        <Target size={64} className="text-indigo-600" />
      </div>
      <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] italic">
        БУДУЙ СВОЄ <br /> <span className="text-indigo-600">МАЙБУТНЄ</span> ВЖЕ ЗАРАЗ
      </h2>
      <p className="max-w-xl mx-auto text-slate-500 text-xl font-medium leading-relaxed">
        Ти — капітан свого життя. Дізнайся, як планування та знання професій роблять твій шлях безпечним та успішним.
      </p>
      <button 
        onClick={onStart}
        className="bg-indigo-600 hover:bg-slate-900 text-white px-12 py-5 rounded-[2rem] text-xl font-black shadow-xl shadow-indigo-200 transition-all active:scale-95 flex items-center gap-4 mx-auto group"
      >
        РОЗПОЧАТИ КВЕСТ
        <ArrowRight className="group-hover:translate-x-2 transition-transform" />
      </button>
    </motion.div>
  );
}

function ModuleList({ completed, onSelect }: { completed: string[], onSelect: (id: string) => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-indigo-600 font-black text-xs uppercase tracking-widest">Прогрес місій</span>
          <h2 className="text-4xl font-black text-slate-900 mt-1">Обери свій маршрут</h2>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-500">
          Завершено: {completed.length} / {MODULES.length}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MODULES.map((m, idx) => (
          <button 
            key={m.id}
            onClick={() => onSelect(m.id)}
            className={`text-left p-8 rounded-[2.5rem] border-2 transition-all relative group overflow-hidden ${completed.includes(m.id) ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-100 hover:border-indigo-600 shadow-sm hover:shadow-xl'}`}
          >
            {completed.includes(m.id) && (
              <div className="absolute top-6 right-6 text-emerald-500"><CheckCircle2 size={32} /></div>
            )}
            <div className={`w-14 h-14 ${m.color} text-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg`}>
              {m.icon}
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight uppercase tracking-tight">{idx + 1}. {m.title}</h3>
            <p className="text-slate-500 text-xs font-medium line-clamp-2">{m.theory[0]}</p>
            <div className="mt-6 flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-wider group-hover:gap-4 transition-all">
              Перейти до блоку <ChevronRight size={14} />
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function ModuleDetail({ module, onBack, onComplete, addPoints }: { module: Module, onBack: () => void, onComplete: () => void, addPoints: (p: number) => void }) {
  const [activeSlide, setActiveSlide] = useState(0); 

  const slides = [
    ...module.theory.map((_, i) => ({ type: 'theory', icon: <BookOpen />, title: `Теорія ${i + 1}`, index: i })),
    { type: 'glossary', icon: <Type />, title: 'Словник' },
    ...module.cases.map((_, i) => ({ type: 'case', icon: <Lightbulb />, title: `Кейс ${i + 1}`, index: i })),
    { type: 'quiz', icon: <Target />, title: 'Перевірка' }
  ];

  const currentSlide = slides[activeSlide];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-all">
        <ArrowLeft size={18} /> До списку місій
      </button>

      {/* Progress Steps */}
      <div className="flex gap-1">
        {slides.map((s, i) => (
          <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i <= activeSlide ? 'bg-indigo-600' : 'bg-slate-200'}`} />
        ))}
      </div>

      <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-slate-100 relative min-h-[500px] flex flex-col">
        <AnimatePresence mode="wait">
          {currentSlide.type === 'theory' && (
            <motion.div key={`theory-${currentSlide.index}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-6 flex-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600"><BookOpen size={32} /></div>
                <div>
                  <div className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em]">Знання - Сила</div>
                  <h3 className="text-3xl font-black leading-tight uppercase tracking-tighter">Теоретичний блок {currentSlide.index! + 1}</h3>
                </div>
              </div>
              <div className="bg-indigo-50/50 p-8 rounded-[2.5rem] border border-indigo-100">
                <p className="text-2xl text-slate-700 leading-relaxed font-bold italic">
                   "{module.theory[currentSlide.index!]}"
                </p>
              </div>
            </motion.div>
          )}

          {currentSlide.type === 'glossary' && (
            <motion.div key="glossary" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-6 flex-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-amber-50 rounded-2xl text-amber-600"><Type size={32} /></div>
                <div>
                  <div className="text-[10px] font-black uppercase text-amber-400 tracking-[0.2em]">Словник Успіху</div>
                  <h3 className="text-3xl font-black leading-tight uppercase tracking-tighter">Важливі терміни</h3>
                </div>
              </div>
              <div className="grid gap-4">
                {module.glossary.map((g, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-amber-200 transition-colors">
                    <div className="font-black text-amber-600 text-lg mb-2 uppercase tracking-wide">{g.term}</div>
                    <div className="text-slate-600 font-medium leading-relaxed">{g.definition}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {currentSlide.type === 'case' && (
            <motion.div key={`case-${currentSlide.index}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-8 flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-600"><Lightbulb size={32} /></div>
                <div>
                  <div className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.2em]">Практичний Кейс</div>
                  <h3 className="text-3xl font-black leading-tight uppercase tracking-tighter">{module.cases[currentSlide.index!].title}</h3>
                </div>
              </div>
              <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                <div className="text-emerald-400 font-black text-[10px] uppercase tracking-widest mb-4">Сценарій:</div>
                <p className="text-xl font-medium italic opacity-90 leading-relaxed">"{module.cases[currentSlide.index!].scenario}"</p>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="text-emerald-400 font-black text-[10px] uppercase tracking-widest mb-3">Завдання:</div>
                  <p className="text-2xl font-black leading-tight italic uppercase tracking-tighter text-indigo-400">"{module.cases[currentSlide.index!].task}"</p>
                </div>
              </div>
              <DetailsReveal label="Переглянути правильне рішення" content={module.cases[currentSlide.index!].solution} onReveal={() => addPoints(40)} />
            </motion.div>
          )}

          {currentSlide.type === 'quiz' && (
            <motion.div key="quiz" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-8 text-center flex-1">
              <div className="bg-indigo-50 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto text-indigo-600 mb-6 animate-float rotate-6 shadow-xl shadow-indigo-100">
                <Target size={48} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter italic">Фінальний Бос Блоку</h3>
              <div className="space-y-12">
                {module.quiz.map((q, i) => (
                  <QuizBlock key={i} quiz={q} onCorrect={() => { addPoints(60); }} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-between items-center bg-slate-50 -mx-8 -mb-8 p-6 md:px-12 md:py-8 border-t border-slate-100 rounded-b-[3rem]">
          <div className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Місія: {activeSlide + 1} / {slides.length}</div>
          <div className="flex gap-4">
             {activeSlide > 0 && (
               <button onClick={() => setActiveSlide(activeSlide - 1)} className="px-6 py-3 rounded-2xl font-black bg-white border border-slate-200 text-slate-500 uppercase text-xs tracking-widest hover:bg-slate-100 transition-colors">Назад</button>
             )}
             {activeSlide < slides.length - 1 ? (
               <button 
                onClick={() => setActiveSlide(activeSlide + 1)}
                className="bg-indigo-600 hover:bg-slate-900 text-white px-10 py-4 rounded-2xl font-black transition-all flex items-center gap-2 uppercase text-xs tracking-widest shadow-lg shadow-indigo-100"
               >
                 Далі <ChevronRight size={18} />
               </button>
             ) : (
               <button 
                onClick={onComplete}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl font-black transition-all flex items-center gap-2 shadow-xl shadow-emerald-100 uppercase text-xs tracking-widest"
               >
                 ЗАВЕРШИТИ МІСІЮ <Star size={18} />
               </button>
             )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DetailsReveal({ label, content, onReveal }: { label: string; content: string; onReveal: () => void }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="space-y-4">
      <button 
        onClick={() => { setRevealed(!revealed); if(!revealed) onReveal(); }}
        className="text-indigo-600 font-extrabold flex items-center gap-2 hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all"
      >
        {revealed ? 'Приховати відповідь' : label} <ChevronRight className={revealed ? 'rotate-90' : ''} />
      </button>
      <AnimatePresence>
        {revealed && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="bg-emerald-50 p-8 rounded-[2rem] border border-emerald-100 text-emerald-900 font-bold text-xl leading-relaxed italic">
               "{content}"
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QuizBlock({ quiz, onCorrect }: { quiz: Module['quiz'][0], onCorrect: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const isCorrect = selected === quiz.correct;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <p className="text-2xl font-black leading-tight text-slate-800">{quiz.q}</p>
      <div className="grid gap-3">
        {quiz.options.map((opt, i) => (
          <button 
            key={i}
            onClick={() => { setSelected(i); if(i === quiz.correct) onCorrect(); }}
            disabled={selected !== null}
            className={`p-6 rounded-2xl border-2 font-bold text-lg transition-all ${selected === null ? 'border-slate-100 hover:border-indigo-600 hover:bg-indigo-50' : i === quiz.correct ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : i === selected ? 'border-rose-100 bg-rose-50 opacity-100 grayscale-0' : 'opacity-40 grayscale'}`}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-xl font-black italic uppercase">
          {isCorrect ? '✨ Блискуче! +60 б. ✨' : '🤔 Спробуємо наступного разу!'}
        </motion.div>
      )}
    </div>
  );
}

function TeacherGuide({ onBack }: { onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold"><ArrowLeft size={18} /> Назад</button>
      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
        <h2 className="text-4xl font-black mb-8 flex items-center gap-4 text-slate-900 uppercase tracking-tighter">
          <GraduationCap size={48} className="text-indigo-600" /> Сценарій Уроку
        </h2>
        <div className="space-y-12">
          <TeacherStep step="1" time="5 хв" title="Навігація та Мотивація" desc="Учитель запускає додаток на екрані. Учні бачать Лендінг. Головне питання: Чому майбутнє — це безпека?" />
          <TeacherStep step="2" time="15 хв" title="Проходження Блоків" desc="Учні діляться на малі групи. Кожна група обирає один з модулів (Навчання, Типи професій, Формула). Виконують теорію та глосарій." />
          <TeacherStep step="3" time="15 хв" title="Батл Кейсів" desc="Групи презентують рішення своїх кейсів. Клас голосує за найлогічнішу відповідь." />
          <TeacherStep step="4" time="10 хв" title="Рефлексія" desc="Виконання фінальних квізів. Хто зібрав найбільше балів — отримує статус 'Золотий Навігатор'." />
        </div>
      </div>
    </motion.div>
  );
}

function TeacherStep({ step, title, desc, time }: { step: string; title: string; desc: string; time: string }) {
  return (
    <div className="flex gap-6 items-start">
      <div className="w-16 h-16 bg-slate-900 text-white rounded-3xl flex items-center justify-center text-2xl font-black flex-shrink-0 shadow-lg shadow-slate-200">{step}</div>
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-2xl font-black text-slate-900">{title}</h3>
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg text-xs font-black uppercase">{time}</span>
        </div>
        <p className="text-slate-500 font-medium text-lg leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
