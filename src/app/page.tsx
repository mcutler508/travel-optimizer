import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-blue-100 text-sm font-medium">
              Free &middot; No login required
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Save $2,000+ on your next family trip using points{" "}
            <span className="text-blue-200">the right way</span>
          </h1>

          <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-lg mx-auto">
            Not sure what your points are worth? We&apos;ll show you — no
            expertise needed. Get a custom savings plan in 2 minutes.
          </p>

          <Link
            href="/plan"
            className="inline-block bg-white text-blue-700 font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Plan My Trip
          </Link>

          <p className="mt-6 text-blue-200 text-sm">
            Takes 2 minutes &middot; No credit card needed
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-blue-600 mb-2">$2,340</p>
            <p className="text-slate-600">Average savings per trip</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600 mb-2">3</p>
            <p className="text-slate-600">Custom strategies compared</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600 mb-2">2 min</p>
            <p className="text-slate-600">To get your results</p>
          </div>
        </div>
      </div>

      {/* Psychological Hook — The Cost of Not Knowing */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest text-center mb-6">
            The cost of paying full price
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white text-center leading-tight mb-6">
            The average family overpays{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              $1,200&ndash;$4,000
            </span>{" "}
            per vacation
          </h2>
          <p className="text-slate-400 text-center text-lg max-w-2xl mx-auto mb-14">
            Not because cheaper options don&apos;t exist — but because credit
            card rewards are deliberately confusing. You shouldn&apos;t need to
            study loyalty programs to save money on a family trip.
          </p>

          {/* Before / After comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-14">
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8">
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-4">
                Without points
              </p>
              <p className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                $8,000
              </p>
              <p className="text-slate-400 text-sm">
                Family of 5 &middot; Bahamas &middot; 10 nights
              </p>
              <div className="mt-5 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Flights</span>
                  <span className="text-slate-300">$3,200</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Hotel</span>
                  <span className="text-slate-300">$4,800</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-500/30 p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                SAVE 40%
              </div>
              <p className="text-green-400 text-xs font-semibold uppercase tracking-widest mb-4">
                With the right strategy
              </p>
              <p className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                $4,855
              </p>
              <p className="text-green-300/80 text-sm">
                Same trip &middot; same dates &middot; same family
              </p>
              <div className="mt-5 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Flights</span>
                  <span className="text-green-400 font-medium">
                    $0 (points)
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Hotel</span>
                  <span className="text-slate-300">$4,800</span>
                </div>
                <div className="flex justify-between text-sm border-t border-white/10 pt-2 mt-2">
                  <span className="text-green-400 font-semibold">
                    You keep
                  </span>
                  <span className="text-green-400 font-bold text-lg">
                    $3,145
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Loss-framing stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="text-center p-5 rounded-xl bg-white/5 border border-white/10">
              <p className="text-3xl font-extrabold text-amber-400">
                $48B+
              </p>
              <p className="text-slate-400 text-sm mt-1">
                in rewards points go unredeemed every year
              </p>
            </div>
            <div className="text-center p-5 rounded-xl bg-white/5 border border-white/10">
              <p className="text-3xl font-extrabold text-amber-400">
                23%
              </p>
              <p className="text-slate-400 text-sm mt-1">
                of cardholders never redeem a single point
              </p>
            </div>
            <div className="text-center p-5 rounded-xl bg-white/5 border border-white/10">
              <p className="text-3xl font-extrabold text-amber-400">
                71%
              </p>
              <p className="text-slate-400 text-sm mt-1">
                of Americans have a rewards card they&apos;re underusing
              </p>
            </div>
          </div>

          <p className="text-center text-slate-500 text-sm mt-8 max-w-xl mx-auto">
            You don&apos;t need to learn transfer partners, award charts, or
            loyalty program tricks. You just need to know how much you can save
            — and we&apos;ll tell you in 2 minutes.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-slate-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Tell us your trip
              </h3>
              <p className="text-sm text-slate-500">
                Where you&apos;re going, when, and how many travelers. Takes 30
                seconds.
              </p>
            </div>
            <div className="text-center">
              <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Enter your points
              </h3>
              <p className="text-sm text-slate-500">
                Select your credit cards and approximate balances. Don&apos;t have
                points? We&apos;ll show you what you&apos;re missing.
              </p>
            </div>
            <div className="text-center">
              <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">
                See your savings
              </h3>
              <p className="text-sm text-slate-500">
                Get 3 custom strategies showing exactly how to save. We do the
                math — you make the call.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link
              href="/plan"
              className="inline-block bg-blue-600 text-white font-semibold text-lg px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center">
        <p className="text-sm text-slate-500">
          TravelOptimizer &middot; Optimize how you pay for travel
        </p>
      </footer>
    </div>
  );
}
