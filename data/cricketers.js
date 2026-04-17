// data/cricketers.js
// All 102 ODI Career Statistics
// Stats are career ODI figures (approximate, based on publicly available records)

const cricketers = [

  // ===================== INDIA (30) =====================

  {
    id: 1, name: "Sachin Tendulkar", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 452, runs: 18426, balls: 21367, average: 44.83, strikeRate: 86.23, notOuts: 41, highestScore: 200, fours: 2016, sixes: 195, fifties: 96, hundreds: 49 },
    bowling: { innings: 154, balls: 8054, wickets: 154, bestBowling: { wickets: 5, runs: 32 }, average: 44.48, strikeRate: 52.30, catches: 140 }
  },
  {
    id: 2, name: "Virat Kohli", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 283, runs: 13906, balls: 15204, average: 58.07, strikeRate: 93.25, notOuts: 42, highestScore: 183, fours: 1203, sixes: 149, fifties: 72, hundreds: 50 },
    bowling: { innings: 16, balls: 478, wickets: 4, bestBowling: { wickets: 1, runs: 15 }, average: 71.25, strikeRate: 119.50, catches: 173 }
  },
  {
    id: 3, name: "MS Dhoni", country: "India", flag: "🇮🇳", role: "WK-Batsman",
    batting: { innings: 297, runs: 10773, balls: 12413, average: 50.57, strikeRate: 87.56, notOuts: 84, highestScore: 183, fours: 826, sixes: 229, fifties: 73, hundreds: 10 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 444 }
  },
  {
    id: 4, name: "Rohit Sharma", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 249, runs: 11132, balls: 12473, average: 48.67, strikeRate: 89.26, notOuts: 41, highestScore: 264, fours: 1240, sixes: 288, fifties: 61, hundreds: 31 },
    bowling: { innings: 27, balls: 678, wickets: 8, bestBowling: { wickets: 2, runs: 27 }, average: 51.37, strikeRate: 84.75, catches: 153 }
  },
  {
    id: 5, name: "Sourav Ganguly", country: "India", flag: "🇮🇳", role: "All-rounder",
    batting: { innings: 300, runs: 11363, balls: 13082, average: 41.02, strikeRate: 73.70, notOuts: 23, highestScore: 183, fours: 1214, sixes: 182, fifties: 72, hundreds: 22 },
    bowling: { innings: 111, balls: 3819, wickets: 100, bestBowling: { wickets: 5, runs: 16 }, average: 38.49, strikeRate: 38.19, catches: 100 }
  },
  {
    id: 6, name: "Rahul Dravid", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 318, runs: 10889, balls: 13869, average: 39.16, strikeRate: 71.23, notOuts: 39, highestScore: 153, fours: 1059, sixes: 42, fifties: 83, hundreds: 12 },
    bowling: { innings: 18, balls: 523, wickets: 4, bestBowling: { wickets: 2, runs: 43 }, average: 47.50, strikeRate: 130.75, catches: 196 }
  },
  {
    id: 7, name: "VVS Laxman", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 82, runs: 2338, balls: 2943, average: 30.10, strikeRate: 79.51, notOuts: 5, highestScore: 131, fours: 193, sixes: 30, fifties: 10, hundreds: 6 },
    bowling: { innings: 3, balls: 36, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 56 }
  },
  {
    id: 8, name: "Anil Kumble", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 162, runs: 938, balls: 1094, average: 7.74, strikeRate: 85.74, notOuts: 41, highestScore: 25, fours: 59, sixes: 5, fifties: 0, hundreds: 0 },
    bowling: { innings: 265, balls: 14496, wickets: 337, bestBowling: { wickets: 6, runs: 12 }, average: 30.89, strikeRate: 43.02, catches: 71 }
  },
  {
    id: 9, name: "Kapil Dev", country: "India", flag: "🇮🇳", role: "All-rounder",
    batting: { innings: 198, runs: 3783, balls: 4049, average: 23.79, strikeRate: 95.46, notOuts: 39, highestScore: 175, fours: 330, sixes: 88, fifties: 14, hundreds: 1 },
    bowling: { innings: 225, balls: 11202, wickets: 253, bestBowling: { wickets: 5, runs: 43 }, average: 27.45, strikeRate: 44.27, catches: 71 }
  },
  {
    id: 10, name: "Sunil Gavaskar", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 102, runs: 3092, balls: 4215, average: 35.13, strikeRate: 73.37, notOuts: 14, highestScore: 103, fours: 244, sixes: 3, fifties: 27, hundreds: 1 },
    bowling: { innings: 3, balls: 24, wickets: 1, bestBowling: { wickets: 1, runs: 6 }, average: 6.00, strikeRate: 24.00, catches: 22 }
  },
  {
    id: 11, name: "Virender Sehwag", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 245, runs: 8273, balls: 8791, average: 35.05, strikeRate: 104.33, notOuts: 9, highestScore: 219, fours: 1080, sixes: 200, fifties: 38, hundreds: 15 },
    bowling: { innings: 61, balls: 2364, wickets: 96, bestBowling: { wickets: 4, runs: 30 }, average: 47.86, strikeRate: 24.63, catches: 83 }
  },
  {
    id: 12, name: "Yuvraj Singh", country: "India", flag: "🇮🇳", role: "All-rounder",
    batting: { innings: 278, runs: 8701, balls: 9999, average: 36.55, strikeRate: 87.01, notOuts: 40, highestScore: 150, fours: 821, sixes: 355, fifties: 52, hundreds: 14 },
    bowling: { innings: 157, balls: 5765, wickets: 111, bestBowling: { wickets: 5, runs: 31 }, average: 38.68, strikeRate: 51.93, catches: 107 }
  },
  {
    id: 13, name: "Harbhajan Singh", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 55, runs: 787, balls: 904, average: 21.27, strikeRate: 87.06, notOuts: 18, highestScore: 52, fours: 75, sixes: 24, fifties: 1, hundreds: 0 },
    bowling: { innings: 236, balls: 12889, wickets: 269, bestBowling: { wickets: 5, runs: 31 }, average: 33.35, strikeRate: 47.91, catches: 94 }
  },
  {
    id: 14, name: "Zaheer Khan", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 79, runs: 673, balls: 881, average: 15.97, strikeRate: 76.39, notOuts: 37, highestScore: 34, fours: 72, sixes: 14, fifties: 0, hundreds: 0 },
    bowling: { innings: 195, balls: 10097, wickets: 282, bestBowling: { wickets: 5, runs: 42 }, average: 29.43, strikeRate: 35.80, catches: 70 }
  },
  {
    id: 15, name: "Jasprit Bumrah", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 8, runs: 26, balls: 29, average: 4.33, strikeRate: 89.66, notOuts: 2, highestScore: 10, fours: 2, sixes: 0, fifties: 0, hundreds: 0 },
    bowling: { innings: 85, balls: 4527, wickets: 149, bestBowling: { wickets: 6, runs: 19 }, average: 24.31, strikeRate: 30.38, catches: 10 }
  },
  {
    id: 16, name: "Ravindra Jadeja", country: "India", flag: "🇮🇳", role: "All-rounder",
    batting: { innings: 113, runs: 2531, balls: 2891, average: 36.22, strikeRate: 87.54, notOuts: 42, highestScore: 87, fours: 192, sixes: 74, fifties: 13, hundreds: 0 },
    bowling: { innings: 187, balls: 9568, wickets: 220, bestBowling: { wickets: 5, runs: 36 }, average: 36.99, strikeRate: 43.49, catches: 110 }
  },
  {
    id: 17, name: "R. Ashwin", country: "India", flag: "🇮🇳", role: "All-rounder",
    batting: { innings: 55, runs: 701, balls: 820, average: 20.62, strikeRate: 85.49, notOuts: 19, highestScore: 65, fours: 66, sixes: 10, fifties: 1, hundreds: 0 },
    bowling: { innings: 155, balls: 7853, wickets: 156, bestBowling: { wickets: 4, runs: 25 }, average: 33.22, strikeRate: 50.34, catches: 38 }
  },
  {
    id: 18, name: "Shikhar Dhawan", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 162, runs: 6793, balls: 7481, average: 44.11, strikeRate: 90.80, notOuts: 8, highestScore: 143, fours: 788, sixes: 91, fifties: 39, hundreds: 17 },
    bowling: { innings: 2, balls: 24, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 59 }
  },
  {
    id: 19, name: "KL Rahul", country: "India", flag: "🇮🇳", role: "WK-Batsman",
    batting: { innings: 114, runs: 4234, balls: 4858, average: 46.15, strikeRate: 87.14, notOuts: 21, highestScore: 112, fours: 398, sixes: 76, fifties: 26, hundreds: 6 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 112 }
  },
  {
    id: 20, name: "Hardik Pandya", country: "India", flag: "🇮🇳", role: "All-rounder",
    batting: { innings: 107, runs: 1995, balls: 1890, average: 28.50, strikeRate: 105.55, notOuts: 37, highestScore: 92, fours: 173, sixes: 78, fifties: 11, hundreds: 0 },
    bowling: { innings: 105, balls: 4826, wickets: 74, bestBowling: { wickets: 4, runs: 38 }, average: 42.01, strikeRate: 65.22, catches: 42 }
  },
  {
    id: 21, name: "Rishabh Pant", country: "India", flag: "🇮🇳", role: "WK-Batsman",
    batting: { innings: 60, runs: 1816, balls: 1966, average: 38.63, strikeRate: 92.37, notOuts: 13, highestScore: 125, fours: 186, sixes: 64, fifties: 13, hundreds: 2 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 88 }
  },
  {
    id: 22, name: "Suryakumar Yadav", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 65, runs: 2084, balls: 2046, average: 38.59, strikeRate: 101.86, notOuts: 11, highestScore: 117, fours: 222, sixes: 93, fifties: 13, hundreds: 3 },
    bowling: { innings: 2, balls: 18, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 19 }
  },
  {
    id: 23, name: "Shreyas Iyer", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 72, runs: 2621, balls: 3057, average: 44.42, strikeRate: 85.73, notOuts: 13, highestScore: 113, fours: 240, sixes: 74, fifties: 18, hundreds: 5 },
    bowling: { innings: 3, balls: 42, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 22 }
  },
  {
    id: 24, name: "Mohammed Shami", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 42, runs: 122, balls: 116, average: 5.33, strikeRate: 105.17, notOuts: 19, highestScore: 25, fours: 9, sixes: 4, fifties: 0, hundreds: 0 },
    bowling: { innings: 90, balls: 4865, wickets: 195, bestBowling: { wickets: 5, runs: 69 }, average: 25.33, strikeRate: 24.94, catches: 15 }
  },
  {
    id: 25, name: "Kuldeep Yadav", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 22, runs: 138, balls: 162, average: 10.62, strikeRate: 85.19, notOuts: 9, highestScore: 25, fours: 12, sixes: 3, fifties: 0, hundreds: 0 },
    bowling: { innings: 95, balls: 5036, wickets: 179, bestBowling: { wickets: 6, runs: 25 }, average: 22.80, strikeRate: 28.13, catches: 17 }
  },
  {
    id: 26, name: "Yuzvendra Chahal", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 11, runs: 57, balls: 74, average: 7.13, strikeRate: 77.03, notOuts: 3, highestScore: 18, fours: 4, sixes: 1, fifties: 0, hundreds: 0 },
    bowling: { innings: 82, balls: 4273, wickets: 121, bestBowling: { wickets: 6, runs: 42 }, average: 27.46, strikeRate: 35.31, catches: 22 }
  },
  {
    id: 27, name: "Ajinkya Rahane", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 82, runs: 2962, balls: 3481, average: 43.56, strikeRate: 85.09, notOuts: 14, highestScore: 111, fours: 295, sixes: 29, fifties: 18, hundreds: 3 },
    bowling: { innings: 2, balls: 16, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 57 }
  },
  {
    id: 28, name: "Cheteshwar Pujara", country: "India", flag: "🇮🇳", role: "Batsman",
    batting: { innings: 4, runs: 51, balls: 62, average: 25.50, strikeRate: 82.26, notOuts: 2, highestScore: 19, fours: 5, sixes: 0, fifties: 0, hundreds: 0 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 2 }
  },
  {
    id: 29, name: "Sanju Samson", country: "India", flag: "🇮🇳", role: "WK-Batsman",
    batting: { innings: 35, runs: 1054, balls: 1104, average: 38.92, strikeRate: 95.47, notOuts: 7, highestScore: 108, fours: 110, sixes: 38, fifties: 5, hundreds: 2 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 54 }
  },
  {
    id: 30, name: "Arshdeep Singh", country: "India", flag: "🇮🇳", role: "Bowler",
    batting: { innings: 10, runs: 28, balls: 33, average: 4.00, strikeRate: 84.85, notOuts: 3, highestScore: 7, fours: 1, sixes: 1, fifties: 0, hundreds: 0 },
    bowling: { innings: 62, balls: 3178, wickets: 90, bestBowling: { wickets: 5, runs: 37 }, average: 27.21, strikeRate: 35.31, catches: 15 }
  },

  // ===================== AUSTRALIA (15) =====================

  {
    id: 31, name: "Ricky Ponting", country: "Australia", flag: "🇦🇺", role: "Batsman",
    batting: { innings: 365, runs: 13704, balls: 15471, average: 42.03, strikeRate: 80.39, notOuts: 39, highestScore: 164, fours: 1231, sixes: 162, fifties: 82, hundreds: 30 },
    bowling: { innings: 49, balls: 1087, wickets: 36, bestBowling: { wickets: 5, runs: 60 }, average: 38.27, strikeRate: 30.19, catches: 160 }
  },
  {
    id: 32, name: "Shane Warne", country: "Australia", flag: "🇦🇺", role: "Bowler",
    batting: { innings: 76, runs: 1018, balls: 1131, average: 17.69, strikeRate: 89.92, notOuts: 18, highestScore: 55, fours: 38, sixes: 22, fifties: 1, hundreds: 0 },
    bowling: { innings: 194, balls: 10642, wickets: 293, bestBowling: { wickets: 5, runs: 33 }, average: 25.73, strikeRate: 36.32, catches: 80 }
  },
  {
    id: 33, name: "Glenn McGrath", country: "Australia", flag: "🇦🇺", role: "Bowler",
    batting: { innings: 51, runs: 115, balls: 169, average: 3.59, strikeRate: 68.05, notOuts: 19, highestScore: 11, fours: 8, sixes: 0, fifties: 0, hundreds: 0 },
    bowling: { innings: 249, balls: 12970, wickets: 381, bestBowling: { wickets: 7, runs: 15 }, average: 22.02, strikeRate: 34.05, catches: 37 }
  },
  {
    id: 34, name: "Steve Waugh", country: "Australia", flag: "🇦🇺", role: "All-rounder",
    batting: { innings: 288, runs: 7569, balls: 9732, average: 32.90, strikeRate: 75.17, notOuts: 58, highestScore: 120, fours: 610, sixes: 99, fifties: 45, hundreds: 3 },
    bowling: { innings: 167, balls: 5542, wickets: 195, bestBowling: { wickets: 4, runs: 34 }, average: 34.67, strikeRate: 28.42, catches: 111 }
  },
  {
    id: 35, name: "Adam Gilchrist", country: "Australia", flag: "🇦🇺", role: "WK-Batsman",
    batting: { innings: 279, runs: 9619, balls: 9922, average: 35.89, strikeRate: 96.94, notOuts: 11, highestScore: 172, fours: 1080, sixes: 149, fifties: 55, hundreds: 16 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 472 }
  },
  {
    id: 36, name: "Matthew Hayden", country: "Australia", flag: "🇦🇺", role: "Batsman",
    batting: { innings: 154, runs: 6133, balls: 6923, average: 43.80, strikeRate: 88.58, notOuts: 14, highestScore: 181, fours: 724, sixes: 81, fifties: 29, hundreds: 10 },
    bowling: { innings: 1, balls: 12, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 72 }
  },
  {
    id: 37, name: "Brett Lee", country: "Australia", flag: "🇦🇺", role: "Bowler",
    batting: { innings: 130, runs: 997, balls: 869, average: 15.59, strikeRate: 114.73, notOuts: 68, highestScore: 49, fours: 94, sixes: 28, fifties: 0, hundreds: 0 },
    bowling: { innings: 221, balls: 11185, wickets: 380, bestBowling: { wickets: 5, runs: 22 }, average: 23.36, strikeRate: 29.43, catches: 53 }
  },
  {
    id: 38, name: "Steve Smith", country: "Australia", flag: "🇦🇺", role: "Batsman",
    batting: { innings: 127, runs: 4162, balls: 4981, average: 42.47, strikeRate: 83.55, notOuts: 30, highestScore: 164, fours: 380, sixes: 48, fifties: 24, hundreds: 11 },
    bowling: { innings: 44, balls: 1124, wickets: 26, bestBowling: { wickets: 3, runs: 26 }, average: 41.42, strikeRate: 43.23, catches: 52 }
  },
  {
    id: 39, name: "David Warner", country: "Australia", flag: "🇦🇺", role: "Batsman",
    batting: { innings: 161, runs: 6932, balls: 7327, average: 45.30, strikeRate: 95.22, notOuts: 8, highestScore: 179, fours: 768, sixes: 200, fifties: 39, hundreds: 18 },
    bowling: { innings: 1, balls: 12, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 63 }
  },
  {
    id: 40, name: "Mitchell Starc", country: "Australia", flag: "🇦🇺", role: "All-rounder",
    batting: { innings: 28, runs: 271, balls: 275, average: 13.55, strikeRate: 98.54, notOuts: 8, highestScore: 52, fours: 29, sixes: 7, fifties: 0, hundreds: 0 },
    bowling: { innings: 103, balls: 5429, wickets: 224, bestBowling: { wickets: 6, runs: 28 }, average: 23.32, strikeRate: 24.24, catches: 16 }
  },
  {
    id: 41, name: "Pat Cummins", country: "Australia", flag: "🇦🇺", role: "All-rounder",
    batting: { innings: 44, runs: 486, balls: 542, average: 19.44, strikeRate: 89.67, notOuts: 19, highestScore: 53, fours: 52, sixes: 9, fifties: 1, hundreds: 0 },
    bowling: { innings: 110, balls: 5824, wickets: 188, bestBowling: { wickets: 5, runs: 70 }, average: 28.15, strikeRate: 30.97, catches: 23 }
  },
  {
    id: 42, name: "Aaron Finch", country: "Australia", flag: "🇦🇺", role: "Batsman",
    batting: { innings: 144, runs: 5401, balls: 5876, average: 38.57, strikeRate: 91.92, notOuts: 5, highestScore: 153, fours: 558, sixes: 133, fifties: 30, hundreds: 17 },
    bowling: { innings: 2, balls: 30, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 55 }
  },
  {
    id: 43, name: "Josh Hazlewood", country: "Australia", flag: "🇦🇺", role: "Bowler",
    batting: { innings: 16, runs: 56, balls: 54, average: 6.22, strikeRate: 103.70, notOuts: 7, highestScore: 16, fours: 5, sixes: 1, fifties: 0, hundreds: 0 },
    bowling: { innings: 102, balls: 5269, wickets: 188, bestBowling: { wickets: 5, runs: 52 }, average: 25.37, strikeRate: 28.03, catches: 17 }
  },
  {
    id: 44, name: "Nathan Lyon", country: "Australia", flag: "🇦🇺", role: "All-rounder",
    batting: { innings: 22, runs: 89, balls: 127, average: 7.41, strikeRate: 70.08, notOuts: 10, highestScore: 26, fours: 8, sixes: 0, fifties: 0, hundreds: 0 },
    bowling: { innings: 20, balls: 895, wickets: 17, bestBowling: { wickets: 3, runs: 27 }, average: 35.12, strikeRate: 52.65, catches: 5 }
  },
  {
    id: 45, name: "Glenn Maxwell", country: "Australia", flag: "🇦🇺", role: "All-rounder",
    batting: { innings: 123, runs: 3941, balls: 3648, average: 36.47, strikeRate: 130.53, notOuts: 15, highestScore: 201, fours: 358, sixes: 188, fifties: 25, hundreds: 6 },
    bowling: { innings: 74, balls: 2602, wickets: 55, bestBowling: { wickets: 4, runs: 40 }, average: 50.78, strikeRate: 47.31, catches: 48 }
  },

  // ===================== ENGLAND (12) =====================

  {
    id: 46, name: "Ian Botham", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "All-rounder",
    batting: { innings: 111, runs: 2113, balls: 2358, average: 23.21, strikeRate: 79.22, notOuts: 20, highestScore: 79, fours: 188, sixes: 47, fifties: 9, hundreds: 0 },
    bowling: { innings: 113, balls: 6271, wickets: 145, bestBowling: { wickets: 4, runs: 31 }, average: 28.54, strikeRate: 43.25, catches: 33 }
  },
  {
    id: 47, name: "Alastair Cook", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "Batsman",
    batting: { innings: 92, runs: 3204, balls: 4011, average: 36.41, strikeRate: 79.88, notOuts: 4, highestScore: 137, fours: 302, sixes: 25, fifties: 26, hundreds: 5 },
    bowling: { innings: 1, balls: 12, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 44 }
  },
  {
    id: 48, name: "Kevin Pietersen", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "Batsman",
    batting: { innings: 134, runs: 4440, balls: 5086, average: 40.73, strikeRate: 87.31, notOuts: 25, highestScore: 130, fours: 443, sixes: 101, fifties: 25, hundreds: 9 },
    bowling: { innings: 22, balls: 617, wickets: 7, bestBowling: { wickets: 3, runs: 26 }, average: 44.14, strikeRate: 88.14, catches: 42 }
  },
  {
    id: 49, name: "Andrew Flintoff", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "All-rounder",
    batting: { innings: 138, runs: 3394, balls: 4206, average: 32.02, strikeRate: 80.70, notOuts: 32, highestScore: 123, fours: 344, sixes: 84, fifties: 18, hundreds: 3 },
    bowling: { innings: 142, balls: 6835, wickets: 168, bestBowling: { wickets: 5, runs: 19 }, average: 24.38, strikeRate: 40.68, catches: 55 }
  },
  {
    id: 50, name: "Graham Gooch", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "Batsman",
    batting: { innings: 122, runs: 4290, balls: 5335, average: 36.98, strikeRate: 80.42, notOuts: 6, highestScore: 142, fours: 437, sixes: 23, fifties: 23, hundreds: 8 },
    bowling: { innings: 36, balls: 852, wickets: 36, bestBowling: { wickets: 3, runs: 19 }, average: 30.83, strikeRate: 23.67, catches: 45 }
  },
  {
    id: 51, name: "Joe Root", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "Batsman",
    batting: { innings: 160, runs: 6207, balls: 7423, average: 49.65, strikeRate: 83.63, notOuts: 35, highestScore: 133, fours: 587, sixes: 68, fifties: 38, hundreds: 16 },
    bowling: { innings: 56, balls: 1631, wickets: 26, bestBowling: { wickets: 3, runs: 52 }, average: 45.50, strikeRate: 62.73, catches: 88 }
  },
  {
    id: 52, name: "Ben Stokes", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "All-rounder",
    batting: { innings: 98, runs: 2919, balls: 3211, average: 38.93, strikeRate: 90.90, notOuts: 23, highestScore: 102, fours: 267, sixes: 95, fifties: 21, hundreds: 3 },
    bowling: { innings: 89, balls: 4469, wickets: 74, bestBowling: { wickets: 5, runs: 61 }, average: 41.45, strikeRate: 60.39, catches: 56 }
  },
  {
    id: 53, name: "James Anderson", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "Bowler",
    batting: { innings: 53, runs: 265, balls: 396, average: 9.46, strikeRate: 66.92, notOuts: 25, highestScore: 16, fours: 21, sixes: 5, fifties: 0, hundreds: 0 },
    bowling: { innings: 194, balls: 9584, wickets: 269, bestBowling: { wickets: 5, runs: 23 }, average: 26.29, strikeRate: 35.63, catches: 52 }
  },
  {
    id: 54, name: "Stuart Broad", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "Bowler",
    batting: { innings: 53, runs: 376, balls: 408, average: 13.43, strikeRate: 92.16, notOuts: 23, highestScore: 45, fours: 30, sixes: 16, fifties: 0, hundreds: 0 },
    bowling: { innings: 121, balls: 6071, wickets: 178, bestBowling: { wickets: 5, runs: 23 }, average: 27.04, strikeRate: 34.11, catches: 26 }
  },
  {
    id: 55, name: "Jonny Bairstow", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "WK-Batsman",
    batting: { innings: 108, runs: 4142, balls: 4318, average: 43.60, strikeRate: 95.97, notOuts: 13, highestScore: 141, fours: 427, sixes: 89, fifties: 26, hundreds: 11 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 186 }
  },
  {
    id: 56, name: "Jos Buttler", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "WK-Batsman",
    batting: { innings: 160, runs: 4604, balls: 4874, average: 40.38, strikeRate: 94.47, notOuts: 46, highestScore: 150, fours: 381, sixes: 147, fifties: 30, hundreds: 8 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 175 }
  },
  {
    id: 57, name: "Moeen Ali", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", role: "All-rounder",
    batting: { innings: 98, runs: 1890, balls: 2132, average: 27.00, strikeRate: 88.69, notOuts: 28, highestScore: 128, fours: 173, sixes: 51, fifties: 7, hundreds: 2 },
    bowling: { innings: 103, balls: 5093, wickets: 151, bestBowling: { wickets: 6, runs: 29 }, average: 38.32, strikeRate: 33.73, catches: 70 }
  },

  // ===================== PAKISTAN (12) =====================

  {
    id: 58, name: "Imran Khan", country: "Pakistan", flag: "🇵🇰", role: "All-rounder",
    batting: { innings: 151, runs: 3709, balls: 5127, average: 33.41, strikeRate: 72.36, notOuts: 40, highestScore: 102, fours: 317, sixes: 44, fifties: 19, hundreds: 1 },
    bowling: { innings: 175, balls: 9657, wickets: 182, bestBowling: { wickets: 6, runs: 14 }, average: 26.61, strikeRate: 53.06, catches: 36 }
  },
  {
    id: 59, name: "Wasim Akram", country: "Pakistan", flag: "🇵🇰", role: "All-rounder",
    batting: { innings: 280, runs: 3717, balls: 3798, average: 16.52, strikeRate: 97.87, notOuts: 56, highestScore: 86, fours: 247, sixes: 135, fifties: 6, hundreds: 0 },
    bowling: { innings: 356, balls: 18186, wickets: 502, bestBowling: { wickets: 5, runs: 15 }, average: 23.52, strikeRate: 36.21, catches: 88 }
  },
  {
    id: 60, name: "Waqar Younis", country: "Pakistan", flag: "🇵🇰", role: "Bowler",
    batting: { innings: 85, runs: 788, balls: 927, average: 14.76, strikeRate: 85.01, notOuts: 32, highestScore: 37, fours: 85, sixes: 12, fifties: 0, hundreds: 0 },
    bowling: { innings: 262, balls: 13913, wickets: 416, bestBowling: { wickets: 7, runs: 36 }, average: 23.84, strikeRate: 33.45, catches: 42 }
  },
  {
    id: 61, name: "Inzamam-ul-Haq", country: "Pakistan", flag: "🇵🇰", role: "Batsman",
    batting: { innings: 350, runs: 11739, balls: 14901, average: 39.52, strikeRate: 74.29, notOuts: 46, highestScore: 137, fours: 943, sixes: 99, fifties: 83, hundreds: 10 },
    bowling: { innings: 3, balls: 78, wickets: 1, bestBowling: { wickets: 1, runs: 0 }, average: 36.00, strikeRate: 78.00, catches: 89 }
  },
  {
    id: 62, name: "Saeed Anwar", country: "Pakistan", flag: "🇵🇰", role: "Batsman",
    batting: { innings: 244, runs: 8824, balls: 10702, average: 39.21, strikeRate: 82.45, notOuts: 19, highestScore: 194, fours: 1113, sixes: 120, fifties: 43, hundreds: 20 },
    bowling: { innings: 3, balls: 72, wickets: 1, bestBowling: { wickets: 1, runs: 9 }, average: 9.00, strikeRate: 72.00, catches: 43 }
  },
  {
    id: 63, name: "Shoaib Akhtar", country: "Pakistan", flag: "🇵🇰", role: "Bowler",
    batting: { innings: 40, runs: 458, balls: 461, average: 15.79, strikeRate: 99.35, notOuts: 11, highestScore: 43, fours: 36, sixes: 24, fifties: 0, hundreds: 0 },
    bowling: { innings: 163, balls: 8564, wickets: 247, bestBowling: { wickets: 6, runs: 16 }, average: 24.97, strikeRate: 34.67, catches: 26 }
  },
  {
    id: 64, name: "Shahid Afridi", country: "Pakistan", flag: "🇵🇰", role: "All-rounder",
    batting: { innings: 369, runs: 8064, balls: 6948, average: 23.57, strikeRate: 116.09, notOuts: 31, highestScore: 124, fours: 669, sixes: 351, fifties: 39, hundreds: 6 },
    bowling: { innings: 395, balls: 17670, wickets: 395, bestBowling: { wickets: 7, runs: 12 }, average: 34.51, strikeRate: 44.73, catches: 116 }
  },
  {
    id: 65, name: "Mohammad Yousuf", country: "Pakistan", flag: "🇵🇰", role: "Batsman",
    batting: { innings: 273, runs: 9720, balls: 12021, average: 41.72, strikeRate: 80.86, notOuts: 40, highestScore: 141, fours: 867, sixes: 73, fifties: 64, hundreds: 15 },
    bowling: { innings: 20, balls: 633, wickets: 7, bestBowling: { wickets: 1, runs: 18 }, average: 68.14, strikeRate: 90.43, catches: 59 }
  },
  {
    id: 66, name: "Babar Azam", country: "Pakistan", flag: "🇵🇰", role: "Batsman",
    batting: { innings: 113, runs: 5798, balls: 6828, average: 59.16, strikeRate: 87.35, notOuts: 16, highestScore: 158, fours: 601, sixes: 62, fifties: 34, hundreds: 20 },
    bowling: { innings: 1, balls: 12, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 46 }
  },
  {
    id: 67, name: "Shaheen Afridi", country: "Pakistan", flag: "🇵🇰", role: "Bowler",
    batting: { innings: 14, runs: 68, balls: 76, average: 5.67, strikeRate: 89.47, notOuts: 2, highestScore: 16, fours: 5, sixes: 2, fifties: 0, hundreds: 0 },
    bowling: { innings: 61, balls: 3122, wickets: 122, bestBowling: { wickets: 6, runs: 35 }, average: 22.96, strikeRate: 25.59, catches: 14 }
  },
  {
    id: 68, name: "Mohammad Rizwan", country: "Pakistan", flag: "🇵🇰", role: "WK-Batsman",
    batting: { innings: 80, runs: 3207, balls: 3368, average: 53.45, strikeRate: 95.21, notOuts: 20, highestScore: 115, fours: 308, sixes: 53, fifties: 22, hundreds: 5 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 102 }
  },
  {
    id: 69, name: "Fakhar Zaman", country: "Pakistan", flag: "🇵🇰", role: "Batsman",
    batting: { innings: 84, runs: 3436, balls: 3736, average: 44.62, strikeRate: 91.97, notOuts: 7, highestScore: 210, fours: 393, sixes: 100, fifties: 16, hundreds: 7 },
    bowling: { innings: 1, balls: 60, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 16 }
  },

  // ===================== WEST INDIES (12) =====================

  {
    id: 70, name: "Vivian Richards", country: "West Indies", flag: "🌴", role: "All-rounder",
    batting: { innings: 167, runs: 6721, balls: 7452, average: 47.00, strikeRate: 90.19, notOuts: 24, highestScore: 189, fours: 594, sixes: 118, fifties: 45, hundreds: 11 },
    bowling: { innings: 72, balls: 2750, wickets: 118, bestBowling: { wickets: 6, runs: 41 }, average: 35.83, strikeRate: 23.31, catches: 100 }
  },
  {
    id: 71, name: "Brian Lara", country: "West Indies", flag: "🌴", role: "Batsman",
    batting: { innings: 289, runs: 10405, balls: 12725, average: 40.48, strikeRate: 79.54, notOuts: 23, highestScore: 169, fours: 1058, sixes: 121, fifties: 63, hundreds: 19 },
    bowling: { innings: 9, balls: 270, wickets: 4, bestBowling: { wickets: 2, runs: 33 }, average: 44.50, strikeRate: 67.50, catches: 120 }
  },
  {
    id: 72, name: "Clive Lloyd", country: "West Indies", flag: "🌴", role: "All-rounder",
    batting: { innings: 79, runs: 1977, balls: 2367, average: 31.40, strikeRate: 83.51, notOuts: 16, highestScore: 102, fours: 157, sixes: 14, fifties: 12, hundreds: 1 },
    bowling: { innings: 11, balls: 284, wickets: 8, bestBowling: { wickets: 2, runs: 39 }, average: 30.75, strikeRate: 35.50, catches: 39 }
  },
  {
    id: 73, name: "Malcolm Marshall", country: "West Indies", flag: "🌴", role: "All-rounder",
    batting: { innings: 123, runs: 1810, balls: 2022, average: 18.29, strikeRate: 89.51, notOuts: 42, highestScore: 66, fours: 145, sixes: 48, fifties: 2, hundreds: 0 },
    bowling: { innings: 136, balls: 7175, wickets: 157, bestBowling: { wickets: 7, runs: 22 }, average: 26.96, strikeRate: 45.70, catches: 18 }
  },
  {
    id: 74, name: "Curtly Ambrose", country: "West Indies", flag: "🌴", role: "Bowler",
    batting: { innings: 68, runs: 639, balls: 845, average: 16.38, strikeRate: 75.62, notOuts: 29, highestScore: 32, fours: 60, sixes: 9, fifties: 0, hundreds: 0 },
    bowling: { innings: 176, balls: 8508, wickets: 225, bestBowling: { wickets: 5, runs: 17 }, average: 24.12, strikeRate: 37.81, catches: 21 }
  },
  {
    id: 75, name: "Joel Garner", country: "West Indies", flag: "🌴", role: "Bowler",
    batting: { innings: 64, runs: 521, balls: 618, average: 18.60, strikeRate: 84.31, notOuts: 36, highestScore: 37, fours: 43, sixes: 21, fifties: 0, hundreds: 0 },
    bowling: { innings: 98, balls: 5330, wickets: 146, bestBowling: { wickets: 5, runs: 31 }, average: 18.84, strikeRate: 36.51, catches: 18 }
  },
  {
    id: 76, name: "Courtney Walsh", country: "West Indies", flag: "🌴", role: "Bowler",
    batting: { innings: 71, runs: 466, balls: 621, average: 11.65, strikeRate: 75.04, notOuts: 31, highestScore: 30, fours: 31, sixes: 14, fifties: 0, hundreds: 0 },
    bowling: { innings: 205, balls: 10822, wickets: 227, bestBowling: { wickets: 5, runs: 1 }, average: 30.47, strikeRate: 47.67, catches: 23 }
  },
  {
    id: 77, name: "Chris Gayle", country: "West Indies", flag: "🌴", role: "All-rounder",
    batting: { innings: 294, runs: 10480, balls: 11936, average: 37.83, strikeRate: 87.80, notOuts: 18, highestScore: 215, fours: 1027, sixes: 331, fifties: 54, hundreds: 25 },
    bowling: { innings: 145, balls: 6148, wickets: 167, bestBowling: { wickets: 5, runs: 46 }, average: 37.28, strikeRate: 36.82, catches: 108 }
  },
  {
    id: 78, name: "Shivnarine Chanderpaul", country: "West Indies", flag: "🌴", role: "Batsman",
    batting: { innings: 251, runs: 8778, balls: 11891, average: 41.60, strikeRate: 73.82, notOuts: 40, highestScore: 150, fours: 869, sixes: 64, fifties: 59, hundreds: 11 },
    bowling: { innings: 12, balls: 368, wickets: 4, bestBowling: { wickets: 2, runs: 51 }, average: 72.50, strikeRate: 92.00, catches: 57 }
  },
  {
    id: 79, name: "Dwayne Bravo", country: "West Indies", flag: "🌴", role: "All-rounder",
    batting: { innings: 149, runs: 2968, balls: 3213, average: 25.80, strikeRate: 92.37, notOuts: 34, highestScore: 112, fours: 261, sixes: 81, fifties: 12, hundreds: 2 },
    bowling: { innings: 171, balls: 7836, wickets: 199, bestBowling: { wickets: 6, runs: 55 }, average: 31.44, strikeRate: 39.38, catches: 66 }
  },
  {
    id: 80, name: "Kieron Pollard", country: "West Indies", flag: "🌴", role: "All-rounder",
    batting: { innings: 96, runs: 2812, balls: 2674, average: 34.29, strikeRate: 105.17, notOuts: 14, highestScore: 119, fours: 212, sixes: 129, fifties: 14, hundreds: 2 },
    bowling: { innings: 64, balls: 2648, wickets: 58, bestBowling: { wickets: 3, runs: 11 }, average: 47.10, strikeRate: 45.66, catches: 49 }
  },
  {
    id: 81, name: "Nicholas Pooran", country: "West Indies", flag: "🌴", role: "WK-Batsman",
    batting: { innings: 52, runs: 1523, balls: 1514, average: 37.14, strikeRate: 100.59, notOuts: 11, highestScore: 118, fours: 127, sixes: 62, fifties: 10, hundreds: 2 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 66 }
  },

  // ===================== SRI LANKA (9) =====================

  {
    id: 82, name: "Muttiah Muralitharan", country: "Sri Lanka", flag: "🇱🇰", role: "Bowler",
    batting: { innings: 88, runs: 674, balls: 975, average: 11.86, strikeRate: 69.12, notOuts: 31, highestScore: 33, fours: 52, sixes: 8, fifties: 0, hundreds: 0 },
    bowling: { innings: 350, balls: 18811, wickets: 534, bestBowling: { wickets: 7, runs: 30 }, average: 23.08, strikeRate: 35.23, catches: 67 }
  },
  {
    id: 83, name: "Kumar Sangakkara", country: "Sri Lanka", flag: "🇱🇰", role: "WK-Batsman",
    batting: { innings: 380, runs: 14234, balls: 17134, average: 41.98, strikeRate: 83.07, notOuts: 41, highestScore: 169, fours: 1432, sixes: 83, fifties: 93, hundreds: 25 },
    bowling: { innings: 1, balls: 6, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 383 }
  },
  {
    id: 84, name: "Mahela Jayawardene", country: "Sri Lanka", flag: "🇱🇰", role: "Batsman",
    batting: { innings: 418, runs: 12650, balls: 14815, average: 33.37, strikeRate: 85.38, notOuts: 40, highestScore: 120, fours: 1193, sixes: 105, fifties: 77, hundreds: 19 },
    bowling: { innings: 4, balls: 36, wickets: 1, bestBowling: { wickets: 1, runs: 18 }, average: 18.00, strikeRate: 36.00, catches: 218 }
  },
  {
    id: 85, name: "Arjuna Ranatunga", country: "Sri Lanka", flag: "🇱🇰", role: "Batsman",
    batting: { innings: 255, runs: 7456, balls: 10141, average: 35.84, strikeRate: 72.94, notOuts: 46, highestScore: 131, fours: 718, sixes: 71, fifties: 49, hundreds: 4 },
    bowling: { innings: 57, balls: 1900, wickets: 26, bestBowling: { wickets: 2, runs: 25 }, average: 44.08, strikeRate: 73.08, catches: 42 }
  },
  {
    id: 86, name: "Sanath Jayasuriya", country: "Sri Lanka", flag: "🇱🇰", role: "All-rounder",
    batting: { innings: 433, runs: 13430, balls: 14900, average: 32.36, strikeRate: 91.18, notOuts: 18, highestScore: 189, fours: 1562, sixes: 270, fifties: 68, hundreds: 28 },
    bowling: { innings: 296, balls: 14262, wickets: 323, bestBowling: { wickets: 6, runs: 29 }, average: 36.75, strikeRate: 44.15, catches: 123 }
  },
  {
    id: 87, name: "Lasith Malinga", country: "Sri Lanka", flag: "🇱🇰", role: "Bowler",
    batting: { innings: 79, runs: 293, balls: 336, average: 8.62, strikeRate: 87.20, notOuts: 45, highestScore: 37, fours: 20, sixes: 13, fifties: 0, hundreds: 0 },
    bowling: { innings: 226, balls: 11606, wickets: 338, bestBowling: { wickets: 6, runs: 38 }, average: 28.49, strikeRate: 34.33, catches: 27 }
  },
  {
    id: 88, name: "Angelo Mathews", country: "Sri Lanka", flag: "🇱🇰", role: "All-rounder",
    batting: { innings: 208, runs: 6985, balls: 8563, average: 42.06, strikeRate: 81.57, notOuts: 42, highestScore: 139, fours: 630, sixes: 68, fifties: 51, hundreds: 6 },
    bowling: { innings: 105, balls: 3997, wickets: 97, bestBowling: { wickets: 4, runs: 7 }, average: 38.32, strikeRate: 41.21, catches: 71 }
  },
  {
    id: 89, name: "Dimuth Karunaratne", country: "Sri Lanka", flag: "🇱🇰", role: "Batsman",
    batting: { innings: 57, runs: 1494, balls: 1866, average: 28.73, strikeRate: 80.06, notOuts: 5, highestScore: 101, fours: 175, sixes: 12, fifties: 9, hundreds: 1 },
    bowling: { innings: 1, balls: 12, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 11 }
  },
  {
    id: 90, name: "Wanindu Hasaranga", country: "Sri Lanka", flag: "🇱🇰", role: "All-rounder",
    batting: { innings: 33, runs: 468, balls: 500, average: 20.35, strikeRate: 93.60, notOuts: 10, highestScore: 38, fours: 37, sixes: 15, fifties: 0, hundreds: 0 },
    bowling: { innings: 59, balls: 3037, wickets: 93, bestBowling: { wickets: 6, runs: 35 }, average: 25.06, strikeRate: 32.65, catches: 14 }
  },

  // ===================== SOUTH AFRICA (9) =====================

  {
    id: 91, name: "Jacques Kallis", country: "South Africa", flag: "🇿🇦", role: "All-rounder",
    batting: { innings: 314, runs: 11579, balls: 14877, average: 44.36, strikeRate: 72.42, notOuts: 53, highestScore: 139, fours: 1175, sixes: 195, fifties: 86, hundreds: 17 },
    bowling: { innings: 235, balls: 10744, wickets: 273, bestBowling: { wickets: 5, runs: 30 }, average: 31.79, strikeRate: 39.36, catches: 133 }
  },
  {
    id: 92, name: "AB de Villiers", country: "South Africa", flag: "🇿🇦", role: "WK-Batsman",
    batting: { innings: 218, runs: 9577, balls: 10417, average: 53.50, strikeRate: 101.01, notOuts: 39, highestScore: 176, fours: 865, sixes: 197, fifties: 53, hundreds: 25 },
    bowling: { innings: 12, balls: 320, wickets: 5, bestBowling: { wickets: 2, runs: 35 }, average: 52.60, strikeRate: 64.00, catches: 155 }
  },
  {
    id: 93, name: "Graeme Smith", country: "South Africa", flag: "🇿🇦", role: "Batsman",
    batting: { innings: 192, runs: 6989, balls: 8406, average: 37.98, strikeRate: 83.14, notOuts: 13, highestScore: 141, fours: 759, sixes: 111, fifties: 47, hundreds: 10 },
    bowling: { innings: 2, balls: 60, wickets: 1, bestBowling: { wickets: 1, runs: 6 }, average: 9.00, strikeRate: 60.00, catches: 57 }
  },
  {
    id: 94, name: "Dale Steyn", country: "South Africa", flag: "🇿🇦", role: "Bowler",
    batting: { innings: 53, runs: 540, balls: 642, average: 16.36, strikeRate: 84.11, notOuts: 20, highestScore: 34, fours: 60, sixes: 15, fifties: 0, hundreds: 0 },
    bowling: { innings: 125, balls: 6482, wickets: 196, bestBowling: { wickets: 6, runs: 39 }, average: 25.95, strikeRate: 33.07, catches: 23 }
  },
  {
    id: 95, name: "Hashim Amla", country: "South Africa", flag: "🇿🇦", role: "Batsman",
    batting: { innings: 176, runs: 8113, balls: 9602, average: 49.46, strikeRate: 88.28, notOuts: 12, highestScore: 159, fours: 905, sixes: 87, fifties: 48, hundreds: 27 },
    bowling: { innings: 2, balls: 36, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 53 }
  },
  {
    id: 96, name: "Faf du Plessis", country: "South Africa", flag: "🇿🇦", role: "Batsman",
    batting: { innings: 138, runs: 5507, balls: 6353, average: 42.37, strikeRate: 86.68, notOuts: 8, highestScore: 185, fours: 489, sixes: 93, fifties: 35, hundreds: 12 },
    bowling: { innings: 1, balls: 18, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 79 }
  },
  {
    id: 97, name: "Quinton de Kock", country: "South Africa", flag: "🇿🇦", role: "WK-Batsman",
    batting: { innings: 148, runs: 6043, balls: 6645, average: 44.43, strikeRate: 90.94, notOuts: 12, highestScore: 178, fours: 655, sixes: 115, fifties: 33, hundreds: 16 },
    bowling: { innings: 0, balls: 0, wickets: 0, bestBowling: null, average: null, strikeRate: null, catches: 215 }
  },
  {
    id: 98, name: "Kagiso Rabada", country: "South Africa", flag: "🇿🇦", role: "Bowler",
    batting: { innings: 28, runs: 281, balls: 329, average: 13.38, strikeRate: 85.41, notOuts: 7, highestScore: 31, fours: 28, sixes: 8, fifties: 0, hundreds: 0 },
    bowling: { innings: 84, balls: 4219, wickets: 161, bestBowling: { wickets: 6, runs: 16 }, average: 23.13, strikeRate: 26.20, catches: 14 }
  },
  {
    id: 99, name: "Lungi Ngidi", country: "South Africa", flag: "🇿🇦", role: "Bowler",
    batting: { innings: 12, runs: 71, balls: 67, average: 7.88, strikeRate: 105.97, notOuts: 3, highestScore: 22, fours: 6, sixes: 3, fifties: 0, hundreds: 0 },
    bowling: { innings: 51, balls: 2614, wickets: 83, bestBowling: { wickets: 6, runs: 58 }, average: 26.23, strikeRate: 31.49, catches: 8 }
  },

  // ===================== NEW ZEALAND (3) =====================

  {
    id: 100, name: "Richard Hadlee", country: "New Zealand", flag: "🇳🇿", role: "All-rounder",
    batting: { innings: 70, runs: 1751, balls: 2059, average: 21.61, strikeRate: 85.04, notOuts: 19, highestScore: 79, fours: 123, sixes: 51, fifties: 4, hundreds: 0 },
    bowling: { innings: 115, balls: 6286, wickets: 158, bestBowling: { wickets: 5, runs: 25 }, average: 21.57, strikeRate: 39.78, catches: 28 }
  },
  {
    id: 101, name: "Kane Williamson", country: "New Zealand", flag: "🇳🇿", role: "All-rounder",
    batting: { innings: 155, runs: 6554, balls: 7762, average: 47.49, strikeRate: 80.05, notOuts: 11, highestScore: 148, fours: 642, sixes: 67, fifties: 40, hundreds: 13 },
    bowling: { innings: 51, balls: 1530, wickets: 37, bestBowling: { wickets: 4, runs: 22 }, average: 40.61, strikeRate: 41.35, catches: 58 }
  },
  {
    id: 102, name: "Trent Boult", country: "New Zealand", flag: "🇳🇿", role: "Bowler",
    batting: { innings: 36, runs: 353, balls: 412, average: 14.29, strikeRate: 85.68, notOuts: 12, highestScore: 41, fours: 38, sixes: 9, fifties: 0, hundreds: 0 },
    bowling: { innings: 107, balls: 5605, wickets: 180, bestBowling: { wickets: 7, runs: 34 }, average: 22.74, strikeRate: 31.14, catches: 26 }
  }

];

module.exports = cricketers;
