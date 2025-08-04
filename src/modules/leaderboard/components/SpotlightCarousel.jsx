'use client';
export default function SpotlightCarousel() {
  const spotlight = [
    { id: 1, name: "Alice", avatar: "/avatar1.png" },
    { id: 2, name: "Bob", avatar: "/avatar2.png" },
  ];

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h2 className="text-xl font-bold mb-2">Spotlight</h2>
      <div className="flex gap-4">
        {spotlight.map(user => (
          <div key={user.id} className="text-center">
            <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full mx-auto" />
            <p>{user.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
