import React, { useEffect, useRef, useState } from 'react';
import { HOW_IDEAS, NEXT_SHOOT_DAY, POST_DAYS, SHOOT_DAY } from '../data/howWeWork';
import './how-we-work.css';

/**
 * "How we work" on the home page. The visitor picks one idea in week 1, and that same idea
 * shows up on the shot list, in the edit and on the posting calendar.
 */

const RING_A = 'M150 22C70-6 4 60 10 150c6 84 104 118 156 62C216 158 200 40 118 14C90 6 66 12 48 26';
const RING_B = 'M60 12C140-10 200 50 194 140c-6 90-92 124-150 80C-8 178-4 60 60 22c30-18 70-16 96 0';
const RING_C = 'M170 40C120-14 20 6 8 110c-10 92 60 150 130 132c66-18 76-130 38-190C156 20 120 6 84 10';
const FRAME_RING = 'M112 10C52-6 4 40 8 110c4 74 74 96 112 66c36-32 34-116-2-152C100 8 70 4 46 14';

/** A stroke of the marker, stretched over whatever it sits on. */
const Mark: React.FC<{ box: string; d: string | string[]; width: number; white?: boolean; keepShape?: boolean }> = ({
  box, d, width, white, keepShape,
}) => (
  <svg
    aria-hidden="true"
    viewBox={box}
    preserveAspectRatio={keepShape ? undefined : 'none'}
    className={`hw-mark ${white ? 'hw-mark--white' : ''}`}
  >
    {[d].flat().map((path) => (
      <path key={path} d={path} strokeWidth={width} />
    ))}
  </svg>
);

const WeekHeading: React.FC<{ n: number; week: string; stage: string; line: string; ring: string; white?: boolean }> = ({
  n, week, stage, line, ring, white,
}) => (
  <div data-reveal className="hw-week">
    <div className={`hw-num hw-num--${n}`} aria-hidden="true">
      <div className="hw-big">{n}</div>
      <Mark box="0 0 200 260" d={ring} width={13} white={white} />
    </div>
    <h3>
      <span className="hw-big">
        <span className="sr-only">{week}: </span>
        {stage}
      </span>
      <span className="hw-line">{line}</span>
    </h3>
  </div>
);

const WEEKS = [
  ['Week 1', 'Planning'],
  ['Week 2', 'Execution'],
  ['Week 3', 'Production'],
  ['Week 4 and on', 'Post'],
];

const NOTE_LOOK = [
  { rot: -3, drop: 8, bg: '#fffdf6', tapeX: 34, tapeRot: -4 },
  { rot: 2.4, drop: -4, bg: '#f1dc9a', tapeX: 8, tapeRot: -28 },
  { rot: -1.4, drop: 18, bg: '#fffdf6', tapeX: 52, tapeRot: 5 },
  { rot: 3.6, drop: 2, bg: '#cfc3ae', tapeX: 28, tapeRot: -2 },
  { rot: 2, drop: -6, bg: '#fffdf6', tapeX: 44, tapeRot: 4 },
  { rot: -2.6, drop: 12, bg: '#d8dfe0', tapeX: 12, tapeRot: -24 },
  { rot: 3, drop: 0, bg: '#f1dc9a', tapeX: 36, tapeRot: 3 },
];

const PAPER_CUTS = [
  'polygon(0 2%,24% 0,52% 2%,78% 0,100% 1%,99% 38%,100% 98%,74% 100%,40% 98%,0 100%)',
  'polygon(0 0,100% 0,100% 84%,88% 100%,0 100%)',
  'polygon(1% 0,99% 1%,100% 99%,83% 96%,66% 100%,48% 96%,31% 100%,14% 96%,0 100%)',
];

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const FRAMES = [0, 1, 2, 3, 4, 5, 6, 7];
const framePos = (f: number) => `${((f / 7) * 100).toFixed(3)}%`;

