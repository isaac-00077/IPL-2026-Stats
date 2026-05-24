function News() {
  const placeholders = [
    {
      label: 'Matchday Pulse',
      title: 'Floodlights Waiting For Kickoff',
      text: 'A quiet board before the first headline whistles through the tunnel.',
    },
    {
      label: 'Insider Wire',
      title: 'Dressing Room Doors Are Closed',
      text: 'Inside voices, tactical chalk marks, and stories still under wraps.',
    },
    {
      label: 'Fan Zone',
      title: 'Stands Full Of Silence',
      text: 'The roar is loading somewhere between the first six and final over drama.',
    },
  ];

  return (
    <section className='relative w-full overflow-hidden px-3 py-4 sm:px-5 sm:py-6 lg:px-8'>
      <div className='pointer-events-none absolute inset-0'>
        <div className='absolute -left-16 top-8 h-40 w-40 rounded-full bg-orange-300/20 blur-3xl sm:h-56 sm:w-56' />
        <div className='absolute right-0 top-1/3 h-36 w-36 rounded-full bg-cyan-300/20 blur-3xl sm:h-52 sm:w-52' />
        <div className='absolute bottom-2 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-emerald-300/15 blur-3xl sm:h-56 sm:w-56' />
      </div>

      <div className='relative mx-auto w-full max-w-5xl rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] sm:p-7 lg:p-9'>
        <p className='text-[10px] font-semibold uppercase tracking-[0.35em] text-orange-300/90 sm:text-xs'>IPL News Deck</p>
        <h1 className='mt-3 text-2xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl'>
          Midnight Scoreboard.
          <span className='block text-cyan-300'>Headlines Wake At Dawn.</span>
        </h1>
        <p className='mt-4 max-w-2xl text-sm leading-7 text-slate-200/80 sm:text-base'>
          For now, the newsroom glows in standby mode while tomorrow's stories gather pace behind the curtain.
        </p>

        <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {placeholders.map((item) => (
            <article key={item.title} className='rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm'>
              <p className='text-[11px] uppercase tracking-[0.2em] text-slate-300'>{item.label}</p>
              <h2 className='mt-2 text-lg font-bold text-white'>{item.title}</h2>
              <p className='mt-2 text-sm leading-6 text-slate-200/75'>{item.text}</p>
            </article>
          ))}
        </div>

        <div className='mt-7 rounded-2xl border border-dashed border-cyan-200/40 bg-cyan-400/5 p-4 sm:p-5'>
          <p className='text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200/90'>After Hours</p>
          <p className='mt-2 text-sm leading-7 text-cyan-50/85 sm:text-base'>
            Quiet tonight, electric tomorrow. The stage is lit, the mic is warm, and the next bulletin is on its way.
          </p>
        </div>
      </div>
    </section>
  );
}

export default News;
