"use client"

export default function StickySearch() {
  return (
    <div className="sticky top-24">
      <div
        className="
          rounded-3xl bg-white p-6
          border border-slate-200
          shadow-lg
          hover:shadow-xl hover:-translate-y-0.5
          transition-all duration-300
        "
      >
        {/* Heading */}
        <h3 className="text-2xl font-bold text-slate-900 leading-snug">
          Experience The Best{" "}
          <span className="text-brandPurple">Car Services</span> Near You
        </h3>

        <p className="text-slate-500 mt-2 mb-6">
          Get instant quotes for your car service
        </p>

        {/* Form */}
        <div className="space-y-4">
          <select
            className="
              w-full rounded-xl border border-slate-300 px-4 py-3
              text-slate-700
              focus:outline-none focus:ring-2 focus:ring-brandPurple/40
              focus:border-brandPurple
              transition
            "
          >
            <option>MUMBAI</option>
          </select>

          <select
            className="
              w-full rounded-xl border border-slate-300 px-4 py-3
              text-slate-700
              focus:outline-none focus:ring-2 focus:ring-brandPurple/40
              focus:border-brandPurple
              transition
            "
          >
            <option>Select Your Car</option>
          </select>

          <input
            type="text"
            placeholder="Enter Mobile Number"
            className="
              w-full rounded-xl border border-slate-300 px-4 py-3
              text-slate-700
              focus:outline-none focus:ring-2 focus:ring-brandPurple/40
              focus:border-brandPurple
              transition
            "
          />
        </div>

        {/* CTA */}
        <button
          className="
            mt-6 w-full rounded-xl py-3 text-white font-semibold
            bg-gradient-to-r from-purple-600 to-purple-500
            hover:from-purple-700 hover:to-purple-600
            active:scale-[0.98]
            shadow-lg shadow-purple-600/30
            transition-all
          "
        >
          CHECK PRICES FOR FREE
        </button>

        {/* Divider */}
        <div className="my-6 border-t border-slate-200" />

        {/* Trust Stats */}
        <div className="flex items-center justify-between text-sm">
          <div>
            <div className="flex items-center gap-1 text-green-600 font-semibold">
              ★ 4.0/5
            </div>
            <p className="text-slate-500">150000+ Reviews</p>
          </div>

          <div className="text-right">
            <p className="text-slate-900 font-semibold">2 Million+</p>
            <p className="text-slate-500">Happy Customers</p>
          </div>
        </div>
      </div>
    </div>
  )
}
