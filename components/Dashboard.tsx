export default function Dashboard({ lists }: any) {
  const totalWords = lists.reduce(
    (acc: number, l: any) => acc + l.words.length,
    0
  );

  return (
    <div style={{ padding: 10, background: '#f5f5f5', marginBottom: 20 }}>
      <h3>📊 Dashboard</h3>
      <p>Totaal lijsten: {lists.length}</p>
      <p>Totaal woorden: {totalWords}</p>
    </div>
  );
}
