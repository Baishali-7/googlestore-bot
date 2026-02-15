import { useState } from "react";
import {
  MapPin,
  Clock,
  Users,
  Search,
  Navigation,
  CheckCircle,
} from "lucide-react";

const mockLocations = [
  {
    name: "IHOP - Downtown Main St",
    address: "123 Main Street",
    distance: "0.8 mi",
    waitTime: 5,
    rating: 4.5,
    open: true,
  },
  {
    name: "IHOP - Riverside Plaza",
    address: "456 River Road",
    distance: "2.3 mi",
    waitTime: 15,
    rating: 4.7,
    open: true,
  },
  {
    name: "IHOP - Westfield Mall",
    address: "789 Mall Blvd",
    distance: "3.1 mi",
    waitTime: 25,
    rating: 4.3,
    open: true,
  },
  {
    name: "IHOP - Airport Terminal B",
    address: "1000 Airport Way",
    distance: "5.6 mi",
    waitTime: 10,
    rating: 4.1,
    open: true,
  },
  {
    name: "IHOP - University Ave",
    address: "2020 University Ave",
    distance: "4.2 mi",
    waitTime: 0,
    rating: 4.8,
    open: false,
  },
];

const LocationFinder = () => {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [joinedWaitlist, setJoinedWaitlist] = useState(new Set());

  const filteredLocations = searched
    ? mockLocations.filter(
        (l) =>
          l.name.toLowerCase().includes(query.toLowerCase()) ||
          l.address.toLowerCase().includes(query.toLowerCase()) ||
          query.length < 2
      )
    : [];

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
  };

  const handleGeolocate = () => {
    setQuery("Current Location");
    setSearched(true);
    // Simple alert since sonner is removed
    alert("📍 Using your current location");
  };

  const joinWaitlist = (idx) => {
    setJoinedWaitlist((prev) => new Set(prev).add(idx));
    // Simple alert since sonner is removed
    alert(
      `🎉 You're on the waitlist!\nEstimated wait: ${mockLocations[idx].waitTime} mins at ${mockLocations[idx].name}`
    );
  };

  return (
    <section id="locations" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your <span className="text-blue-600">IHOP</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Locate the nearest IHOP, check wait times, and join the waitlist
            from your phone.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSearch} className="flex gap-2 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter city, zip, or address..."
                className="w-full bg-white border border-gray-200 rounded-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              type="button"
              onClick={handleGeolocate}
              className="px-4 py-3 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors text-gray-700"
              title="Use my location"
            >
              <Navigation className="w-4 h-4" />
            </button>
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
          </form>

          {searched && (
            <div className="space-y-4">
              {filteredLocations.map((loc, i) => (
                <div
                  key={i}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <h3 className="font-bold text-gray-900">{loc.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">
                        {loc.address} • {loc.distance}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-gray-600">
                          <Clock className="w-3 h-3" />
                          {loc.open ? `${loc.waitTime} min wait` : "Closed"}
                        </span>
                        <span className="flex items-center gap-1 text-gray-600">
                          <Users className="w-3 h-3" />⭐ {loc.rating}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            loc.open
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {loc.open ? "Open Now" : "Closed"}
                        </span>
                      </div>
                    </div>
                    {loc.open &&
                      (joinedWaitlist.has(i) ? (
                        <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                          <CheckCircle className="w-4 h-4" /> On Waitlist
                        </div>
                      ) : (
                        <button
                          onClick={() => joinWaitlist(i)}
                          className="px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors text-gray-700 font-medium flex-shrink-0"
                        >
                          Join Waitlist
                        </button>
                      ))}
                  </div>
                </div>
              ))}

              {filteredLocations.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">
                    No locations found matching your search.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LocationFinder;
