function CreativeNewsBoard() {
  return (
    <section className='relative w-full overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-10'>
      <div className='pointer-events-none absolute inset-0'>
        <div className='absolute -left-14 top-10 h-40 w-40 rounded-full bg-amber-300/20 blur-3xl sm:h-56 sm:w-56' />
        <div className='absolute -right-10 bottom-10 h-44 w-44 rounded-full bg-cyan-300/20 blur-3xl sm:h-64 sm:w-64' />
        <div className='absolute left-1/2 top-1/3 h-36 w-36 -translate-x-1/2 rounded-full bg-rose-300/15 blur-3xl sm:h-52 sm:w-52' />
      </div>

      <div className='relative mx-auto w-full max-w-5xl rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] sm:p-8 lg:p-10'>
        <p className='text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/90'>News Studio</p>
        <h1 className='mt-3 text-2xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl'>
          Newsroom In Neon.
          <span className='block text-cyan-300'>The Next Scoop Is Brewing.</span>
        </h1>
        <p className='mt-4 max-w-2xl text-sm leading-7 text-slate-200/80 sm:text-base'>
          A calm between match storms, where the ticker hums and tomorrow's headlines line up in the dark.
        </p>

        <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-3'>
          <article className='rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm'>
            <p className='text-xs uppercase tracking-[0.2em] text-slate-300'>Upcoming Slot</p>
            <h2 className='mt-2 text-lg font-bold text-white'>Front Page Pulse</h2>
            <p className='mt-2 text-sm text-slate-200/75'>Top stories circling overhead like stadium lights before the first ball.</p>
          </article>

          <article className='rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm'>
            <p className='text-xs uppercase tracking-[0.2em] text-slate-300'>Upcoming Slot</p>
            <h2 className='mt-2 text-lg font-bold text-white'>Pitchside Notebook</h2>
            <p className='mt-2 text-sm text-slate-200/75'>Sharp moments, split-second swings, and notes scribbled under pressure.</p>
          </article>

          <article className='rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm'>
            <p className='text-xs uppercase tracking-[0.2em] text-slate-300'>Upcoming Slot</p>
            <h2 className='mt-2 text-lg font-bold text-white'>Crowd Frequency</h2>
            <p className='mt-2 text-sm text-slate-200/75'>A wall of chants, takes, and thunder bottled into one stream.</p>
          </article>
        </div>

        <div className='mt-8 rounded-2xl border border-dashed border-cyan-200/40 bg-cyan-400/5 p-4 sm:p-5'>
          <p className='text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200/90'>Night Bulletin</p>
          <p className='mt-2 text-sm leading-7 text-cyan-50/85 sm:text-base'>
            The newsroom is quiet, but the city is not. Somewhere, a headline is already running toward this screen.
          </p>
        </div>
      </div>
    </section>
  );
}

export default CreativeNewsBoard;
