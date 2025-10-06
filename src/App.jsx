import React, { useState } from "react";
import Navbar from "./components/Navbar";

const quizQuestions = [
  {
    question: "মেয়েদের স্বাধীনতা নিয়ে তোমার মন্তব্য কি?",
    options: ["একদম ঠিক পথে আছে", "ওরা স্বাধীন না হলে পৃথিবীই থেমে যেত", "স্বাধীনতা আছে, কিন্তু এখন একটু শান্ত হও লাগবে", "স্বাধীনতা মানে না বেশি, না কম"],
    answer: "স্বাধীনতা মানে না বেশি, না কম",
  },
  {
    question: "রাজনীতি মানে তোমার কাছে কী?",
    options: ["ফেসবুকে কমেন্ট করে দেশ বাঁচানো", "ভোটের সময় হঠাৎ দেশপ্রেম বেড়ে যাওয়া", "রাজনীতি মানেই চা খাওয়ার টপিক", "জনসেবা যদি উদ্দেশ্য হয়, তবেই রাজনীতি সার্থক"],
    answer: "জনসেবা যদি উদ্দেশ্য হয়, তবেই রাজনীতি সার্থক",
  },
  {
    question: "তুমি যদি প্রধানমন্ত্রী হতে, প্রথম কাজ কী করতে?",
    options: ["সব শুক্রবার ছুটি ঘোষণা করতাম", "দুর্নীতি বন্ধে শিক্ষা থেকে শুরু করতাম", "সংসদে টিকটক ব্যান করতাম", "সবার জন্য ফ্রি ওয়াই-ফাই দিতাম"],
    answer: "দুর্নীতি বন্ধে শিক্ষা থেকে শুরু করতাম",
  },
  {
    question: "ফেসবুকে রাজনীতি নিয়ে পোস্ট দিলে কী হয়?",
    options: ["ভিন্নমত থাকলেও শ্রদ্ধা রাখা — সেটাই আসল নাগরিকতা", "পুরা কমেন্ট সেকশনে যুদ্ধ লাগে", "একদল বলে দেশপ্রেমিক, আরেকদল “বাজে লোক", "পুরান বন্ধুরা আনফ্রেন্ড করে"],
    answer: "ভিন্নমত থাকলেও শ্রদ্ধা রাখা — সেটাই আসল নাগরিকতা",
  },
  {
    question: "দেশ উন্নত হবে কবে বলে মনে করো?",
    options: ["যখন ট্রাফিক জ্যাম কমবে", "যখন সবাই ঘুষের বদলে হাসি দেবে", "যখন প্রত্যেকে নিজ নিজ জায়গায় সৎ থাকবে", "যখন রাজনীতি কম, কাজ বেশি হবে"],
    answer: "যখন প্রত্যেকে নিজ নিজ জায়গায় সৎ থাকবে",
  },
  {
    question: "২১ ফেব্রুয়ারি কোন দিবস?",
    options: ["বিজয় দিবস", "স্বাধীনতা দিবস", "ভাষা দিবস", "নববর্ষ"],
    answer: "ভাষা দিবস",
  },
  {
    question: "ভোট দিতে কেমন লাগে?",
    options: ["সেলফি তুলতে মজা লাগে", "বুথে গিয়ে নাম ভুলে যাই", "কেউ জিজ্ঞেস করলে বলি আমি গোপনে ভোট দিয়েছি", "ভোট মানে দায়িত্ব, এটা ব্যবহার করা গর্বের"],
    answer: "ভোট মানে দায়িত্ব, এটা ব্যবহার করা গর্বের",
  },
  {
    question: "রাজনীতিবিদদের প্রতিশ্রুতি মানে কী?",
    options: ["সিনেমার ট্রেলারের মতো — বাস্তবতা ভিন্ন", "শুনে মনে হয়, এবার দেশ বদলে যাবে", "পাঁচ বছর পর মনে পড়ে, ওরা কি বলেছিল?", "ভালো নেতা মানেই কাজের প্রমাণ, কথার নয়"],
    answer: "ভালো নেতা মানেই কাজের প্রমাণ, কথার নয়",
  },
  {
    question: "নিউজ দেখলে কেমন লাগে?",
    options: ["প্রথমে উত্তেজনা, পরে হতাশা", "শুধু স্পোর্টস অংশ দেখি", "নিউজ মানেই ঝগড়া আর ব্রেকিং নিউজ", "সচেতন নাগরিক হতে খবর জানা দরকার"],
    answer: "সচেতন নাগরিক হতে খবর জানা দরকার",
  },
  {
    question: "তোমার মতে তরুণ প্রজন্ম রাজনীতিতে কেমন ভূমিকা রাখতে পারে?",
    options: ["শুধু মিম বানানোই যথেষ্ট", "ভোটের সময় হঠাৎ “পলিটিকাল এক্সপার্ট” হয়ে যাওয়া", "পরিবর্তন চাইলে অংশগ্রহণই প্রথম পদক্ষেপ", "ফেসবুক পোস্ট দিয়ে সরকার বদলানো চেষ্টা"],
    answer: "পরিবর্তন চাইলে অংশগ্রহণই প্রথম পদক্ষেপ",
  },
];

export default function FunPercentageQuiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (selected) => {
    setAnswers([...answers, selected]);

    const next = index + 1;
    if (next < quizQuestions.length) {
      setIndex(next);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setAnswers([]);
    setShowResult(false);
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((ans, i) => {
      if (ans === quizQuestions[i].answer) correct++;
    });
    return ((correct / quizQuestions.length) * 100).toFixed(0);
  };

  return (
 <div>
  <Navbar></Navbar>
     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 text-white p-4">
      <div className="bg-white text-gray-800 p-6 rounded-3xl shadow-2xl w-full max-w-md text-center transition-all duration-300">
        {!showResult ? (
          <>
         
            <h2 className="text-xl font-bold mb-3">
              প্রশ্ন {index + 1} / {quizQuestions.length}
            </h2>
            <h3 className="text-lg mb-4 font-semibold">
              {quizQuestions[index].question}
            </h3>

            <div className="grid gap-3">
              {quizQuestions[index].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(opt)}
                  className="bg-indigo-500 text-white py-2 rounded-xl hover:scale-105 hover:bg-indigo-600 transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
<div>
  <h2 className="text-2xl font-bold mb-3">🎉 কুইজ শেষ!</h2>
  <p className="text-lg mb-2">
    তোমার স্কোর:{" "}
    <span className="font-bold text-indigo-600">{calculateScore()}%</span>
  </p>

  <p className="text-3xl mt-3">
    {calculateScore() < 30
      ? "🔥 তুমি এখনো শাহবাগীর পথে নাই!"
      : calculateScore() < 40
      ? "🤔 তোমার মধ্যে শাহবাগীর উপদ্রব আছে!"
      : calculateScore() < 60
      ? "😎 তুমি অর্ধেক শাহবাগী!"
      : calculateScore() < 80
      ? "😅 তোমার মধ্যে শাহবাগীর রক্ত বইছে!"
      : "🏆 তুমি নিশ্চিত শাহবাগী!"}
  </p>

  <button
    onClick={restartQuiz}
    className="mt-5 bg-pink-500 text-white px-5 py-2 rounded-xl hover:bg-pink-600 transition-all"
  >
    আবার খেলো 🔁
  </button>
</div>

        )}
      </div>
    </div>
 </div>
  );
}
