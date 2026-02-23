export default function PowerfullySimpleSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-[220px]">
        <div className="mb-16">
          <h2 className="text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] font-bold text-black mb-4">
            Powerfully simple.
          </h2>
          <p className="text-lg text-gray-500 max-w-[810px] leading-relaxed">
            Framer makes building professional sites easy, fast and fun while delivering best-in-class SEO, performance, and hosting.
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-[40px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Start with AI - Full width */}
          <div className="md:col-span-12 feature-card bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 text-white relative min-h-[500px]">
            <div className="p-10 relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Start with AI</h3>
                  <p className="text-white/80 max-w-[290px] text-[15px]">
                    Generate a beautiful first version of your site, then go in and customize.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-white/60">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-3/5">
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-[1272px]">
                <div className="bg-white/10 backdrop-blur-sm rounded-t-xl overflow-hidden">
                  <div className="flex items-center h-[60px] px-5 border-b border-white/10">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                      <div className="w-3 h-3 rounded-full bg-green-400/80" />
                    </div>
                    <div className="mx-auto bg-white/10 rounded-full px-6 py-1.5">
                      <span className="text-white/70 text-sm">https://chef.framer.ai</span>
                    </div>
                  </div>
                  <div className="h-[200px] bg-gradient-to-b from-orange-400/30 to-transparent flex items-end justify-center pb-8">
                    <span className="text-white/40 text-4xl font-bold">Share Recipes</span>
                  </div>
                </div>
                <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-4 w-[500px]">
                  <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" fill="white" />
                      </svg>
                    </div>
                    <span className="text-gray-400 text-sm flex-1" />
                    <button type="button" className="bg-black text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5L7 1Z" fill="white" />
                      </svg>
                      Start
                    </button>
                  </div>
                  <p className="text-gray-500 text-sm px-1">
                    A recipe site for professional chef Abi Roman. Use vivid colors and modern type. Give an overview of recipes in a grid.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Design & Layout */}
          <div className="md:col-span-7 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Design & Layout</h3>
                  <p className="text-gray-500 max-w-[290px] text-[15px]">
                    Use positioning options to fix topbars, sidebars, badges, and backgrounds.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <h4 className="text-3xl font-bold">Ship sites with style</h4>
              </div>
              <div className="mt-4 rounded-xl overflow-hidden bg-gradient-to-r from-blue-100 to-purple-100 h-[200px] relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/60 rounded-full" />
              </div>
            </div>
          </div>

          {/* Figma Plugin */}
          <div className="md:col-span-5 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Figma Plugin</h3>
                  <p className="text-gray-500 max-w-[274px] text-[15px]">
                    Copy and paste your web designs from Figma to Framer.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10 relative overflow-hidden flex-1">
              <div className="Hero-Section bg-gray-900 rounded-xl p-4 h-[280px] relative overflow-hidden">
                <div className="text-white">
                  <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs">
                    <span>Layers</span>
                    <span>Assets</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="text-gray-300">Desktop</div>
                    <div className="text-gray-400 pl-2">Hero</div>
                  </div>
                </div>
                <div className="absolute right-4 top-4 bg-white rounded-xl p-3 w-[280px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex gap-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[10px] text-gray-400 mx-auto">https://your-website.framer.website/</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-xl font-bold text-gray-900">Focal</p>
                    <div className="flex gap-2 mt-3">
                      <div className="w-1/2 h-[80px] bg-gray-200 rounded" />
                      <div className="w-1/2 h-[80px] bg-gray-200 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-5 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Navigation</h3>
                  <p className="text-gray-500 max-w-[261px] text-[15px]">
                    Visually structure your pages and link to them easily.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10">
              <div className="text-5xl md:text-6xl font-black mb-6">
                <span className="text-black">Default </span>
                <span className="text-gray-300">Hove</span>
              </div>
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-[260px]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium">Link Styles</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <hr className="mb-3" />
                <div className="space-y-2">
                  <div className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-gray-50">
                    <div className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-xs">+</div>
                    <span className="text-sm">New Style…</span>
                  </div>
                  <div className="flex items-center gap-2 py-1.5 px-2 rounded bg-gray-50">
                    <div className="w-5 h-5 rounded bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">A</div>
                    <span className="text-sm">Purple</span>
                    <span className="ml-auto text-xs text-gray-400">#9900FF</span>
                  </div>
                  <div className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-gray-50">
                    <div className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">A</div>
                    <span className="text-sm">Blue</span>
                    <span className="ml-auto text-xs text-framer-blue">Edit</span>
                  </div>
                  <div className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-gray-50">
                    <div className="w-5 h-5 rounded bg-blue-200 text-blue-800 flex items-center justify-center text-xs font-bold">A</div>
                    <span className="text-sm">Deep Blue</span>
                    <span className="ml-auto text-xs text-gray-400">#1300FF</span>
                  </div>
                  <div className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-gray-50">
                    <div className="w-5 h-5 rounded bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold">A</div>
                    <span className="text-sm">White</span>
                    <span className="ml-auto text-xs text-gray-400">#FFFFFF</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Effects */}
          <div className="md:col-span-7 feature-card bg-white min-h-[500px] relative overflow-hidden">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Effects</h3>
                  <p className="text-gray-500 max-w-[295px] text-[15px]">
                    Use powerful Scroll and Appear effects like Transforms and Parallax scrolling.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10 relative">
              <div className="text-6xl md:text-7xl font-black leading-none">
                <span className="bg-gradient-to-r from-purple-600 to-green-400 bg-clip-text text-transparent">NO CODE</span>
                <br />
                <span className="bg-gradient-to-r from-green-400 to-purple-600 bg-clip-text text-transparent">EFFECTS</span>
              </div>
              <div className="absolute right-10 top-0 bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-[200px]">
                <p className="text-xs font-semibold mb-3">Scroll Animation</p>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <span className="text-xs text-gray-500">Trigger</span>
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">On Appear</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-xs text-gray-500">Preset</span>
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">Scale In</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-xs text-gray-500">Enter</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-700">Effect</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CMS */}
          <div className="md:col-span-7 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">CMS</h3>
                  <p className="text-gray-500 max-w-[228px] text-[15px]">
                    Run a blog, list job openings, or manage your event schedule.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-6 overflow-hidden">
              <div className="bg-gray-50 rounded-xl p-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 font-medium text-gray-500">Title</th>
                      <th className="text-left py-3 font-medium text-gray-500">Date</th>
                      <th className="text-left py-3 font-medium text-gray-500">Tint</th>
                      <th className="text-left py-3 font-medium text-gray-500">Image</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 flex items-center gap-2">
                        <input type="checkbox" className="rounded" readOnly />
                        <span>How to Become a Better Web Designer</span>
                      </td>
                      <td className="py-3 text-gray-500">10 February 2023</td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-blue-500 rounded" />
                      </td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-gray-200 rounded" />
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 flex items-center gap-2">
                        <input type="checkbox" className="rounded" readOnly />
                        <span>How to Create a Website</span>
                      </td>
                      <td className="py-3 text-gray-500">18 January 2023</td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-yellow-400 rounded" />
                      </td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-gray-200 rounded" />
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 flex items-center gap-2">
                        <input type="checkbox" className="rounded" readOnly />
                        <span>Exploring Parallax Scrolling in Web Design</span>
                      </td>
                      <td className="py-3 text-gray-500">5 January 2023</td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-green-500 rounded" />
                      </td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-gray-200 rounded" />
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 flex items-center gap-2">
                        <input type="checkbox" className="rounded" readOnly />
                        <span>Building a Responsive Navigation</span>
                      </td>
                      <td className="py-3 text-gray-500">28 December 2022</td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-purple-500 rounded" />
                      </td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-gray-200 rounded" />
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 flex items-center gap-2">
                        <input type="checkbox" className="rounded" readOnly />
                        <span>How to Make Accessible...</span>
                      </td>
                      <td className="py-3 text-gray-500">16 December 2022</td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-red-400 rounded" />
                      </td>
                      <td className="py-3">
                        <div className="w-10 h-5 bg-gray-200 rounded" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="md:col-span-5 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">SEO</h3>
                  <p className="text-gray-500 max-w-[195px] text-[15px]">
                    Build lightning-fast, globally optimized sites.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10">
              <div className="flex items-end justify-center gap-8">
                <div className="text-center">
                  <div className="relative w-[140px] h-[140px]">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="60" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle cx="70" cy="70" r="60" fill="none" stroke="#22c55e" strokeWidth="8" strokeDasharray="358" strokeDashoffset="18" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-green-500">95</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="relative w-[170px] h-[170px]">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 170 170">
                      <circle cx="85" cy="85" r="73" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle cx="85" cy="85" r="73" fill="none" stroke="#22c55e" strokeWidth="8" strokeDasharray="459" strokeDashoffset="0" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-green-500">100</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="relative w-[140px] h-[140px]">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="60" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle cx="70" cy="70" r="60" fill="none" stroke="#22c55e" strokeWidth="8" strokeDasharray="358" strokeDashoffset="7" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-green-500">98</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Plugins */}
          <div className="md:col-span-5 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Plugins</h3>
                  <p className="text-gray-500 max-w-[133px] text-[15px]">
                    Connect your site to popular apps.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10">
              <div className="grid grid-cols-4 gap-3">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <polygon points="5,3 19,12 5,21" fill="#333" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-600">Video</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                      <path d="M8 0L20 8L8 14V0Z" fill="red" />
                      <rect width="8" height="14" fill="red" rx="1" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-600">YouTube</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <svg width="20" height="18" viewBox="0 0 24 24" fill="none">
                      <polygon points="5,3 19,12 5,21" fill="#1AB7EA" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-600">Vimeo</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <span className="text-xs font-bold text-teal-600">LOTTIE</span>
                  </div>
                  <span className="text-xs text-gray-600">Lottie</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <span className="text-lg">🎵</span>
                  </div>
                  <span className="text-xs text-gray-600">Spotify</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <span className="text-lg">🎙️</span>
                  </div>
                  <span className="text-xs text-gray-600">Podcasts</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <span className="text-lg">☁️</span>
                  </div>
                  <span className="text-xs text-gray-600">SoundCloud</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-[82px] h-[46px] rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <span className="text-lg">🎵</span>
                  </div>
                  <span className="text-xs text-gray-600">Apple Music</span>
                </div>
              </div>
            </div>
          </div>

          {/* Site Management */}
          <div className="md:col-span-7 feature-card bg-white min-h-[500px]">
            <div className="p-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold mb-2">Site Management</h3>
                  <p className="text-gray-500 max-w-[254px] text-[15px]">
                    Make sure your site looks great when it is shared.
                  </p>
                </div>
                <svg width="30" height="30" viewBox="0 0 30 30" className="text-gray-300">
                  <path d="M8 8L22 22M22 22V8M22 22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="px-10 pb-10 relative">
              <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between px-4 h-[60px] border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1">
                      <div className="w-[30px] h-[30px] rounded-full bg-blue-400 border-2 border-white" />
                      <div className="w-[30px] h-[30px] rounded-full bg-purple-400 border-2 border-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-md">Invite</span>
                    <span className="text-xs bg-framer-blue text-white px-3 py-1.5 rounded-md font-medium">Publish</span>
                  </div>
                </div>
                <div className="h-[280px] bg-gradient-to-b from-gray-50 to-white p-6 relative">
                  <div className="absolute right-4 top-4 bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-[280px]">
                    <p className="text-sm font-medium mb-3">Domains</p>
                    <div className="flex items-start gap-2 mb-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm">smart-gaps-203468.framer.app</p>
                        <p className="text-xs text-gray-400">Updated 2h ago · Floris Verloop</p>
                      </div>
                    </div>
                    <button type="button" className="w-full bg-gray-100 text-sm py-2 rounded-lg mb-3">
                      Update
                    </button>
                    <hr className="mb-3" />
                    <p className="text-sm font-medium mb-2">2 Changes</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-green-100" />
                          <span className="text-sm">Home</span>
                        </div>
                        <div className="flex -space-x-1">
                          <div className="w-5 h-5 rounded-full bg-blue-400 border border-white" />
                          <div className="w-5 h-5 rounded-full bg-purple-400 border border-white" />
                          <div className="w-5 h-5 rounded-full bg-gray-300 border border-white text-[8px] flex items-center justify-center">2</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-blue-100" />
                          <span className="text-sm">Topbar</span>
                        </div>
                        <div className="w-5 h-5 rounded-full bg-purple-400 border border-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
