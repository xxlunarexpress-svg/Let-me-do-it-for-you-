export default function RealityShiftVRGameConcept() {
  const jobs = [
    {
      title: "Mega Burger Employee",
      description:
        "Cook dangerous burgers, survive food fights, and manage mutant fast-food disasters.",
      events: [
        "Burger mutations",
        "Soda explosions",
        "Robot customer riots",
      ],
    },
    {
      title: "Space Mechanic",
      description:
        "Repair ships in zero gravity while alien creatures stalk the station.",
      events: [
        "Oxygen leaks",
        "Hull breaches",
        "Zero gravity accidents",
      ],
    },
    {
      title: "Haunted Hotel Receptionist",
      description:
        "Check in ghosts and survive paranormal hotel catastrophes.",
      events: [
        "Possessed elevators",
        "Ghost weddings",
        "Changing hallways",
      ],
    },
    {
      title: "Mad Scientist Assistant",
      description:
        "Run unstable experiments and stop dimensional meltdowns.",
      events: [
        "Time loops",
        "Monster escapes",
        "Portal storms",
      ],
    },
    {
      title: "Fantasy Blacksmith",
      description:
        "Forge magical weapons while dragons attack your workshop.",
      events: [
        "Living swords",
        "Forge overloads",
        "Dragon raids",
      ],
    },
  ];

  const bosses = [
    {
      name: "The CEO Protocol",
      power: "Controls corporate drones and giant robotic arms.",
    },
    {
      name: "The Kitchen King",
      power: "A mutated food monster formed from failed recipes.",
    },
    {
      name: "The Janitor",
      power: "A mysterious entity erasing corrupted simulations.",
    },
  ];

  const dlc = [
    "Time Travel Careers",
    "Zombie Hospital",
    "Pirate Ship Cook",
    "Hero Support Technician",
    "Deep Sea Research Base",
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-6xl font-black tracking-tight">
            REALITY SHIFT
          </h1>
          <p className="text-2xl text-gray-300">
            VR Job Simulator + Sci‑Fi Mystery Adventure
          </p>
          <div className="bg-zinc-900 rounded-3xl p-6 shadow-2xl border border-zinc-700">
            <p className="text-lg leading-relaxed">
              In the year 2145, robots replaced almost all human jobs.
              Inside a massive AI museum called CareerCore, players enter
              dangerous virtual simulations of ancient careers for
              entertainment. But something inside the system is becoming
              self-aware.
            </p>
          </div>
        </header>

        <section className="space-y-6">
          <h2 className="text-4xl font-bold">Playable Job Worlds</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl p-6 border border-zinc-700 hover:scale-105 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold mb-3">{job.title}</h3>

                <p className="text-gray-300 mb-4">{job.description}</p>

                <div>
                  <h4 className="font-semibold mb-2">Chaos Events</h4>
                  <ul className="space-y-2 text-gray-400">
                    {job.events.map((event, i) => (
                      <li key={i}>• {event}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-zinc-900 rounded-3xl p-8 border border-zinc-700 space-y-5">
          <h2 className="text-4xl font-bold">Core Gameplay Systems</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black rounded-2xl p-5">
              <h3 className="text-2xl font-semibold mb-3">
                Physics Interaction
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Grab almost every object</li>
                <li>• Throw and destroy props</li>
                <li>• Combine random items</li>
                <li>• Realistic VR hand tracking</li>
                <li>• Gesture-based controls</li>
              </ul>
            </div>

            <div className="bg-black rounded-2xl p-5">
              <h3 className="text-2xl font-semibold mb-3">
                Dynamic Disaster Engine
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Random workplace catastrophes</li>
                <li>• AI-generated customer behavior</li>
                <li>• Environmental destruction</li>
                <li>• Glitched reality events</li>
                <li>• Simulation corruption system</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}