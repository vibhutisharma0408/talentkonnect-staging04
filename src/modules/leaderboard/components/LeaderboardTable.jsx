'use client';
export default function LeaderboardTable() {
  const data = [
    { id: 1, name : 'Alice', score : 120 },
    { id: 2, name : 'Bob', score : 95 },
  ];

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h2 className="text-xl font-bold mb-2"> Leaderboard </h2>
      <table className="w-full table-auto border">
        <thead>
          <tr>
            <th className="border px-4 py-2"> Name </th>
            <th className="border px-4 py-2"> Score </th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user.id}>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
