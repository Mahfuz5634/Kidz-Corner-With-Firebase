import React from 'react';

const eventsData = [
  {
    title: "Back to School Sale",
    description: "Get up to 30% off on selected toys!",
    date: "2025-11-01",
  },
  {
    title: "Winter Toy Fest",
    description: "New arrivals and special discounts!",
    date: "2025-12-15",
  },
];

const UpcomingEvents = () => {
  return (
    <div className="max-w-6xl mx-auto p-5 my-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-[#239EAB]">Upcoming Events</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {eventsData.map((event, index) => (
          <div key={index} className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold">{event.title}</h3>
            <p className="text-gray-600 mt-2">{event.description}</p>
            <p className="text-sm mt-1 text-gray-400">Date: {event.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingEvents;
