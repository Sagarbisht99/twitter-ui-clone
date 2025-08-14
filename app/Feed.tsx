"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  FaRegImage,
  FaRegSmile,
  FaChartBar,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaComment,
  FaRetweet,
  FaHeart,
  FaEye,
  FaHashtag,
} from "react-icons/fa";
import { GiMagicBroom } from "react-icons/gi";
import { RiFileGifLine } from "react-icons/ri";

const AVATAR_URL = "https://randomuser.me/api/portraits/men/32.jpg";

const tweets = Array.from({ length: 100 }).map((_, i) => {
  const users = [
    {
      user: "Alice Johnson",
      handle: "@alicej",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      user: "Bob Smith",
      handle: "@bobsmith",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      user: "Charlie Lee",
      handle: "@charlielee",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    {
      user: "Diana Prince",
      handle: "@dianap",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      user: "Eve Torres",
      handle: "@evetorres",
      avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    },
    {
      user: "NASA",
      handle: "@nasa",
      avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    },
    {
      user: "Elon Musk",
      handle: "@elonmusk",
      avatar: "https://randomuser.me/api/portraits/men/7.jpg",
    },
    {
      user: "Sundar Pichai",
      handle: "@sundarp",
      avatar: "https://randomuser.me/api/portraits/men/8.jpg",
    },
    {
      user: "Ada Lovelace",
      handle: "@adal",
      avatar: "https://randomuser.me/api/portraits/women/9.jpg",
    },
    {
      user: "Grace Hopper",
      handle: "@gracehopper",
      avatar: "https://randomuser.me/api/portraits/women/10.jpg",
    },
  ];
  const user = users[i % users.length];
  const times = ["1m", "5m", "10m", "30m", "1h", "2h", "4h", "8h", "12h", "1d"];
  const texts = [
    "Excited to announce a new era of space exploration. We are working on breakthrough technologies that will make interplanetary travel more efficient, sustainable, and accessible for future generations.",
    "Just finished a 10k run and feeling absolutely fantastic. Running clears the mind, sharpens focus, and keeps the body energized. Everyone should embrace a healthy habit that pushes them beyond limits.",
    "Coffee is more than a beverage; it’s a ritual. That warm, aromatic cup in the morning sets the tone for a productive day. Whether coding, reading, or brainstorming, coffee fuels creativity and clarity.",
    "Check out this stunning sunset! The golden hues reflecting across the calm waters remind us how beautiful the natural world is. We should all take a moment to slow down and appreciate nature’s art.",
    "Working on a new project that combines AI, clean design, and seamless user experience. It’s early days but incredibly exciting. We can’t wait to share it with the world once it’s ready for launch.",
    "Reading a deep and insightful book on artificial intelligence. It covers ethical dilemmas, future risks, and how AI will reshape industries and societies. Highly recommend it to anyone curious about our future.",
    "Proud to support education through community programs, digital access, and mentorship. Education remains the most powerful tool to break cycles of poverty and create opportunity for future generations.",
    "What a game last night! The final minutes were intense, filled with edge-of-the-seat moments, great saves, and spectacular goals. Sports have the magic to unite people across cultures and borders.",
    "I’m traveling to Japan next week and my itinerary is packed! From Tokyo’s neon streets to Kyoto’s temples, and some amazing food in Osaka. Culture, tech, and tradition come together beautifully here.",
    "Learning React has been such a rewarding journey. From components and hooks to state management, it's all coming together. Can’t wait to start building more powerful, scalable front-end applications.",
  ];

  const tweetImages = [
    "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
  ];

  const tweetVideos = [
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
  ];

  const hasImage = i % 3 === 0;
  const hasVideo = i % 10 === 0;
  const image = hasImage ? tweetImages[i % tweetImages.length] : null;
  const video = hasVideo ? tweetVideos[i % tweetVideos.length] : null;
  const ad = i % 17 === 0;

  return {
    user: user.user,
    handle: user.handle,
    avatar: user.avatar,
    time: times[i % times.length],
    text: texts[i % texts.length],
    image,
    video,
    ad,
    stats: {
      replies: Math.floor(Math.random() * 1000).toLocaleString(),
      retweets: Math.floor(Math.random() * 5000).toLocaleString(),
      likes: Math.floor(Math.random() * 50000).toLocaleString(),
      views: `${(Math.random() * 20 + 1).toFixed(1)}M`,
    },
  };
});

const actionIcons = [
  <FaRegImage size={24} key="media" />,
  <RiFileGifLine size={24} key="gif" />,
  <FaChartBar size={24} key="poll" />,
  <FaRegSmile size={24} key="emoji" />,
  <FaCalendarAlt size={24} key="schedule" />,
  <FaMapMarkerAlt size={24} key="location" />,
];

export default function Feed() {
  const [visibleCount, setVisibleCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const [tweet, settweet] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (!mainRef.current) return;
      const el = mainRef.current as HTMLDivElement;
      if (
        el.scrollHeight - el.scrollTop - el.clientHeight < 200 &&
        !loading &&
        visibleCount < tweets.length
      ) {
        setLoading(true);
        setTimeout(() => {
          setVisibleCount((prev) => Math.min(prev + 10, tweets.length));
          setLoading(false);
        }, 800);
      }
    };
    const el = mainRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (el) {
        el.removeEventListener("scroll", handleScroll);
      }
    };
  }, [loading, visibleCount]);

  return (
    <main
      ref={mainRef}
      className="flex-1 max-w-xl border-x border-gray-800 h-screen overflow-y-auto bg-black text-white scrollbar-hide"
    >
      <div className="sticky top-0 z-10 bg-black border-b border-gray-800 p-4 flex items-center justify-between">
        <span className="text-xl font-bold">For you</span>
        <span className="text-gray-500">Following</span>
      </div>
      <div className="border-b border-gray-800 p-4">
        <div className="flex gap-3 items-start">
          <img
            src={AVATAR_URL}
            alt="avatar"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <input
              onChange={(e) => settweet(e.target.value)}
              value={tweet}
              className="w-full bg-black text-white text-lg placeholder-gray-500 outline-none"
              placeholder="What's happening?"
            />
            <div className="flex gap-2 mt-3">{actionIcons}</div>
          </div>
        </div>
        <div className="flex justify-end mt-3">
          <button
            className={`bg-blue-500 text-white px-6 py-2 rounded-full font-bold ${tweet ? "opacity-100" : "opacity-50"} ${!tweet && "cursor-not-allowed" }`}
          >
            Post
          </button>
        </div>
      </div>
      <div className="text-center text-blue-400 py-2 cursor-pointer hover:underline border-b border-gray-800">
        Show 70 posts
      </div>
      {Array.from({ length: visibleCount }).map((_, idx) => (
        <React.Fragment key={idx}>
          <div className="border-b border-gray-800 p-4 flex gap-3">
            <img
              src={tweets[idx].avatar}
              alt="avatar"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold">{tweets[idx].user}</span>
                <span className="text-gray-400">
                  {tweets[idx].handle} · {tweets[idx].time}
                </span>
                {tweets[idx].ad && (
                  <span className="ml-2 text-xs bg-gray-700 px-2 py-0.5 rounded text-yellow-400">
                    Ad
                  </span>
                )}
              </div>
              <div className="mt-1 mb-2 whitespace-pre-wrap">
                {tweets[idx].text}
              </div>
              {tweets[idx].image && (
                <img
                  src={tweets[idx].image}
                  alt="tweet-img"
                  className="rounded-xl w-full max-h-60 object-cover mb-2"
                />
              )}
              {tweets[idx].video && (
                <video
                  src={tweets[idx].video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="rounded-xl w-full max-h-60 object-cover mb-2"
                />
              )}
              <div className="flex gap-6 text-gray-500 text-sm">
                <span className="flex items-center gap-1">
                  <FaComment size={18} /> {tweets[idx].stats.replies}
                </span>
                <span className="flex items-center gap-1">
                  <FaRetweet size={18} /> {tweets[idx].stats.retweets}
                </span>
                <span className="flex items-center gap-1">
                  <FaHeart size={18} /> {tweets[idx].stats.likes}
                </span>
                <span className="flex items-center gap-1">
                  <FaEye size={18} /> {tweets[idx].stats.views}
                </span>
              </div>
            </div>
          </div>
        </React.Fragment>
      ))}
      {loading && visibleCount < tweets.length && (
        <div className="flex justify-center py-6">
          <svg
            className="animate-spin h-8 w-8 text-blue-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
        </div>
      )}
    </main>
  );
}
