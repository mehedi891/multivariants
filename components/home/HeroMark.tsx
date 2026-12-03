/** The MultiVariants mark as a slab lying behind the hero headline (decorative). */
export default function HeroMark() {
  return (
    <svg className="mark" viewBox="0 0 389 230" aria-hidden="true" focusable="false">
      <defs>
      <radialGradient id="mk-fl">
      <stop offset="0" stopColor="#9fcbff" stopOpacity=".34"/>
      <stop offset=".5" stopColor="#5aa9ff" stopOpacity=".12"/>
      <stop offset="1" stopColor="#5aa9ff" stopOpacity="0"/>
      </radialGradient>
      <filter id="mk-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="9"/>
      </filter>
      <linearGradient id="mk-gl" x1="0" y1="0" x2=".9" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity=".2"/>
      <stop offset=".65" stopColor="#fff" stopOpacity="0"/>
      </linearGradient>
      </defs>
      <ellipse cx="225.3" cy="102.7" rx="350" ry="194.7" fill="url(#mk-fl)"/>
      <path fill="#000" fillOpacity=".7" filter="url(#mk-sh)" d="M268.4 28.4l2.9-.4 3.1-.1 3.1 .2 3 .5 2.7 .7 2.5 .9 2.1 1.1 1.6 1.3 56.7 57.7 1.4 1.8 .7 1.8 0 1.8-.7 1.8-1.4 1.6-2 1.4-2.5 1.2-3 .8-128.5 26.8-3.6 .6-3.8 .1-3.7-.3-3.5-.6-3.2-1.1-2.8-1.3-2.2-1.7-1.6-1.8-41.3-64.7-.6-1.6 0-1.6 .7-1.5 1.2-1.5 1.8-1.3 2.3-1.2 2.7-.9 2.9-.7zM102.3 57.6l3.3-.4 3.4-.2 3.3 .3 3 .5 2.8 .8 2.3 1.1 1.8 1.3 1.2 1.5 47.1 79.6 1.4 1.9 2.1 1.6 2.6 1.4 3.1 1 3.4 .7 3.6 .2 3.6-.1 3.6-.5 155.6-33.4 3.6-.6 3.8-.1 3.9 .2 3.8 .7 3.6 1.1 3.3 1.3 2.9 1.7 2.3 1.9 .7 .8 1.7 2.1 .9 2.1 .1 2.2-.6 2.1-1.5 1.9-2.1 1.7-2.8 1.3-3.3 1-56.8 12.8-3.1 .9-2.6 1.3-2.2 1.6-1.5 1.8-.9 2.1-.2 2.1 .6 2.2 1.3 2.1 31.1 39.2 1.6 2.5 .8 2.7 0 2.6-.9 2.5-1.7 2.3-2.4 2-3 1.7-3.6 1.2-12.5 3.2-4 .7-4.3 .2-4.2-.4-4.2-.9-3.9-1.3-3.4-1.8-2.8-2.2-2.1-2.4-28.6-40.8-1.8-2-2.4-1.8-2.9-1.5-3.4-1.1-3.5-.7-3.8-.3-3.7 .1-3.6 .6-62.9 14.1-4.2 .7-4.3 .2-4.3-.4-4-.8-3.7-1.3-3-1.7-2.4-2.1-1.6-2.3-18.9-36.9-1.2-1.7-1.9-1.6-2.5-1.3-2.9-1-3.2-.6-3.4-.3-3.6 .1-3.5 .5-65.1 13.2-4 .5-4 .2-3.8-.3-3.5-.7-3.1-1.2-2.4-1.4-1.8-1.8-1.1-2-.7-2.4-.3-2.1 .5-2.2 1.3-2.1 1.9-2 2.6-1.9 3.1-1.5 3.4-1.3 3.8-.9 62.7-12.1 3.2-.8 2.9-1.1 2.5-1.4 2.1-1.5 1.4-1.7 .8-1.8 .1-1.7-.5-1.7-14.5-28.5-.5-1.6 .2-1.7 .8-1.6 1.5-1.6 2.1-1.4 2.5-1.3 2.9-1 3.2-.7z"/>
      <path fill="#005890" stroke="#005890" strokeWidth=".6" strokeLinejoin="round" d="M143.2 35.5l-.7-1.5 1.3 22.9 .6 1.6z"/>
      <path fill="#4c4c4b" stroke="#4c4c4b" strokeWidth=".6" strokeLinejoin="round" d="M84.9 45.7l-.4-1.6 2.2 23.2 .5 1.6z"/>
      <path fill="#505050" stroke="#505050" strokeWidth=".6" strokeLinejoin="round" d="M99.6 73.3l-14.7-27.6 2.3 23.2 14.5 28.5z"/>
      <path fill="#005d97" stroke="#005d97" strokeWidth=".6" strokeLinejoin="round" d="M185 98.4l-41.8-62.9 1.2 23 41.3 64.7z"/>
      <path fill="#002842" stroke="#002842" strokeWidth=".6" strokeLinejoin="round" d="M350.3 71.7l-.7 1.7-1.4 1.6-2.1 24.1 1.4-1.6 .7-1.8z"/>
      <path fill="#4c4c4b" stroke="#4c4c4b" strokeWidth=".6" strokeLinejoin="round" d="M100.1 75l-.5-1.7 2.1 24.1 .5 1.7z"/>
      <path fill="#002b46" stroke="#002b46" strokeWidth=".6" strokeLinejoin="round" d="M348.2 75l-2 1.3-2.1 24.2 2-1.4z"/>
      <path fill="#003759" stroke="#003759" strokeWidth=".6" strokeLinejoin="round" d="M346.2 76.3l-2.6 1.1-2 24.3 2.5-1.2z"/>
      <path fill="#00436d" stroke="#00436d" strokeWidth=".6" strokeLinejoin="round" d="M343.6 77.4l-3.1 .8-1.9 24.3 3-.8z"/>
      <path fill="#004774" stroke="#004774" strokeWidth=".6" strokeLinejoin="round" d="M340.5 78.2l-130.6 26.1 .2 25 128.5-26.8z"/>
      <path fill="#005f9b" stroke="#005f9b" strokeWidth=".6" strokeLinejoin="round" d="M186.6 100.1l-1.6-1.7 .7 24.8 1.6 1.8z"/>
      <path fill="#00629f" stroke="#00629f" strokeWidth=".6" strokeLinejoin="round" d="M188.9 101.7l-2.3-1.6 .7 24.9 2.2 1.7z"/>
      <path fill="#0064a3" stroke="#0064a3" strokeWidth=".6" strokeLinejoin="round" d="M194.9 104.1l-3.2-1-2.8-1.4 .6 25 2.8 1.3 3.2 1.1z"/>
      <path fill="#005f9b" stroke="#005f9b" strokeWidth=".6" strokeLinejoin="round" d="M198.5 104.7l-3.6-.6 .6 25 3.5 .6z"/>
      <path fill="#004c7c" stroke="#004c7c" strokeWidth=".6" strokeLinejoin="round" d="M209.9 104.3l-3.7 .6 .3 25 3.6-.6z"/>
      <path fill="#005a93" stroke="#005a93" strokeWidth=".6" strokeLinejoin="round" d="M202.3 105l-3.8-.3 .5 25 3.7 .3z"/>
      <path fill="#00568c" stroke="#00568c" strokeWidth=".6" strokeLinejoin="round" d="M206.2 104.9l-3.9 .1 .4 25 3.8-.1z"/>
      <path fill="#232323" stroke="#232323" strokeWidth=".6" strokeLinejoin="round" d="M382.9 103.3l-.6 2.1-1.5 1.8-2.8 25.1 1.5-1.9 .6-2.1z"/>
      <path fill="#4a4a49" stroke="#4a4a49" strokeWidth=".6" strokeLinejoin="round" d="M104.6 105.5l-3.6 .1 2.2 25 3.6-.1z"/>
      <path fill="#4e4e4e" stroke="#4e4e4e" strokeWidth=".6" strokeLinejoin="round" d="M108.1 105.7l-3.5-.2 2.2 25 3.4 .3z"/>
      <path fill="#424241" stroke="#424241" strokeWidth=".6" strokeLinejoin="round" d="M101 105.6l-3.5 .5 2.2 25 3.5-.5z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M111.4 106.3l-3.3-.6 2.1 25.1 3.2 .6z"/>
      <path fill="#575756" stroke="#575756" strokeWidth=".6" strokeLinejoin="round" d="M116.8 108.6l-2.5-1.3-2.9-1 2 25.1 2.9 1 2.5 1.3z"/>
      <path fill="#252525" stroke="#252525" strokeWidth=".6" strokeLinejoin="round" d="M380.8 107.2l-2.2 1.7-2.7 25.1 2.1-1.7z"/>
      <path fill="#545454" stroke="#545454" strokeWidth=".6" strokeLinejoin="round" d="M118.8 110.1l-2-1.5 2 25.1 1.9 1.6z"/>
      <path fill="#2f2f2f" stroke="#2f2f2f" strokeWidth=".6" strokeLinejoin="round" d="M378.6 108.9l-2.8 1.3-2.7 25.1 2.8-1.3z"/>
      <path fill="#3a3a39" stroke="#3a3a39" strokeWidth=".6" strokeLinejoin="round" d="M375.8 110.2l-3.3 1-2.7 25.1 3.3-1z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M120.1 111.8l-1.3-1.7 1.9 25.2 1.2 1.7z"/>
      <path fill="#505050" stroke="#505050" strokeWidth=".6" strokeLinejoin="round" d="M7 112.4l-.8-2.4 4 25.2 .7 2.4z"/>
      <path fill="#3e3e3d" stroke="#3e3e3d" strokeWidth=".6" strokeLinejoin="round" d="M97.5 106.1l-66.4 12.8 3.5 25.4 65.1-13.2z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M8.1 114.3l-1.1-1.9 3.9 25.2 1.1 2z"/>
      <path fill="#545454" stroke="#545454" strokeWidth=".6" strokeLinejoin="round" d="M9.9 116.1l-1.8-1.8 3.9 25.3 1.8 1.8z"/>
      <path fill="#3e3e3d" stroke="#3e3e3d" strokeWidth=".6" strokeLinejoin="round" d="M372.5 111.2l-57.8 12.4-1.7 25.5 56.8-12.8z"/>
      <path fill="#575756" stroke="#575756" strokeWidth=".6" strokeLinejoin="round" d="M15.4 118.6l-3-1.1-2.5-1.4 3.9 25.3 2.4 1.4 3.1 1.2z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M19 119.3l-3.6-.7 3.9 25.4 3.5 .7z"/>
      <path fill="#424241" stroke="#424241" strokeWidth=".6" strokeLinejoin="round" d="M31.1 118.9l-4.1 .5 3.6 25.4 4-.5z"/>
      <path fill="#4e4e4e" stroke="#4e4e4e" strokeWidth=".6" strokeLinejoin="round" d="M22.9 119.6l-3.9-.3 3.8 25.4 3.8 .3z"/>
      <path fill="#4a4a49" stroke="#4a4a49" strokeWidth=".6" strokeLinejoin="round" d="M27 119.4l-4.1 .2 3.7 25.4 4-.2z"/>
      <path fill="#3a3a39" stroke="#3a3a39" strokeWidth=".6" strokeLinejoin="round" d="M314.7 123.6l-3.2 .9-1.6 25.5 3.1-.9z"/>
      <path fill="#2f2f2f" stroke="#2f2f2f" strokeWidth=".6" strokeLinejoin="round" d="M311.5 124.5l-2.7 1.2-1.5 25.6 2.6-1.3z"/>
      <path fill="#252525" stroke="#252525" strokeWidth=".6" strokeLinejoin="round" d="M308.8 125.7l-2.2 1.6-1.5 25.6 2.2-1.6z"/>
      <path fill="#505050" stroke="#505050" strokeWidth=".6" strokeLinejoin="round" d="M139.1 147.8l-19-36 1.8 25.2 18.9 36.9z"/>
      <path fill="#232323" stroke="#232323" strokeWidth=".6" strokeLinejoin="round" d="M306.6 127.3l-1.6 1.8-.8 1.9-.2 2.1-1.5 25.8 .2-2.1 .9-2.1 1.5-1.8z"/>
      <path fill="#4a4a49" stroke="#4a4a49" strokeWidth=".6" strokeLinejoin="round" d="M238.8 140.8l-3.8 .2-.2 25.9 3.7-.1z"/>
      <path fill="#4e4e4e" stroke="#4e4e4e" strokeWidth=".6" strokeLinejoin="round" d="M242.6 141.1l-3.8-.3-.3 26 3.8 .3z"/>
      <path fill="#424241" stroke="#424241" strokeWidth=".6" strokeLinejoin="round" d="M235 141l-3.7 .5-.1 26 3.6-.6z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M246.2 141.8l-3.6-.7-.3 26 3.5 .7z"/>
      <path fill="#575756" stroke="#575756" strokeWidth=".6" strokeLinejoin="round" d="M252.6 144.3l-3-1.4-3.4-1.1-.4 26 3.4 1.1 2.9 1.5z"/>
      <path fill="#545454" stroke="#545454" strokeWidth=".6" strokeLinejoin="round" d="M255.1 146.1l-2.5-1.8-.5 26.1 2.4 1.8z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M256.9 148.1l-1.8-2-.6 26.1 1.8 2z"/>
      <path fill="#3e3e3d" stroke="#3e3e3d" strokeWidth=".6" strokeLinejoin="round" d="M231.3 141.5l-64.1 13.8 1.1 26.3 62.9-14.1z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M140.8 150l-1.7-2.2 1.7 26.1 1.6 2.3z"/>
      <path fill="#545454" stroke="#545454" strokeWidth=".6" strokeLinejoin="round" d="M143.2 152l-2.4-2 1.6 26.2 2.4 2.1z"/>
      <path fill="#575756" stroke="#575756" strokeWidth=".6" strokeLinejoin="round" d="M150 155l-3.7-1.3-3.1-1.7 1.6 26.3 3 1.7 3.7 1.3z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M154.1 155.8l-4.1-.8 1.5 26.3 4 .8z"/>
      <path fill="#424241" stroke="#424241" strokeWidth=".6" strokeLinejoin="round" d="M167.2 155.3l-4.3 .7 1.2 26.3 4.2-.7z"/>
      <path fill="#4e4e4e" stroke="#4e4e4e" strokeWidth=".6" strokeLinejoin="round" d="M158.5 156.1l-4.4-.3 1.4 26.3 4.3 .4z"/>
      <path fill="#4a4a49" stroke="#4a4a49" strokeWidth=".6" strokeLinejoin="round" d="M162.9 156l-4.4 .1 1.3 26.4 4.3-.2z"/>
      <path fill="#505050" stroke="#505050" strokeWidth=".6" strokeLinejoin="round" d="M286.1 187.9l-29.2-39.8-.6 26.1 28.6 40.8z"/>
      <path fill="#232323" stroke="#232323" strokeWidth=".6" strokeLinejoin="round" d="M340.2 183.2l-.9 2.5-1.7 2.2-2.3 27.1 1.7-2.3 .9-2.5z"/>
      <path fill="#252525" stroke="#252525" strokeWidth=".6" strokeLinejoin="round" d="M337.6 187.9l-2.4 2-2.3 27.1 2.4-2z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M288.3 190.3l-2.2-2.4-1.2 27.1 2.1 2.4z"/>
      <path fill="#2f2f2f" stroke="#2f2f2f" strokeWidth=".6" strokeLinejoin="round" d="M335.2 189.9l-3.1 1.6-2.2 27.2 3-1.7z"/>
      <path fill="#545454" stroke="#545454" strokeWidth=".6" strokeLinejoin="round" d="M291.2 192.4l-2.9-2.1-1.3 27.1 2.8 2.2z"/>
      <path fill="#3a3a39" stroke="#3a3a39" strokeWidth=".6" strokeLinejoin="round" d="M332.1 191.5l-3.7 1.2-2.1 27.2 3.6-1.2z"/>
      <path fill="#575756" stroke="#575756" strokeWidth=".6" strokeLinejoin="round" d="M298.6 195.5l-3.9-1.4-3.5-1.7-1.4 27.2 3.4 1.8 3.9 1.3z"/>
      <path fill="#3e3e3d" stroke="#3e3e3d" strokeWidth=".6" strokeLinejoin="round" d="M328.4 192.7l-12.8 3.1-1.8 27.3 12.5-3.2z"/>
      <path fill="#525252" stroke="#525252" strokeWidth=".6" strokeLinejoin="round" d="M302.9 196.4l-4.3-.9-1.5 27.2 4.2 .9z"/>
      <path fill="#424241" stroke="#424241" strokeWidth=".6" strokeLinejoin="round" d="M315.6 195.8l-4 .7-1.8 27.3 4-.7z"/>
      <path fill="#4e4e4e" stroke="#4e4e4e" strokeWidth=".6" strokeLinejoin="round" d="M307.2 196.7l-4.3-.3-1.6 27.2 4.2 .4z"/>
      <path fill="#4a4a49" stroke="#4a4a49" strokeWidth=".6" strokeLinejoin="round" d="M311.6 196.5l-4.4 .2-1.7 27.3 4.3-.2z"/>
      <path fill="#0077c2" d="M269 6.4l3-.3 3.1-.1 3.1 .2 3.1 .4 2.8 .7 2.5 .9 2.1 1.1 1.6 1.2 57.8 55.9 1.4 1.7 .7 1.8 .1 1.8-.7 1.7-1.4 1.6-2 1.3-2.6 1.1-3.1 .8-130.6 26.1-3.7 .6-3.9 .1-3.8-.3-3.6-.6-3.2-1-2.8-1.4-2.3-1.6-1.6-1.7-41.8-62.9-.7-1.5 0-1.5 .7-1.5 1.3-1.4 1.8-1.3 2.3-1.1 2.7-.9 3.1-.7z"/>
      <path fill="#676766" d="M100.4 34.7l3.3-.4 3.5-.1 3.3 .2 3.1 .5 2.8 .8 2.3 1 1.9 1.3 1.2 1.4 47.6 77.4 1.5 1.8 2.2 1.6 2.6 1.3 3.2 1 3.4 .7 3.7 .2 3.7-.1 3.6-.5 158.4-32.5 3.6-.6 3.9-.1 4 .3 3.9 .6 3.7 1 3.3 1.4 2.9 1.6 2.4 1.9 .8 .7 1.6 2 1 2.1 .1 2.1-.6 2.1-1.5 1.8-2.2 1.7-2.8 1.3-3.3 1-57.8 12.4-3.2 .9-2.7 1.2-2.2 1.6-1.6 1.8-.8 1.9-.2 2.1 .6 2.1 1.3 2.1 31.9 38.3 1.6 2.5 .8 2.5 0 2.6-.9 2.5-1.7 2.2-2.4 2-3.1 1.6-3.7 1.2-12.8 3.1-4 .7-4.4 .2-4.3-.3-4.3-.9-3.9-1.4-3.5-1.7-2.9-2.1-2.2-2.4-29.2-39.8-1.8-2-2.5-1.8-3-1.4-3.4-1.1-3.6-.7-3.8-.3-3.8 .2-3.7 .5-64.1 13.8-4.3 .7-4.4 .1-4.4-.3-4.1-.8-3.7-1.3-3.1-1.7-2.4-2-1.7-2.2-19-36-1.3-1.7-2-1.5-2.5-1.3-2.9-1-3.3-.6-3.5-.2-3.6 .1-3.5 .5-66.4 12.8-4.1 .5-4.1 .2-3.9-.3-3.6-.7-3-1.1-2.5-1.4-1.8-1.8-1.1-1.9-.8-2.4-.2-2 .5-2.1 1.3-2.1 2-1.9 2.7-1.8 3.1-1.6 3.5-1.2 3.8-.9 63.9-11.8 3.3-.7 3-1.1 2.5-1.3 2.1-1.5 1.5-1.7 .8-1.6 .1-1.7-.5-1.7-14.7-27.6-.4-1.6 .2-1.6 .8-1.6 1.6-1.6 2-1.3 2.6-1.2 3-1 3.2-.7z"/>
      <path fill="url(#mk-gl)" stroke="#fff" strokeOpacity=".3" strokeWidth=".9" d="M269 6.4l3-.3 3.1-.1 3.1 .2 3.1 .4 2.8 .7 2.5 .9 2.1 1.1 1.6 1.2 57.8 55.9 1.4 1.7 .7 1.8 .1 1.8-.7 1.7-1.4 1.6-2 1.3-2.6 1.1-3.1 .8-130.6 26.1-3.7 .6-3.9 .1-3.8-.3-3.6-.6-3.2-1-2.8-1.4-2.3-1.6-1.6-1.7-41.8-62.9-.7-1.5 0-1.5 .7-1.5 1.3-1.4 1.8-1.3 2.3-1.1 2.7-.9 3.1-.7zM100.4 34.7l3.3-.4 3.5-.1 3.3 .2 3.1 .5 2.8 .8 2.3 1 1.9 1.3 1.2 1.4 47.6 77.4 1.5 1.8 2.2 1.6 2.6 1.3 3.2 1 3.4 .7 3.7 .2 3.7-.1 3.6-.5 158.4-32.5 3.6-.6 3.9-.1 4 .3 3.9 .6 3.7 1 3.3 1.4 2.9 1.6 2.4 1.9 .8 .7 1.6 2 1 2.1 .1 2.1-.6 2.1-1.5 1.8-2.2 1.7-2.8 1.3-3.3 1-57.8 12.4-3.2 .9-2.7 1.2-2.2 1.6-1.6 1.8-.8 1.9-.2 2.1 .6 2.1 1.3 2.1 31.9 38.3 1.6 2.5 .8 2.5 0 2.6-.9 2.5-1.7 2.2-2.4 2-3.1 1.6-3.7 1.2-12.8 3.1-4 .7-4.4 .2-4.3-.3-4.3-.9-3.9-1.4-3.5-1.7-2.9-2.1-2.2-2.4-29.2-39.8-1.8-2-2.5-1.8-3-1.4-3.4-1.1-3.6-.7-3.8-.3-3.8 .2-3.7 .5-64.1 13.8-4.3 .7-4.4 .1-4.4-.3-4.1-.8-3.7-1.3-3.1-1.7-2.4-2-1.7-2.2-19-36-1.3-1.7-2-1.5-2.5-1.3-2.9-1-3.3-.6-3.5-.2-3.6 .1-3.5 .5-66.4 12.8-4.1 .5-4.1 .2-3.9-.3-3.6-.7-3-1.1-2.5-1.4-1.8-1.8-1.1-1.9-.8-2.4-.2-2 .5-2.1 1.3-2.1 2-1.9 2.7-1.8 3.1-1.6 3.5-1.2 3.8-.9 63.9-11.8 3.3-.7 3-1.1 2.5-1.3 2.1-1.5 1.5-1.7 .8-1.6 .1-1.7-.5-1.7-14.7-27.6-.4-1.6 .2-1.6 .8-1.6 1.6-1.6 2-1.3 2.6-1.2 3-1 3.2-.7z"/>
    </svg>
  );
}
