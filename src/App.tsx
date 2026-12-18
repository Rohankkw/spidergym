import React, { useEffect, useState } from 'react';
import { Menu, Pause, Play, RotateCcw, X, ArrowUpRight, Check } from 'lucide-react';
import { SevenSegment } from './components/SevenSegment';
import { HeroShowcase } from './components/HeroShowcase';
import {
  COACHES,
  MEMBERSHIPS,
  PROGRAM_TRACKS,
  TIMER_PRESETS,
  TRAINING_BLOCKS,
} from './data/gymData';

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive scoreboard timer state (signature Interval Scoreboard interaction)
  const [presetId, setPresetId] = useState(TIMER_PRESETS[0].id);
  const activePreset = TIMER_PRESETS.find((p) => p.id === presetId) ?? TIMER_PRESETS[0];
  const [secondsLeft, setSecondsLeft] = useState(activePreset.seconds);
  const [timerRunning, setTimerRunning] = useState(false);

  // Trial booking state (containerless inline drawer/section)
  const [selectedBlockId, setSelectedBlockId] = useState(TRAINING_BLOCKS[0].id);
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const handleSelectPreset = (nextId: string) => {
    const found = TIMER_PRESETS.find((p) => p.id === nextId);
    if (!found) return;
    setTimerRunning(false);
    setPresetId(found.id);
    setSecondsLeft(found.seconds);
  };

  const handleBookClick = (blockId?: string) => {
    if (blockId) {
      setSelectedBlockId(blockId);
      setBookingConfirmed(null);
    }
    const el = document.getElementById('trial');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = visitorName.trim();
    const trimmedEmail = visitorEmail.trim();
    if (!trimmedName || !trimmedEmail.includes('@')) {
      setBookingError('Enter your name and a valid email address to reserve a trial block.');
      return;
    }
    setBookingError(null);
    const chosen = TRAINING_BLOCKS.find((b) => b.id === selectedBlockId) ?? TRAINING_BLOCKS[0];
    setBookingConfirmed(
      `Trial reserved for ${trimmedName} — ${chosen.time} ${chosen.title} with ${chosen.coach}.`
    );
    setVisitorName('');
    setVisitorEmail('');
  };

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F5F5F3]">
      {/* Matte Scoreboard Top Bar */}
      <header className="sticky top-0 z-40 bg-[#090A0C]/95 backdrop-blur-xs border-b border-white/10">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-[28px] font-bold tracking-[0.06em] text-white leading-none"
          >
            SPIDER GYM
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[12px] font-medium tracking-[0.16em] text-[#A1A3A8] uppercase"
          >
            <a href="#training" className="hover:text-white transition-colors">
              Training
            </a>
            <a href="#timers" className="hover:text-white transition-colors">
              Timers
            </a>
            <a href="#coaching" className="hover:text-white transition-colors">
              Coaching
            </a>
            <a href="#membership" className="hover:text-white transition-colors">
              Membership
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleBookClick()}
              className="hidden sm:inline-flex items-center gap-2.5 border border-white/25 bg-[#0C0D10] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-white uppercase hover:border-white/55 hover:bg-[#14161B] transition-colors cursor-pointer"
            >
              <Play className="h-3 w-3 text-white" strokeWidth={1.5} />
              Book a Free Trial
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center p-2 text-white border border-white/15 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-white/10 bg-[#090A0C] px-6 py-4 flex flex-col gap-3 text-[13px] tracking-[0.14em] uppercase"
          >
            <a href="#training" onClick={() => setMobileMenuOpen(false)} className="py-1 text-[#A1A3A8] hover:text-white">
              Training
            </a>
            <a href="#timers" onClick={() => setMobileMenuOpen(false)} className="py-1 text-[#A1A3A8] hover:text-white">
              Timers
            </a>
            <a href="#coaching" onClick={() => setMobileMenuOpen(false)} className="py-1 text-[#A1A3A8] hover:text-white">
              Coaching
            </a>
            <a href="#membership" onClick={() => setMobileMenuOpen(false)} className="py-1 text-[#A1A3A8] hover:text-white">
              Membership
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleBookClick();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#D8310D] px-4 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 text-white" strokeWidth={1.5} />
              Book a Free Trial
            </button>
          </nav>
        )}
      </header>

      {/* 4-Slide Solid Signal-Orange Poster Hero (Auto-fades every 10s, Buttons + Swipe) */}
      <main id="top">
        <HeroShowcase onBookTrial={() => handleBookClick()} />

        {/* Lower Fold Band: Container-Free Daily Training Blocks Timetable */}
        <section className="bg-[#090A0C] border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8 pt-6 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-4">
              <h2 className="text-[12px] font-medium tracking-[0.18em] text-[#E5E6EA] uppercase">
                Daily Training Blocks
              </h2>
              <span className="text-[11px] font-mono-tabular text-[#8D919A] uppercase">
                Click a block to reserve your trial
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/10">
              {TRAINING_BLOCKS.map((block, index) => {
                const isRed = block.tone === 'red';
                const ledColor = isRed ? '#F44335' : '#F7B016';
                const ghostColor = isRed
                  ? 'rgba(244, 67, 53, 0.14)'
                  : 'rgba(247, 176, 22, 0.14)';
                const isSelected = selectedBlockId === block.id;

                return (
                  <button
                    key={block.id}
                    type="button"
                    onClick={() => handleBookClick(block.id)}
                    className={`group text-left py-5 px-4 transition-colors cursor-pointer ${
                      index > 0 ? 'lg:border-l border-white/10' : ''
                    } border-b lg:border-b-0 border-white/10 hover:bg-[#0E1014] ${
                      isSelected ? 'border-t-2 border-t-[#E83812]' : ''
                    }`}
                  >
                    <div className="flex justify-start lg:justify-center">
                      <SevenSegment
                        value={block.time}
                        ghostMask={block.ghostMask}
                        color={ledColor}
                        ghostColor={ghostColor}
                        sizeClass="text-[42px] sm:text-[46px]"
                        label={`${block.time} ${block.title}`}
                      />
                    </div>
                    <div className="mt-3 lg:text-center">
                      <div className="text-[14px] font-semibold tracking-[0.06em] text-white uppercase group-hover:text-[#F7B016] transition-colors">
                        {block.title}
                      </div>
                      <div className="mt-0.5 font-mono-tabular text-[11px] tracking-[0.14em] text-[#9A9EA7] uppercase">
                        {block.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Scoreboard Clock Band (Signature World Interaction — Zero Card Boxes) */}
        <section id="timers" className="bg-[#090A0C] border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[44px] sm:text-[52px] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white">
                LIVE FLOOR SCOREBOARD
              </h2>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-[#A1A3A8]">
                Every strength bay and conditioning lane runs off one synchronized eight-cell gym clock. Test the exact work-rest intervals our coaches run on the floor.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {TIMER_PRESETS.map((preset) => {
                  const active = preset.id === presetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`px-3.5 py-2 text-[11px] font-mono-tabular tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D8310D] bg-[#D8310D] text-white'
                          : 'border-white/20 text-[#A1A3A8] hover:border-white/45 hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12">
              <div>
                <SevenSegment
                  value={formatClock(secondsLeft)}
                  ghostMask="88:88"
                  color={timerRunning ? '#F7B016' : '#F44335'}
                  ghostColor="rgba(244, 67, 53, 0.14)"
                  sizeClass="text-[64px] sm:text-[84px]"
                  blinkColon={timerRunning && secondsLeft % 2 === 1}
                  phosphor
                  label={`Interval clock ${formatClock(secondsLeft)}`}
                />
                <p className="mt-3 max-w-[42ch] text-[13px] text-[#A1A3A8]">
                  {activePreset.note}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#111317] px-4 py-3 text-[12px] font-medium tracking-[0.14em] text-white uppercase hover:border-white/60 transition-colors cursor-pointer"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="h-4 w-4" strokeWidth={1.5} />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" strokeWidth={1.5} />
                      Start Clock
                    </>
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Reset interval timer"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(activePreset.seconds);
                  }}
                  className="inline-flex items-center justify-center border border-white/20 p-3 text-[#A1A3A8] hover:text-white hover:border-white/45 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Container-Free Training Programs Index */}
        <section id="training" className="bg-[#090A0C] border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
              <h2 className="font-display text-[44px] sm:text-[52px] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white">
                PROGRAMMING TRACKS
              </h2>
              <p className="max-w-[44ch] text-[14px] text-[#A1A3A8]">
                Four structured training systems sharing one progressive calendar. No random workouts, no overcrowded circuit stations.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {PROGRAM_TRACKS.map((track) => (
                <div
                  key={track.code}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 md:gap-6"
                >
                  <h3 className="md:col-span-4 text-[18px] font-semibold tracking-[0.04em] text-white uppercase">
                    {track.name}
                  </h3>
                  <p className="md:col-span-6 text-[14px] text-[#A1A3A8]">
                    {track.focus}
                  </p>
                  <div className="md:col-span-2 md:text-right font-mono-tabular text-[12px] tracking-[0.12em] text-[#E5E6EA] uppercase">
                    {track.cadence} · {track.metric}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coaching Roster (Unboxed Two-Column Editorial Table) */}
        <section id="coaching" className="bg-[#090A0C] border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[44px] sm:text-[52px] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white">
                COACHING FLOOR
              </h2>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.6] text-[#A1A3A8]">
                Every session has a lead strength coach tracking bar speed, stance mechanics, and interval splits in real time.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
              {COACHES.map((coach) => (
                <div
                  key={coach.name}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 items-baseline gap-2"
                >
                  <div className="sm:col-span-4 text-[15px] font-semibold tracking-[0.06em] text-white uppercase">
                    {coach.name}
                  </div>
                  <div className="sm:col-span-3 text-[13px] text-[#F55B38]">
                    {coach.role}
                  </div>
                  <div className="sm:col-span-3 text-[13px] text-[#A1A3A8]">
                    {coach.specialty}
                  </div>
                  <div className="sm:col-span-2 sm:text-right font-mono-tabular text-[12px] text-[#8D919A]">
                    {coach.shift}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership & Free Trial Reservation (Hairline Ledger + Direct Booking) */}
        <section id="membership" className="bg-[#090A0C]">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Membership Ledger */}
            <div className="lg:col-span-7">
              <div className="pb-6 border-b border-white/10">
                <h2 className="font-display text-[44px] sm:text-[52px] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white">
                  MEMBERSHIP LEDGER
                </h2>
              </div>

              <div className="divide-y divide-white/10">
                {MEMBERSHIPS.map((plan) => (
                  <div
                    key={plan.tier}
                    className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-[16px] font-semibold tracking-[0.08em] text-white uppercase">
                        {plan.tier}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#A1A3A8] max-w-[46ch]">
                        {plan.access}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2 shrink-0">
                      <span className="font-mono-tabular text-[28px] font-semibold text-white">
                        {plan.price}
                      </span>
                      <span className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#8D919A]">
                        {plan.cadence}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inline Free Trial Reservation Form */}
            <div
              id="trial"
              className="lg:col-span-5 lg:border-l border-white/10 lg:pl-12 pt-4 lg:pt-0"
            >
              <h2 className="font-display text-[40px] font-bold uppercase leading-[0.96] tracking-[0.02em] text-white">
                BOOK A FREE TRIAL
              </h2>
              <p className="mt-2 text-[14px] text-[#A1A3A8]">
                Pick a daily training block for your first coached session and movement check.
              </p>

              <form onSubmit={handleSubmitBooking} className="mt-6 space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="trial-block"
                    className="block text-[12px] font-medium text-[#E5E6EA] mb-2"
                  >
                    Training block
                  </label>
                  <select
                    id="trial-block"
                    value={selectedBlockId}
                    onChange={(e) => setSelectedBlockId(e.target.value)}
                    className="w-full bg-[#111317] border border-white/25 px-3.5 py-3 text-[14px] text-white focus:border-[#D8310D]"
                  >
                    {TRAINING_BLOCKS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.time} — {b.title} ({b.coach})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="trial-name"
                    className="block text-[12px] font-medium text-[#E5E6EA] mb-2"
                  >
                    Full name
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Jordan Ellis"
                    className="w-full bg-[#111317] border border-white/25 px-3.5 py-3 text-[14px] text-white placeholder:text-[#8D919A] focus:border-[#D8310D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="trial-email"
                    className="block text-[12px] font-medium text-[#E5E6EA] mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="w-full bg-[#111317] border border-white/25 px-3.5 py-3 text-[14px] text-white placeholder:text-[#8D919A] focus:border-[#D8310D]"
                  />
                </div>

                {bookingError && (
                  <p role="alert" className="text-[13px] text-[#F44335]">
                    {bookingError}
                  </p>
                )}

                {bookingConfirmed && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 border-t border-b border-[#F7B016]/40 py-3 text-[13px] text-[#F7B016]"
                  >
                    <Check className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span>{bookingConfirmed}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D8310D] px-5 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#B82809] transition-colors cursor-pointer"
                >
                  Confirm Free Trial
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#090A0C]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#8D919A]">
          <div className="flex items-center gap-4">
            <span className="font-display text-[20px] font-bold tracking-[0.06em] text-white">
              SPIDER GYM
            </span>
            <span className="font-mono-tabular">06:00 – 21:00 MON–SAT</span>
          </div>
          <p>Sample timetable, metrics, and membership rates shown for preview.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
