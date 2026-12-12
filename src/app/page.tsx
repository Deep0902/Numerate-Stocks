import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <div className="">
      {" "}
      <div className="flex justify-center px-4 py-8 sm:py-12">
        
        <main className="w-full max-w-7xl">
          
          <div className="mb-3 text-xs font-medium tracking-widest text-gray-500">NUMERATE STOCKS</div>

          <h1 className="mb-4 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
            Know what you actually keep.
          </h1>

          <p className="my-2 max-w-3xl text-base leading-relaxed text-gray-700">
            Two ways to look at a trade: what tax leaves you with, and what it takes to hit your number 😯
          </p>

          <p className="my-2 max-w-3xl text-sm leading-relaxed text-gray-500">
            SGST can be confusing at first. In India, SGST usually means State Goods and Services Tax, but in this calculator it is used as a simple tax estimate on stock gains so you can understand what you may actually keep after tax.
          </p>
          <br />

          <div className="mb-5 flex flex-wrap items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/60 px-3 py-2 text-sm">
          <a
            href="https://back-folio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-500 hover:text-blue-700 hover:underline"
            aria-label="Open Backfolio stock simulator in a new tab"
          >
            Want to try a trade first? Practise with virtual money on Backfolio ↗
          </a>
        </div>

          <div className="my-8 h-px w-full border-t border-dashed border-gray-300" />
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
