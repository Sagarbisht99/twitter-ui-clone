"use client";
import React, { useState, useEffect } from "react";

const AVATAR_URLS = [
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "The Adviser",
    handle: "@TheTaxAdviser",
  },
  {
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7DCs0RF4l146RPy1fxiLnhtAd411t4Ptv6A&s",
    name: "Google",
    handle: "@Google",
  },
  {
    avatar: "https://images.pexels.com/photos/921646/pexels-photo-921646.jpeg",
    name: "Joshua Bonzo",
    handle: "@wordisbonz",
  },
];

export default function RightPanel() {
  const [followState, setFollowState] = useState(AVATAR_URLS.map(() => false));
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const toggleFollow = (index: number) => {
    const updated = [...followState];
    updated[index] = !updated[index];
    setFollowState(updated);
  };

  useEffect(() => {
    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }

    fetch("https://randomuser.me/api/?results=10")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.results.filter((user: any) =>
          `${user.name.first} ${user.name.last}`
            .toLowerCase()
            .includes(query.toLowerCase())
        );
        setSearchResults(filtered);
      });
  }, [query]);

  return (
    <aside className="w-[350px] hidden md:flex p-4 bg-black text-white  flex-col gap-4">
      {/* Search Input */}
      {/* Search Input + Results */}
      <div className="relative">
        <input
          type="text"
          className="w-full text-white rounded-full px-4 py-2 outline-none placeholder-gray-400 border border-gray-800 bg-black"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* Floating Search Results */}
        {searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-gray-900 rounded-xl p-2 z-50 shadow-lg max-h-60 overflow-y-auto border border-gray-800">
            {searchResults.map((user: any, idx: number) => (
              <div
                key={idx}
                onClick={() => {
                  setQuery(`${user.name.first} ${user.name.last}`);
                }}
                className="flex items-center gap-3 p-2 hover:bg-gray-800 rounded cursor-pointer"
              >
                <img
                  src={user.picture.thumbnail}
                  alt="avatar"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <div className="font-semibold">
                    {user.name.first} {user.name.last}
                  </div>
                  <div className="text-sm text-gray-400">
                    @{user.login.username}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Premium Section */}
      <div className="border-1 border-gray-800 rounded-2xl p-4">
        <div className="font-bold text-lg mb-2">Subscribe to Premium</div>
        <div className="text-gray-400 text-sm mb-3">
          Subscribe to unlock new features and if eligible, receive a share of
          revenue.
        </div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold w-full">
          Subscribe
        </button>
      </div>

      {/* Trending */}
      <div className="border-1 border-gray-800 rounded-2xl p-4">
        <div className="font-bold text-lg mb-2">What's happening</div>
        <div className="flex flex-col gap-2">
          {/* Trending Items */}
          <div>
            <div className="text-xs text-gray-400">Trending in India</div>
            <div className="font-semibold">#SandeepChoudhary24JulyLive</div>
            <div className="text-xs text-gray-400">1,733 posts</div>
          </div>
          <div>
            <div className="text-xs text-gray-400">Politics · Trending</div>
            <div className="font-semibold">#CongressAndCorruption</div>
            <div className="text-xs text-gray-400">—</div>
          </div>
          <div>
            <div className="text-xs text-gray-400">Politics · Trending</div>
            <div className="font-semibold">#JagdeepDhankar</div>
            <div className="text-xs text-gray-400">6,678 posts</div>
          </div>
          <div>
            <div className="text-xs text-gray-400">Politics · Trending</div>
            <div className="font-semibold">#कोई_और_बीचवाले</div>
            <div className="text-xs text-gray-400">—</div>
          </div>
        </div>
        <div className="text-blue-400 mt-2 cursor-pointer hover:underline">
          Show more
        </div>
      </div>

      {/* Who to Follow */}
      <div className="border-1 border-gray-800 rounded-2xl p-4">
        <div className="font-bold text-lg mb-2">Who to follow</div>
        {AVATAR_URLS.map((user, index) => (
          <div key={user.handle} className="flex items-center gap-3 mb-3">
            <img
              src={user.avatar}
              alt="avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="font-semibold">{user.name}</div>
              <div className="text-gray-400 text-sm">{user.handle}</div>
            </div>
            <button
              onClick={() => toggleFollow(index)}
              className="bg-white text-black rounded-full px-4 py-1 font-bold"
            >
              {followState[index] ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
