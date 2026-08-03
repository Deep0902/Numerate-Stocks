import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <div className="">
      {" "}
      <div className="min-h-screen flex items-center justify-center px-6 py-12">
        <main className="w-full">
          <div className="text-s tracking-widest mb-4">NUMERATE STOCKS</div>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-4">
            Know what you actually keep.
          </h1>

          <p className="text-s leading-relaxed my-2">
            Two ways to look at a trade: what tax leaves you with, and what it takes to hit your number 😯
          </p>

          <p className="text-s leading-relaxed my-2">
            SGST can be confusing at first. In India, SGST usually means State Goods and Services Tax, but in this calculator it is used as a simple tax estimate on stock gains so you can understand what you may actually keep after tax.
          </p>

          <div className="h-px w-full border-t border-dashed mb-9" />
          <Calculator/>

          {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/netreturn">
              <button
                type="button"
                className="text-left border rounded-lg p-6 flex flex-col gap-2 w-full"
              >
                <div className="text-xs tracking-widest">AFTER-TAX</div>
                <h2 className="text-2xl font-semibold">Net Return</h2>
                <p className="text-sm leading-relaxed">
                  See your actual profit after short-term capital gains tax.
                </p>
                <div className="text-xs tracking-wide flex items-center gap-1 mt-2">
                  <span>Open</span>
                  <span>&rarr;</span>
                </div>
              </button>
            </Link>
            <Link href='/goalmatch'>
              <button
                type="button"
                className="text-left border rounded-lg p-6 flex flex-col gap-2 w-full"
              >
                <div className="text-xs tracking-widest">TARGET</div>
                <h2 className="text-2xl font-semibold">Goal Match</h2>
                <p className="text-sm leading-relaxed">
                  Find the exact profit % needed to clear your target cash.
                </p>
                <div className="text-xs tracking-wide flex items-center gap-1 mt-2">
                  <span>Open</span>
                  <span>&rarr;</span>
                </div>
              </button>
            </Link>
          </div> */}
        </main>
      </div>
    </div>
  );
}
