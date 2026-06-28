export default function Quiz({
  activeList,
  direction,
  index,
  answer,
  setAnswer,
  check,
}: any) {
  if (!activeList) return null;

  const word = activeList.words[index];

  return (
    <div>
      <h2>{activeList.title}</h2>

      <h3>
        {direction === "front-back" ? word.front : word.back}
      </h3>

      <input
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button onClick={check}>Check</button>
    </div>
  );
}