import Head from 'next/head';

const LESSONS = [
  {
    id: 'sarali',
    title: 'Sarali',
    description:
      'Basic foundational exercises for beginners — focused on swara (note) placement, voice production and simple phrases. Typically taught in three speeds and with different tala cycles.',
    pdfs: [
      { name: 'Sarali - Basics (PDF)', href: '/lessons/pdfs/sarali_basics.pdf' },
      { name: 'Sarali - Exercises (PDF)', href: '/lessons/pdfs/sarali_exercises.pdf' }
    ],
    audios: [
      { name: 'Sarali - Example 1', src: '/lessons/audio/sarali_example1.mp3' },
      { name: 'Sarali - Example 2', src: '/lessons/audio/sarali_example2.mp3' }
    ]
  },
  {
    id: 'janta',
    title: 'Janta',
    description:
      'Paired-note (janta) exercises that reinforce double-note precision and gamaka control. Important for strengthening voice and fingering consistency.',
    pdfs: [{ name: 'Janta - Exercises (PDF)', href: '/lessons/pdfs/janta_exercises.pdf' }],
    audios: [{ name: 'Janta - Example', src: '/lessons/audio/janta_example.mp3' }]
  },
  {
    id: 'alankaras',
    title: 'Alankaras',
    description:
      'Alankaras (ornamental patterns) across different talas to teach phrase shaping, rhythm coordination and melodic ornamentation.',
    pdfs: [{ name: 'Alankaras in Adi (PDF)', href: '/lessons/pdfs/alankaras_adi.pdf' }],
    audios: [{ name: 'Alankaras - Adi Example', src: '/lessons/audio/alankaras_adi.mp3' }]
  },
  {
    id: 'geetam',
    title: 'Geetam',
    description:
      'Simple melodic compositions (Geetam) for early-stage learners. They introduce lyrical phrasing, sahitya (lyrics) and musical form.',
    pdfs: [{ name: 'Geetam - Sample (PDF)', href: '/lessons/pdfs/geetam_sample.pdf' }],
    audios: [{ name: 'Geetam - Example', src: '/lessons/audio/geetam_example.mp3' }]
  },
  {
    id: 'varnam',
    title: 'Varnam',
    description:
      'Varnam lessons focus on both raga and laya: the principal composition used to teach technique, swara patterns and improvisational basics (neraval, swarakalpana).',
    pdfs: [{ name: 'Varnam - Structure & Practice (PDF)', href: '/lessons/pdfs/varnam_practice.pdf' }],
    audios: [{ name: 'Varnam - Example', src: '/lessons/audio/varnam_example.mp3' }]
  },
  {
    id: 'krithi',
    title: 'Krithi',
    description:
      'Krithis (composed works) — study of lyrical compositions, bhava (expression), sahitya interpretation, and advanced phrases. Suitable for intermediate and advanced students.',
    pdfs: [{ name: 'Krithi - Example (PDF)', href: '/lessons/pdfs/krithi_example.pdf' }],
    audios: [{ name: 'Krithi - Example', src: '/lessons/audio/krithi_example.mp3' }]
  }
];

function ResourceList({ pdfs = [], audios = [] }) {
  // Handler toggles the loop property on the audio element belonging to this row.
  // We locate the <audio> element by traversing from the checkbox's closest .audio-row.
  const onLoopChange = (e) => {
    const row = e.target.closest && e.target.closest('.audio-row');
    if (!row) return;
    const audioEl = row.querySelector('audio');
    if (!audioEl) return;
    audioEl.loop = !!e.target.checked;
  };

  return (
    <div className="lesson-resources">
      {pdfs.length > 0 && (
        <div className="pdf-list">
          <h4>Text / PDF</h4>
          <ul>
            {pdfs.map((p, i) => (
              <li key={i}>
                <a href={p.href} download>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {audios.length > 0 && (
        <div className="audio-list">
          <h4>Audio Examples</h4>
          <ul>
            {audios.map((a, i) => (
              <li key={i}>
                <div className="audio-row">
                  <div className="audio-meta">{a.name}</div>

                  {/* audio player */}
                  <audio controls preload="none" className="audio-player">
                    <source src={a.src} />
                    Your browser does not support the audio element.
                  </audio>

                  {/* Play in loop checkbox — matches existing theme (keeps layout inline with other audio controls) */}
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '.4rem',
                      color: 'var(--muted)',
                      fontSize: '.95rem'
                    }}
                    title="Play this audio in a loop"
                  >
                    <input
                      type="checkbox"
                      className="audio-loop"
                      onChange={onLoopChange}
                      aria-label="Play in loop"
                    />
                    Play in loop
                  </label>

                  <a className="audio-download" href={a.src} download>
                    Download
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Lessons() {
  return (
    <>
      <Head>
        <title>Lessons — Mahendrwada Sri Rama Chandra Murthy</title>
      </Head>

      <section className="page lessons">
        <h2>Lessons — Carnatic Music Curriculum</h2>
        <p className="intro">
          Lessons outline for students: from foundational Sarali and Janta to Alankaras, Geetam, Varnam and Krithi.
          Each section provides suggested practice material (PDF) and audio demonstrations. To make these resources live,
          put your PDFs in public/lessons/pdfs and audio files in public/lessons/audio. Filenames used below are examples.
        </p>

        <div className="lessons-list expanded">
          {LESSONS.map((lesson) => (
            <article key={lesson.id} id={lesson.id} className="lesson-card expanded">
              <header>
                <h3>{lesson.title}</h3>
              </header>

              <p>{lesson.description}</p>

              <ResourceList pdfs={lesson.pdfs} audios={lesson.audios} />
            </article>
          ))}
        </div>

        <section className="lesson-cta">
          <h4>Want personalized lessons?</h4>
          <p>
            Email to schedule private or group lessons: <a href="mailto:lessons@example.com">lessons@example.com</a>
            . For online lessons, share your preferred platform (Zoom/Google Meet) and time zone.
          </p>
        </section>
      </section>
    </>
  );
}