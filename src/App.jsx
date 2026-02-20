import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'

// =====================================================
// 🔌 API CONFIGURATION PLACEHOLDER
// =====================================================
// Tempelkan API key Anda di file .env.local:
// VITE_API_URL=https://api.your-ai-service.com
// VITE_API_KEY=your_api_key_here
//
// Contoh endpoint yang didukung:
// - Stability AI: https://api.stability.ai/v1/generation
// - OpenAI DALL-E: https://api.openai.com/v1/images/generations
// - Replicate: https://api.replicate.com/v1/predictions
// - RunwayML: https://api.runwayml.com/v1/videos
// =====================================================

const mockHistory = [
  {
    id: 'hx1',
    type: 'image',
    prompt: 'Futuristic skyline at dusk with neon lights',
    url: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2h ago',
  },
  {
    id: 'hx2',
    type: 'video',
    prompt: 'Slow orbit around a crystal planet',
    url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    createdAt: '5h ago',
  },
  {
    id: 'hx3',
    type: 'image',
    prompt: 'Cyberpunk portrait with holographic textures',
    url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    createdAt: 'Yesterday',
  },
]

const galleryItems = [
  {
    id: 'gx1',
    type: 'image',
    title: 'Aurora City',
    url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gx2',
    type: 'image',
    title: 'Neon Rivers',
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gx3',
    type: 'video',
    title: 'Luma Pulse',
    url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
]

const styles = ['Futuristic', 'Cinematic', 'Anime', 'Photorealistic', '3D Render']
const resolutions = ['1024x1024', '1024x1536', '1536x1024']
const durations = ['3s', '5s', '8s']

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('pv-theme')
    if (savedTheme) {
      return savedTheme === 'dark'
    }
    return true
  })
  const [mode, setMode] = useState('image')
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState(styles[0])
  const [resolution, setResolution] = useState(resolutions[0])
  const [duration, setDuration] = useState(durations[0])
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState(mockHistory)
  const [result, setResult] = useState(null)
  const [credits, setCredits] = useState(7)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('pv-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const formMeta = useMemo(
    () => ({
      type: mode === 'image' ? 'Image' : 'Video',
      style,
      resolution: mode === 'image' ? resolution : undefined,
      duration: mode === 'video' ? duration : undefined,
    }),
    [mode, style, resolution, duration]
  )

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Prompt wajib diisi sebelum generate.')
      return
    }
    if (credits <= 0) {
      setError('Kredit harian habis. Upgrade untuk lanjut.')
      return
    }
    setError('')
    setIsGenerating(true)

    // =====================================================
    // 🔌 API GENERATION PLACEHOLDER
    // =====================================================
    // Ganti dengan API call sesungguhnya:
    //
    // try {
    //   const response = await fetch(import.meta.env.VITE_API_URL + '/generate', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //       'Authorization': `Bearer ${import.meta.env.VITE_API_KEY}`
    //     },
    //     body: JSON.stringify({
    //       prompt: prompt,
    //       style: style,
    //       resolution: mode === 'image' ? resolution : undefined,
    //       duration: mode === 'video' ? duration : undefined,
    //       mode: mode
    //     })
    //   })
    //   const data = await response.json()
    //   const resultUrl = data.image_url || data.video_url || data.url
    // } catch (err) {
    //   setError('Gagal generate. Cek koneksi atau API key.')
    //   setIsGenerating(false)
    //   return
    // }
    // =====================================================

    const nextResult =
      mode === 'image'
        ? {
            type: 'image',
            url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
          }
        : {
            type: 'video',
            url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          }

    setTimeout(() => {
      setIsGenerating(false)
      setResult(nextResult)
      setCredits((prev) => Math.max(prev - 1, 0))
      setHistory((prev) => [
        {
          id: `hx-${Date.now()}`,
          type: mode,
          prompt,
          url: nextResult.url,
          createdAt: 'Just now',
        },
        ...prev,
      ])
    }, 1600)
  }

  const handleDeleteHistory = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  const handleShare = async (url) => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      setError('Gagal menyalin tautan. Coba lagi.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white transition-colors duration-300 dark:bg-[#0b0c16]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_50%),radial-gradient(circle_at_30%_20%,_rgba(139,92,246,0.18),_transparent_40%)]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur dark:bg-[#0b0c16]/80">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-indigo-400 shadow-glow" />
            <div>
              <p className="text-lg font-semibold">PromptVision AI</p>
              <p className="text-xs text-white/60">Text to Image & Video Studio</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a className="hover:text-white" href="#home">
              Home
            </a>
            <a className="hover:text-white" href="#generate">
              Generate
            </a>
            <a className="hover:text-white" href="#history">
              History
            </a>
            <a className="hover:text-white" href="#profile">
              Profile
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-white/30"
              aria-label="Toggle dark mode"
            >
              {isDark ? 'Dark' : 'Light'}
            </button>
            <a
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-white/90"
              href="#profile"
            >
              Login
            </a>
          </div>
        </nav>
      </header>

      <main
        className="relative z-10 mx-auto flex max-w-6xl flex-col gap-20 px-4 pb-24 pt-12 sm:px-6"
        id="home"
      >
        <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70"
            >
              PromptVision AI
              <span className="rounded-full bg-brand-500/30 px-2 py-0.5 text-[10px] text-brand-200">
                2026
              </span>
            </Motion.p>
            <Motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl"
            >
              Ubah ide menjadi visual futuristik dalam hitungan detik.
            </Motion.h1>
            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 max-w-xl text-base text-white/70"
            >
              PromptVision AI menghadirkan text-to-image dan text-to-video dengan
              kualitas sinematik. Didesain untuk kreator, brand, dan tim produk
              yang butuh hasil cepat dan konsisten.
            </Motion.p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#generate"
                className="rounded-full bg-gradient-to-r from-brand-500 to-indigo-400 px-6 py-3 text-sm font-semibold shadow-glow transition hover:scale-[1.02]"
              >
                Mulai Generate
              </a>
              <a
                href="#profile"
                className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30"
              >
                Lihat Demo
              </a>
            </div>
          </div>
          <Motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm text-white/60">Kredit harian</p>
                <p className="mt-2 text-3xl font-semibold">{credits} / 10</p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-400"
                    style={{ width: `${(credits / 10) * 100}%` }}
                  />
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <p className="text-sm font-semibold">Rencana Premium</p>
                <p className="mt-2 text-xs text-white/60">
                  Unlimited generate, resolusi tinggi, dan akses model terbaru.
                </p>
                <button className="mt-4 w-full rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900">
                  Upgrade via Stripe
                </button>
              </div>
            </div>
          </Motion.div>
        </section>

        <section id="generate" className="scroll-mt-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold">Generate Visual</h2>
                  <p className="text-sm text-white/60">
                    Pilih mode, gaya, dan resolusi, lalu tulis prompt lengkap.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-xs">
                  {['image', 'video'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setMode(item)}
                      className={`rounded-full px-4 py-1.5 font-semibold transition ${
                        mode === item
                          ? 'bg-white text-slate-900'
                          : 'text-white/70 hover:text-white'
                      }`}
                      aria-pressed={mode === item}
                    >
                      {item === 'image' ? 'Image' : 'Video'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid gap-4">
                <label className="text-sm text-white/70" htmlFor="prompt">
                  Prompt
                </label>
                <textarea
                  id="prompt"
                  rows={5}
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  placeholder="Contoh: Cyberpunk city at night with rain and neon reflections..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-white outline-none transition focus:border-brand-500"
                  aria-label="Prompt input"
                />
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wide text-white/60">
                      Style
                    </label>
                    <select
                      value={style}
                      onChange={(event) => setStyle(event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white"
                      aria-label="Select style"
                    >
                      {styles.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wide text-white/60">
                      Resolution
                    </label>
                    <select
                      value={resolution}
                      onChange={(event) => setResolution(event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white disabled:opacity-40"
                      disabled={mode === 'video'}
                      aria-label="Select resolution"
                    >
                      {resolutions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wide text-white/60">
                      Duration
                    </label>
                    <select
                      value={duration}
                      onChange={(event) => setDuration(event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white disabled:opacity-40"
                      disabled={mode === 'image'}
                      aria-label="Select duration"
                    >
                      {durations.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {error ? (
                  <p className="text-sm text-rose-300" role="alert">
                    {error}
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="mt-2 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-400 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
                  aria-busy={isGenerating}
                >
                  <AnimatePresence mode="wait">
                    {isGenerating ? (
                      <Motion.span
                        key="loading"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="flex items-center gap-3"
                      >
                        <span className="h-3 w-3 animate-ping rounded-full bg-white" />
                        Generating...
                      </Motion.span>
                    ) : (
                      <Motion.span
                        key="ready"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                      >
                        Generate
                      </Motion.span>
                    )}
                  </AnimatePresence>
                </button>
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-white/60">
                  <p className="font-semibold text-white/80">Ringkasan</p>
                  <p className="mt-2">
                    Mode: {formMeta.type} · Style: {formMeta.style} ·{' '}
                    {formMeta.resolution ? `Resolution: ${formMeta.resolution}` : null}
                    {formMeta.duration ? ` · Duration: ${formMeta.duration}` : null}
                  </p>
                </div>
              </div>
            </Motion.div>

            <div className="flex w-full flex-col gap-6 lg:w-[360px]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold">Status Generate</p>
                <div className="mt-4 space-y-4 text-xs text-white/60">
                  <div className="flex items-center justify-between">
                    <span>Model</span>
                    <span className="font-semibold text-white">Flux / Runway</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Queue</span>
                    <span>~12s</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Security</span>
                    <span>Input validation</span>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent p-6">
                <p className="text-sm font-semibold">Public Gallery</p>
                <p className="mt-2 text-xs text-white/60">
                  Bagikan karya terbaikmu untuk inspirasi komunitas.
                </p>
                <a
                  href="#gallery"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
                >
                  Explore Gallery
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]" id="profile">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">Hasil Generate</h3>
            <p className="mt-2 text-sm text-white/60">
              Output terbaru kamu akan tampil di sini dengan opsi download.
            </p>
            <div className="mt-6">
              <AnimatePresence mode="wait">
                {result ? (
                  <Motion.div
                    key="result"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60"
                  >
                    {result.type === 'image' ? (
                      <img
                        src={result.url}
                        alt="Generated visual"
                        className="h-72 w-full object-cover transition hover:scale-[1.03]"
                      />
                    ) : (
                      <video
                        src={result.url}
                        controls
                        className="h-72 w-full object-cover"
                      />
                    )}
                    <div className="flex flex-wrap items-center gap-3 p-4">
                      <a
                        href={result.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white"
                      >
                        Zoom
                      </a>
                      <a
                        href={result.url}
                        download
                        className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900"
                      >
                        Download
                      </a>
                    </div>
                  </Motion.div>
                ) : (
                  <Motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex h-72 items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/5 text-sm text-white/50"
                  >
                    Belum ada hasil. Coba generate dulu.
                  </Motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">Profil & Integrasi</h3>
            <p className="mt-2 text-sm text-white/60">
              Kelola token API, model favorit, dan akses tim.
            </p>
            <div className="mt-6 space-y-4 text-sm">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-wide text-white/50">Auth</p>
                <p className="mt-2 text-white/80">Google OAuth + JWT Ready</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-wide text-white/50">Storage</p>
                <p className="mt-2 text-white/80">MongoDB history + media CDN</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-wide text-white/50">Security</p>
                <p className="mt-2 text-white/80">CORS, rate limit, input guard</p>
              </div>
            </div>
          </div>
        </section>

        <section id="history" className="scroll-mt-24">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Riwayat Kreasi</h3>
              <p className="text-sm text-white/60">
                Semua output tersimpan otomatis untuk akses ulang.
              </p>
            </div>
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
              Export
            </button>
          </div>
          <div className="mt-8 columns-1 gap-6 space-y-6 md:columns-2 xl:columns-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-white/5"
              >
                {item.type === 'image' ? (
                  <img src={item.url} alt={item.prompt} className="h-44 w-full object-cover" />
                ) : (
                  <video src={item.url} controls className="h-44 w-full object-cover" />
                )}
                <div className="space-y-3 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/40">{item.type}</p>
                    <p className="mt-1 text-sm font-semibold">{item.prompt}</p>
                    <p className="text-xs text-white/50">{item.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      onClick={() => handleShare(item.url)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
                    >
                      Share
                    </button>
                    <button
                      onClick={() => handleDeleteHistory(item.id)}
                      className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-rose-200"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="scroll-mt-24">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Galeri Publik</h3>
              <p className="text-sm text-white/60">
                Koleksi karya komunitas yang sudah dibagikan.
              </p>
            </div>
            <a
              href="#gallery"
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900"
            >
              Upload karya
            </a>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5"
              >
                {item.type === 'image' ? (
                  <img src={item.url} alt={item.title} className="h-44 w-full object-cover" />
                ) : (
                  <video src={item.url} controls className="h-44 w-full object-cover" />
                )}
                <div className="p-4">
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-white/50">Public share</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-white/60 sm:flex-row">
          <p>© 2026 PromptVision AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-white">
              Docs
            </a>
            <a href="#generate" className="hover:text-white">
              API Status
            </a>
            <a href="#history" className="hover:text-white">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