export const HowWeWork: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const [picked, setPicked] = useState(0);
  const [frame, setFrame] = useState(HOW_IDEAS[0].frame);
  const [near, setNear] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const idea = HOW_IDEAS[picked];

  const pick = (i: number) => {
    setPicked(i);
    setFrame(HOW_IDEAS[i].frame);
  };

  // The stills load only when the visitor gets close, so the home page stays light.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // The posted reel plays (muted) while the phone is on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [picked, reducedMotion]);

  const still = (f: number, y: string): React.CSSProperties => ({
    backgroundImage: near ? `url(${idea.frames})` : undefined,
    backgroundPosition: `${framePos(f)} ${y}`,
  });

  return (
    <section ref={rootRef} id="how-we-work" aria-labelledby="how-we-work-title" className="hw">
      {/* Gives every marker stroke its rough edge */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="hw-rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </svg>

      <div className="hw-paper hw-orange">
        <div className="hw-open">
          <img
            src="/images/how-we-work/dylan.webp"
            alt="Dylan from LFJ kneeling down to film with a phone rig"
            width={1127}
            height={1462}
            loading="lazy"
            decoding="async"
          />
          <h2 id="how-we-work-title" className="hw-big">
            <span className="hw-underline">
              3 hours
              <Mark box="0 0 600 40" d="M6 22C140 6 380 8 594 14C430 16 250 22 120 32" width={13} white />
            </span>{' '}
            <br />
            of filming.{' '}
            <br />
            A month{' '}
            <br />
            of content.
          </h2>
        </div>
      </div>

      <nav aria-label="How a month works" className="hw-paper hw-light hw-map">
        <div>
          {WEEKS.map(([week, stage], i) => (
            <a key={week} href={`#week-${i + 1}`} className="hw-big">
              <span>{week}</span>
              {stage}
            </a>
          ))}
        </div>
      </nav>

      {/* Week 1 */}
      <div id="week-1" className="hw-paper hw-sand">
        <div className="hw-wrap">
          <WeekHeading n={1} week="Week 1" stage="Planning" line="We get to know you. Then we fill a table with ideas." ring={RING_A} />
          <div>
            <p className="hw-pen hw-pick">
              Pick one. Follow it through the month.
              <Mark box="0 0 120 110" d={['M6 20C60 4 98 30 84 96', 'M56 72L84 100L112 66']} width={10} keepShape />
            </p>
            <div className="hw-notes">
              {HOW_IDEAS.map((item, i) => {
                const look = NOTE_LOOK[i];
                const on = i === picked;
                return (
                  <div
                    key={item.idea}
                    className="hw-note"
                    style={{
                      zIndex: on ? 3 : 1,
                      marginTop: look.drop,
                      transform: `rotate(${look.rot}deg) scale(${on ? 1.05 : 1})`,
                    }}
                  >
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(i)}
                      className="hw-paper hw-pen"
                      style={{ backgroundColor: look.bg, clipPath: PAPER_CUTS[i % 3] }}
                    >
                      {item.idea}
                    </button>
                    <span
                      aria-hidden="true"
                      className="hw-tape"
                      style={{ left: `${look.tapeX}%`, transform: `rotate(${look.tapeRot}deg)` }}
                    />
                    {on && (
                      <Mark
                        box="0 0 300 220"
                        d="M210 14C120-8 14 24 10 106c-4 90 118 114 196 100c84-14 100-92 68-146C250 18 170 2 92 18"
                        width={11}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div data-reveal className="hw-day">
            <p className="hw-big">Then we pick your day.</p>
            <div className="hw-paper hw-sheet hw-big hw-dates" role="img" aria-label="A month calendar with one day in week 2 circled">
              {DAYS.map((day) => (
                <span key={day} style={day === SHOOT_DAY ? { color: '#15120f' } : undefined}>
                  {day}
                  {day === SHOOT_DAY && (
                    <Mark box="0 0 100 80" d="M72 8C36-2 4 16 6 44c2 30 50 38 74 22c24-18 14-54-18-58C50 6 38 8 28 14" width={7} />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Week 2 */}
      <div id="week-2" className="hw-dark">
        <div className="hw-wrap">
          <WeekHeading n={2} week="Week 2" stage="Execution" line="One shoot, three hours. We film the whole month." ring={RING_B} />
          <div data-reveal className="hw-shoot">
            <div className="hw-print">
              <img
                src="/images/how-we-work/shoot.webp"
                alt="The barber at Wilson's Barbershop holding a drink and giving a thumbs up while Dylan films him"
                loading="lazy"
                decoding="async"
              />
              <Mark
                box="0 0 860 860"
                d={[
                  'M282 118C262 150 252 170 246 206',
                  'M222 178L245 212L276 188',
                  'M606 742C640 730 660 712 676 672',
                  'M646 688L680 664L696 704',
                ]}
                width={13}
              />
              <span className="hw-paper hw-sheet hw-pen hw-tag" style={{ left: '30%', top: '5%', transform: 'rotate(-4deg)' }}>You</span>
              <span className="hw-paper hw-sheet hw-pen hw-tag" style={{ right: '29%', bottom: '8%', transform: 'rotate(3deg)' }}>Us</span>
            </div>
            <div className="hw-paper hw-sheet hw-list">
              <h4 className="hw-big">Shot list</h4>
              <ul>
                {HOW_IDEAS.map((item, i) => (
                  <li key={item.idea} data-on={i === picked} className="hw-pen">
                    <svg aria-hidden="true" viewBox="0 0 40 36">
                      <path d="M4 19L15 31L37 4" fill="none" stroke="#15120f" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item.idea}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Week 3 */}
      <div id="week-3" className="hw-paper hw-light">
        <div className="hw-wrap">
          <WeekHeading n={3} week="Week 3" stage="Production" line="We cut it, caption it and add the sound." ring={RING_C} />
          <div data-reveal className="hw-edit">
            <div>
              <p className="hw-pen">{idea.idea}</p>
              <div className="hw-contact">
                {FRAMES.map((f) => (
                  <div key={f} style={{ zIndex: f === frame ? 2 : 1 }}>
                    <button
                      type="button"
                      aria-label={`Show frame ${f + 1}`}
                      aria-pressed={f === frame}
                      onClick={() => setFrame(f)}
                      onMouseEnter={() => setFrame(f)}
                      style={still(f, '50%')}
                    />
                    {f === frame && <Mark box="0 0 150 200" d={FRAME_RING} width={10} />}
                  </div>
                ))}
              </div>
            </div>
            <div className="hw-frame" role="img" aria-label="The chosen frame, full size" style={still(frame, '0')} />
          </div>
          <div data-reveal className="hw-yes">
            <p className="hw-big">
              Nothing goes out until{' '}
              <span className="hw-underline">
                you say yes.
                <Mark box="0 0 600 40" d="M6 18C180 6 400 6 594 12C430 16 280 20 150 32" width={13} />
              </span>
            </p>
            <p className="hw-pen">Two rounds of changes, included.</p>
          </div>
        </div>
      </div>

      {/* Week 4 */}
      <div id="week-4" className="hw-paper hw-orange">
        <div className="hw-wrap">
          <WeekHeading n={4} week="Week 4 and on" stage="Post" line="We post it for you, week after week." ring={RING_A} white />
          <div data-reveal className="hw-post">
            <figure>
              <div className="hw-phone">
                <video
                  key={idea.video}
                  ref={videoRef}
                  src={idea.video}
                  poster={near ? idea.poster : undefined}
                  aria-label={`The posted reel: ${idea.idea}`}
                  muted
                  loop
                  playsInline
                  controls={reducedMotion}
                  preload="none"
                />
              </div>
              <figcaption className="hw-big">{idea.views} views</figcaption>
            </figure>
            <div className="hw-paper hw-sheet hw-big hw-cal">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <span key={d}>{d}</span>
              ))}
              {DAYS.map((day) => {
                const post = POST_DAYS[day];
                return (
                  <div key={day}>
                    {day}
                    {post !== undefined && (
                      <button
                        type="button"
                        aria-label={`Show: ${HOW_IDEAS[post].idea}`}
                        aria-pressed={post === picked}
                        onClick={() => pick(post)}
                        style={{ transform: `rotate(${day % 2 ? 2 : -2}deg)` }}
                      >
                        <img src={HOW_IDEAS[post].poster} alt="" loading="lazy" decoding="async" />
                      </button>
                    )}
                    {post === picked && <Mark box="0 0 150 200" d={FRAME_RING} width={15} />}
                    {day === NEXT_SHOOT_DAY && <span className="hw-pen">next shoot!</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
