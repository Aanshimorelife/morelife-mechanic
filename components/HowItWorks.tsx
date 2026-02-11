export default function HowItWorks() {
  return (
    <section className="pt-24">
      <h2 className="text-3xl font-bold text-slate-900 mb-4">
        How It Works
      </h2>

      <p className="text-slate-600 mb-12 max-w-2xl">
        Book trusted vehicle services in just a few simple steps.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Step 1 */}
        <div className="group rounded-2xl border-2 border-purple-600 p-6 hover:shadow-lg transition">
          <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold mb-4">
            1
          </div>
          <h3 className="font-bold text-xl mb-2 text-purple-600">
            Choose Your Service
          </h3>
          <p className="text-sm text-slate-600">
            Select car repair, bike repair, or emergency assistance.
          </p>
        </div>

        {/* Step 2 */}
        <div className="group rounded-2xl border-2 border-purple-600 p-6 hover:shadow-lg transition">
          <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold mb-4">
            2
          </div>
          <h3 className="font-bold text-xl mb-2 text-purple-600">
            Enter Your City
          </h3>
          <p className="text-sm text-slate-600">
            We find trusted mechanics near your location instantly.
          </p>
        </div>

        {/* Step 3 */}
        <div className="group rounded-2xl border-2 border-purple-600 p-6 hover:shadow-lg transition">
          <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold mb-4">
            3
          </div>
          <h3 className="font-bold text-xl mb-2 text-purple-600">
            Get It Fixed
          </h3>
          <p className="text-sm text-slate-600">
            Compare prices, book instantly, and relax.
          </p>
        </div>
      </div>
    </section>
  )
}