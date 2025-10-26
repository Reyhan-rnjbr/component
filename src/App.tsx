
import QuestionCard from "./Components/QuestionCard";
function App() {
  return (
    <main className="min-h-screen flex flex-col gap-10 items-center justify-start bg-slate-100 py-40">
      <h1 className="text-[#c59d5f] text-3xl font-bold capitalize ">
        general questions
      </h1>
      <section className="flex flex-col gap-4 items-center w-full">
        <QuestionCard title="Do You Accept All Major Credit Cards?">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est dolore illo
          dolores quia nemo doloribus quaerat, magni numquam repellat reprehenderit.
        </QuestionCard>

        <QuestionCard title="Do You Support Local Farmers?">
          We work with local farmers whenever possible to keep ingredients fresh and sustainable.
        </QuestionCard>

        <QuestionCard title="Do You Use Organic Ingredients?">
          Most of our produce is organic; availability may vary seasonally.
        </QuestionCard>
      </section>

       
    </main>
  );
}

export default App;
