import LeadForm from './components/LeadForm';

function App() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] px-6 py-10 text-[#1B3022] md:px-12 lg:px-20">
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-stretch">
        <div className="flex flex-1 flex-col justify-center gap-8">
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
            The Taste of Home, Made Without Compromise.
          </h1>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {['Clean Kitchens', 'A2 Ghee', 'Zero Preservatives'].map((valueProp) => (
              <div
                key={valueProp}
                className="rounded-xl border border-[#9E4638]/20 bg-white p-4 text-center text-sm font-medium shadow-sm"
              >
                {valueProp}
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-1 items-center justify-center">
          <LeadForm />
        </div>
      </section>
    </main>
  );
}

export default App;
