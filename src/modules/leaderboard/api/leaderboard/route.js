export async function GET() {
  return Response.json({
    spotlight: ['Alice', 'Bob', 'Carol'],
    leaderboard: [
      { name: 'Alice', score: 95 },
      { name: 'Bob', score: 90 },
      { name: 'Carol', score: 85 }
    ]
  });
}
