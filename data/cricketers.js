const cricketers = [
  {
    "id": 1,
    "name": "Sachin Tendulkar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 452,
      "runs": 18426,
      "balls": 21367,
      "average": 44.83,
      "strikeRate": 86.23,
      "notOuts": 41,
      "highestScore": 200,
      "fifties": 96,
      "hundreds": 49
    },
    "bowling": {
      "innings": 154,
      "balls": 8054,
      "wickets": 154,
      "bestBowling": {
        "wickets": 5,
        "runs": 32
      },
      "average": 44.48,
      "catches": 140,
      "economy": 5.1
    }
  },
  {
    "id": 2,
    "name": "Virat Kohli",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 283,
      "runs": 13906,
      "balls": 15204,
      "average": 58.07,
      "strikeRate": 93.25,
      "notOuts": 42,
      "highestScore": 183,
      "fifties": 72,
      "hundreds": 50
    },
    "bowling": {
      "innings": 16,
      "balls": 478,
      "wickets": 4,
      "bestBowling": {
        "wickets": 1,
        "runs": 15
      },
      "average": 71.25,
      "catches": 173,
      "economy": 3.58
    }
  },
  {
    "id": 3,
    "name": "MS Dhoni",
    "country": "India",
    "flag": "🇮🇳",
    "role": "WK-Batsman",
    "batting": {
      "innings": 297,
      "runs": 10773,
      "balls": 12413,
      "average": 50.57,
      "strikeRate": 87.56,
      "notOuts": 84,
      "highestScore": 183,
      "fifties": 73,
      "hundreds": 10
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 444,
      "economy": null
    }
  },
  {
    "id": 4,
    "name": "Rohit Sharma",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 249,
      "runs": 11132,
      "balls": 12473,
      "average": 48.67,
      "strikeRate": 89.26,
      "notOuts": 41,
      "highestScore": 264,
      "fifties": 61,
      "hundreds": 31
    },
    "bowling": {
      "innings": 27,
      "balls": 678,
      "wickets": 8,
      "bestBowling": {
        "wickets": 2,
        "runs": 27
      },
      "average": 51.37,
      "catches": 153,
      "economy": 3.64
    }
  },
  {
    "id": 5,
    "name": "Sourav Ganguly",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 300,
      "runs": 11363,
      "balls": 13082,
      "average": 41.02,
      "strikeRate": 73.7,
      "notOuts": 23,
      "highestScore": 183,
      "fifties": 72,
      "hundreds": 22
    },
    "bowling": {
      "innings": 111,
      "balls": 3819,
      "wickets": 100,
      "bestBowling": {
        "wickets": 5,
        "runs": 16
      },
      "average": 38.49,
      "catches": 100,
      "economy": 6.05
    }
  },
  {
    "id": 6,
    "name": "Rahul Dravid",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 318,
      "runs": 10889,
      "balls": 13869,
      "average": 39.16,
      "strikeRate": 71.23,
      "notOuts": 39,
      "highestScore": 153,
      "fifties": 83,
      "hundreds": 12
    },
    "bowling": {
      "innings": 18,
      "balls": 523,
      "wickets": 4,
      "bestBowling": {
        "wickets": 2,
        "runs": 43
      },
      "average": 47.5,
      "catches": 196,
      "economy": 2.18
    }
  },
  {
    "id": 7,
    "name": "VVS Laxman",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 82,
      "runs": 2338,
      "balls": 2943,
      "average": 30.1,
      "strikeRate": 79.51,
      "notOuts": 5,
      "highestScore": 131,
      "fifties": 10,
      "hundreds": 6
    },
    "bowling": {
      "innings": 3,
      "balls": 36,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 56,
      "economy": 5.76
    }
  },
  {
    "id": 8,
    "name": "Anil Kumble",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 162,
      "runs": 938,
      "balls": 1094,
      "average": 7.74,
      "strikeRate": 85.74,
      "notOuts": 41,
      "highestScore": 25,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 265,
      "balls": 14496,
      "wickets": 337,
      "bestBowling": {
        "wickets": 6,
        "runs": 12
      },
      "average": 30.89,
      "catches": 71,
      "economy": 4.31
    }
  },
  {
    "id": 9,
    "name": "Kapil Dev",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 198,
      "runs": 3783,
      "balls": 4049,
      "average": 23.79,
      "strikeRate": 95.46,
      "notOuts": 39,
      "highestScore": 175,
      "fifties": 14,
      "hundreds": 1
    },
    "bowling": {
      "innings": 225,
      "balls": 11202,
      "wickets": 253,
      "bestBowling": {
        "wickets": 5,
        "runs": 43
      },
      "average": 27.45,
      "catches": 71,
      "economy": 3.72
    }
  },
  {
    "id": 10,
    "name": "Sunil Gavaskar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 102,
      "runs": 3092,
      "balls": 4215,
      "average": 35.13,
      "strikeRate": 73.37,
      "notOuts": 14,
      "highestScore": 103,
      "fifties": 27,
      "hundreds": 1
    },
    "bowling": {
      "innings": 3,
      "balls": 24,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 6
      },
      "average": 6,
      "catches": 22,
      "economy": 1.5
    }
  },
  {
    "id": 11,
    "name": "Virender Sehwag",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 245,
      "runs": 8273,
      "balls": 8791,
      "average": 35.05,
      "strikeRate": 104.33,
      "notOuts": 9,
      "highestScore": 219,
      "fifties": 38,
      "hundreds": 15
    },
    "bowling": {
      "innings": 61,
      "balls": 2364,
      "wickets": 96,
      "bestBowling": {
        "wickets": 4,
        "runs": 30
      },
      "average": 47.86,
      "catches": 83,
      "economy": 11.66
    }
  },
  {
    "id": 12,
    "name": "Yuvraj Singh",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 278,
      "runs": 8701,
      "balls": 9999,
      "average": 36.55,
      "strikeRate": 87.01,
      "notOuts": 40,
      "highestScore": 150,
      "fifties": 52,
      "hundreds": 14
    },
    "bowling": {
      "innings": 157,
      "balls": 5765,
      "wickets": 111,
      "bestBowling": {
        "wickets": 5,
        "runs": 31
      },
      "average": 38.68,
      "catches": 107,
      "economy": 4.47
    }
  },
  {
    "id": 13,
    "name": "Harbhajan Singh",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 55,
      "runs": 787,
      "balls": 904,
      "average": 21.27,
      "strikeRate": 87.06,
      "notOuts": 18,
      "highestScore": 52,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 236,
      "balls": 12889,
      "wickets": 269,
      "bestBowling": {
        "wickets": 5,
        "runs": 31
      },
      "average": 33.35,
      "catches": 94,
      "economy": 4.18
    }
  },
  {
    "id": 14,
    "name": "Zaheer Khan",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 79,
      "runs": 673,
      "balls": 881,
      "average": 15.97,
      "strikeRate": 76.39,
      "notOuts": 37,
      "highestScore": 34,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 195,
      "balls": 10097,
      "wickets": 282,
      "bestBowling": {
        "wickets": 5,
        "runs": 42
      },
      "average": 29.43,
      "catches": 70,
      "economy": 4.93
    }
  },
  {
    "id": 15,
    "name": "Jasprit Bumrah",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 8,
      "runs": 26,
      "balls": 29,
      "average": 4.33,
      "strikeRate": 89.66,
      "notOuts": 2,
      "highestScore": 10,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 85,
      "balls": 4527,
      "wickets": 149,
      "bestBowling": {
        "wickets": 6,
        "runs": 19
      },
      "average": 24.31,
      "catches": 10,
      "economy": 4.8
    }
  },
  {
    "id": 16,
    "name": "Ravindra Jadeja",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 113,
      "runs": 2531,
      "balls": 2891,
      "average": 36.22,
      "strikeRate": 87.54,
      "notOuts": 42,
      "highestScore": 87,
      "fifties": 13,
      "hundreds": 0
    },
    "bowling": {
      "innings": 187,
      "balls": 9568,
      "wickets": 220,
      "bestBowling": {
        "wickets": 5,
        "runs": 36
      },
      "average": 36.99,
      "catches": 110,
      "economy": 5.1
    }
  },
  {
    "id": 17,
    "name": "R. Ashwin",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 55,
      "runs": 701,
      "balls": 820,
      "average": 20.62,
      "strikeRate": 85.49,
      "notOuts": 19,
      "highestScore": 65,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 155,
      "balls": 7853,
      "wickets": 156,
      "bestBowling": {
        "wickets": 4,
        "runs": 25
      },
      "average": 33.22,
      "catches": 38,
      "economy": 3.96
    }
  },
  {
    "id": 18,
    "name": "Shikhar Dhawan",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 162,
      "runs": 6793,
      "balls": 7481,
      "average": 44.11,
      "strikeRate": 90.8,
      "notOuts": 8,
      "highestScore": 143,
      "fifties": 39,
      "hundreds": 17
    },
    "bowling": {
      "innings": 2,
      "balls": 24,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 59,
      "economy": 5.45
    }
  },
  {
    "id": 19,
    "name": "KL Rahul",
    "country": "India",
    "flag": "🇮🇳",
    "role": "WK-Batsman",
    "batting": {
      "innings": 114,
      "runs": 4234,
      "balls": 4858,
      "average": 46.15,
      "strikeRate": 87.14,
      "notOuts": 21,
      "highestScore": 112,
      "fifties": 26,
      "hundreds": 6
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 112,
      "economy": null
    }
  },
  {
    "id": 20,
    "name": "Hardik Pandya",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 107,
      "runs": 1995,
      "balls": 1890,
      "average": 28.5,
      "strikeRate": 105.55,
      "notOuts": 37,
      "highestScore": 92,
      "fifties": 11,
      "hundreds": 0
    },
    "bowling": {
      "innings": 105,
      "balls": 4826,
      "wickets": 74,
      "bestBowling": {
        "wickets": 4,
        "runs": 38
      },
      "average": 42.01,
      "catches": 42,
      "economy": 3.86
    }
  },
  {
    "id": 21,
    "name": "Rishabh Pant",
    "country": "India",
    "flag": "🇮🇳",
    "role": "WK-Batsman",
    "batting": {
      "innings": 60,
      "runs": 1816,
      "balls": 1966,
      "average": 38.63,
      "strikeRate": 92.37,
      "notOuts": 13,
      "highestScore": 125,
      "fifties": 13,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 88,
      "economy": null
    }
  },
  {
    "id": 22,
    "name": "Suryakumar Yadav",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 65,
      "runs": 2084,
      "balls": 2046,
      "average": 38.59,
      "strikeRate": 101.86,
      "notOuts": 11,
      "highestScore": 117,
      "fifties": 13,
      "hundreds": 3
    },
    "bowling": {
      "innings": 2,
      "balls": 18,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 19,
      "economy": 4.51
    }
  },
  {
    "id": 23,
    "name": "Shreyas Iyer",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 72,
      "runs": 2621,
      "balls": 3057,
      "average": 44.42,
      "strikeRate": 85.73,
      "notOuts": 13,
      "highestScore": 113,
      "fifties": 18,
      "hundreds": 5
    },
    "bowling": {
      "innings": 3,
      "balls": 42,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 22,
      "economy": 5.89
    }
  },
  {
    "id": 24,
    "name": "Mohammed Shami",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 42,
      "runs": 122,
      "balls": 116,
      "average": 5.33,
      "strikeRate": 105.17,
      "notOuts": 19,
      "highestScore": 25,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 90,
      "balls": 4865,
      "wickets": 195,
      "bestBowling": {
        "wickets": 5,
        "runs": 69
      },
      "average": 25.33,
      "catches": 15,
      "economy": 6.09
    }
  },
  {
    "id": 25,
    "name": "Kuldeep Yadav",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 22,
      "runs": 138,
      "balls": 162,
      "average": 10.62,
      "strikeRate": 85.19,
      "notOuts": 9,
      "highestScore": 25,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 95,
      "balls": 5036,
      "wickets": 179,
      "bestBowling": {
        "wickets": 6,
        "runs": 25
      },
      "average": 22.8,
      "catches": 17,
      "economy": 4.86
    }
  },
  {
    "id": 26,
    "name": "Yuzvendra Chahal",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 11,
      "runs": 57,
      "balls": 74,
      "average": 7.13,
      "strikeRate": 77.03,
      "notOuts": 3,
      "highestScore": 18,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 82,
      "balls": 4273,
      "wickets": 121,
      "bestBowling": {
        "wickets": 6,
        "runs": 42
      },
      "average": 27.46,
      "catches": 22,
      "economy": 4.67
    }
  },
  {
    "id": 27,
    "name": "Ajinkya Rahane",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 82,
      "runs": 2962,
      "balls": 3481,
      "average": 43.56,
      "strikeRate": 85.09,
      "notOuts": 14,
      "highestScore": 111,
      "fifties": 18,
      "hundreds": 3
    },
    "bowling": {
      "innings": 2,
      "balls": 16,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 57,
      "economy": 6.11
    }
  },
  {
    "id": 29,
    "name": "Sanju Samson",
    "country": "India",
    "flag": "🇮🇳",
    "role": "WK-Batsman",
    "batting": {
      "innings": 35,
      "runs": 1054,
      "balls": 1104,
      "average": 38.92,
      "strikeRate": 95.47,
      "notOuts": 7,
      "highestScore": 108,
      "fifties": 5,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 54,
      "economy": null
    }
  },
  {
    "id": 30,
    "name": "Arshdeep Singh",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 10,
      "runs": 28,
      "balls": 33,
      "average": 4,
      "strikeRate": 84.85,
      "notOuts": 3,
      "highestScore": 7,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 62,
      "balls": 3178,
      "wickets": 90,
      "bestBowling": {
        "wickets": 5,
        "runs": 37
      },
      "average": 27.21,
      "catches": 15,
      "economy": 4.62
    }
  },
  {
    "id": 31,
    "name": "Ricky Ponting",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 365,
      "runs": 13704,
      "balls": 15471,
      "average": 42.03,
      "strikeRate": 80.39,
      "notOuts": 39,
      "highestScore": 164,
      "fifties": 82,
      "hundreds": 30
    },
    "bowling": {
      "innings": 49,
      "balls": 1087,
      "wickets": 36,
      "bestBowling": {
        "wickets": 5,
        "runs": 60
      },
      "average": 38.27,
      "catches": 160,
      "economy": 7.61
    }
  },
  {
    "id": 32,
    "name": "Shane Warne",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 76,
      "runs": 1018,
      "balls": 1131,
      "average": 17.69,
      "strikeRate": 89.92,
      "notOuts": 18,
      "highestScore": 55,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 194,
      "balls": 10642,
      "wickets": 293,
      "bestBowling": {
        "wickets": 5,
        "runs": 33
      },
      "average": 25.73,
      "catches": 80,
      "economy": 4.25
    }
  },
  {
    "id": 33,
    "name": "Glenn McGrath",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 51,
      "runs": 115,
      "balls": 169,
      "average": 3.59,
      "strikeRate": 68.05,
      "notOuts": 19,
      "highestScore": 11,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 249,
      "balls": 12970,
      "wickets": 381,
      "bestBowling": {
        "wickets": 7,
        "runs": 15
      },
      "average": 22.02,
      "catches": 37,
      "economy": 3.88
    }
  },
  {
    "id": 34,
    "name": "Steve Waugh",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 288,
      "runs": 7569,
      "balls": 9732,
      "average": 32.9,
      "strikeRate": 75.17,
      "notOuts": 58,
      "highestScore": 120,
      "fifties": 45,
      "hundreds": 3
    },
    "bowling": {
      "innings": 167,
      "balls": 5542,
      "wickets": 195,
      "bestBowling": {
        "wickets": 4,
        "runs": 34
      },
      "average": 34.67,
      "catches": 111,
      "economy": 7.32
    }
  },
  {
    "id": 35,
    "name": "Adam Gilchrist",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "WK-Batsman",
    "batting": {
      "innings": 279,
      "runs": 9619,
      "balls": 9922,
      "average": 35.89,
      "strikeRate": 96.94,
      "notOuts": 11,
      "highestScore": 172,
      "fifties": 55,
      "hundreds": 16
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 472,
      "economy": null
    }
  },
  {
    "id": 36,
    "name": "Matthew Hayden",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 154,
      "runs": 6133,
      "balls": 6923,
      "average": 43.8,
      "strikeRate": 88.58,
      "notOuts": 14,
      "highestScore": 181,
      "fifties": 29,
      "hundreds": 10
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 72,
      "economy": 5.23
    }
  },
  {
    "id": 37,
    "name": "Brett Lee",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 130,
      "runs": 997,
      "balls": 869,
      "average": 15.59,
      "strikeRate": 114.73,
      "notOuts": 68,
      "highestScore": 49,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 221,
      "balls": 11185,
      "wickets": 380,
      "bestBowling": {
        "wickets": 5,
        "runs": 22
      },
      "average": 23.36,
      "catches": 53,
      "economy": 4.76
    }
  },
  {
    "id": 38,
    "name": "Steve Smith",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 127,
      "runs": 4162,
      "balls": 4981,
      "average": 42.47,
      "strikeRate": 83.55,
      "notOuts": 30,
      "highestScore": 164,
      "fifties": 24,
      "hundreds": 11
    },
    "bowling": {
      "innings": 44,
      "balls": 1124,
      "wickets": 26,
      "bestBowling": {
        "wickets": 3,
        "runs": 26
      },
      "average": 41.42,
      "catches": 52,
      "economy": 5.75
    }
  },
  {
    "id": 39,
    "name": "David Warner",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 161,
      "runs": 6932,
      "balls": 7327,
      "average": 45.3,
      "strikeRate": 95.22,
      "notOuts": 8,
      "highestScore": 179,
      "fifties": 39,
      "hundreds": 18
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 63,
      "economy": 4.69
    }
  },
  {
    "id": 40,
    "name": "Mitchell Starc",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 28,
      "runs": 271,
      "balls": 275,
      "average": 13.55,
      "strikeRate": 98.54,
      "notOuts": 8,
      "highestScore": 52,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 103,
      "balls": 5429,
      "wickets": 224,
      "bestBowling": {
        "wickets": 6,
        "runs": 28
      },
      "average": 23.32,
      "catches": 16,
      "economy": 5.77
    }
  },
  {
    "id": 41,
    "name": "Pat Cummins",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 44,
      "runs": 486,
      "balls": 542,
      "average": 19.44,
      "strikeRate": 89.67,
      "notOuts": 19,
      "highestScore": 53,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 110,
      "balls": 5824,
      "wickets": 188,
      "bestBowling": {
        "wickets": 5,
        "runs": 70
      },
      "average": 28.15,
      "catches": 23,
      "economy": 5.45
    }
  },
  {
    "id": 42,
    "name": "Aaron Finch",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 144,
      "runs": 5401,
      "balls": 5876,
      "average": 38.57,
      "strikeRate": 91.92,
      "notOuts": 5,
      "highestScore": 153,
      "fifties": 30,
      "hundreds": 17
    },
    "bowling": {
      "innings": 2,
      "balls": 30,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 55,
      "economy": 5.63
    }
  },
  {
    "id": 43,
    "name": "Josh Hazlewood",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 16,
      "runs": 56,
      "balls": 54,
      "average": 6.22,
      "strikeRate": 103.7,
      "notOuts": 7,
      "highestScore": 16,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 102,
      "balls": 5269,
      "wickets": 188,
      "bestBowling": {
        "wickets": 5,
        "runs": 52
      },
      "average": 25.37,
      "catches": 17,
      "economy": 5.43
    }
  },
  {
    "id": 45,
    "name": "Glenn Maxwell",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 123,
      "runs": 3941,
      "balls": 3648,
      "average": 36.47,
      "strikeRate": 130.53,
      "notOuts": 15,
      "highestScore": 201,
      "fifties": 25,
      "hundreds": 6
    },
    "bowling": {
      "innings": 74,
      "balls": 2602,
      "wickets": 55,
      "bestBowling": {
        "wickets": 4,
        "runs": 40
      },
      "average": 50.78,
      "catches": 48,
      "economy": 6.44
    }
  },
  {
    "id": 46,
    "name": "Ian Botham",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 111,
      "runs": 2113,
      "balls": 2358,
      "average": 23.21,
      "strikeRate": 79.22,
      "notOuts": 20,
      "highestScore": 79,
      "fifties": 9,
      "hundreds": 0
    },
    "bowling": {
      "innings": 113,
      "balls": 6271,
      "wickets": 145,
      "bestBowling": {
        "wickets": 4,
        "runs": 31
      },
      "average": 28.54,
      "catches": 33,
      "economy": 3.96
    }
  },
  {
    "id": 47,
    "name": "Alastair Cook",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 92,
      "runs": 3204,
      "balls": 4011,
      "average": 36.41,
      "strikeRate": 79.88,
      "notOuts": 4,
      "highestScore": 137,
      "fifties": 26,
      "hundreds": 5
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 44,
      "economy": 4.98
    }
  },
  {
    "id": 48,
    "name": "Kevin Pietersen",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 134,
      "runs": 4440,
      "balls": 5086,
      "average": 40.73,
      "strikeRate": 87.31,
      "notOuts": 25,
      "highestScore": 130,
      "fifties": 25,
      "hundreds": 9
    },
    "bowling": {
      "innings": 22,
      "balls": 617,
      "wickets": 7,
      "bestBowling": {
        "wickets": 3,
        "runs": 26
      },
      "average": 44.14,
      "catches": 42,
      "economy": 3
    }
  },
  {
    "id": 49,
    "name": "Andrew Flintoff",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 138,
      "runs": 3394,
      "balls": 4206,
      "average": 32.02,
      "strikeRate": 80.7,
      "notOuts": 32,
      "highestScore": 123,
      "fifties": 18,
      "hundreds": 3
    },
    "bowling": {
      "innings": 142,
      "balls": 6835,
      "wickets": 168,
      "bestBowling": {
        "wickets": 5,
        "runs": 19
      },
      "average": 24.38,
      "catches": 55,
      "economy": 3.6
    }
  },
  {
    "id": 50,
    "name": "Graham Gooch",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 122,
      "runs": 4290,
      "balls": 5335,
      "average": 36.98,
      "strikeRate": 80.42,
      "notOuts": 6,
      "highestScore": 142,
      "fifties": 23,
      "hundreds": 8
    },
    "bowling": {
      "innings": 36,
      "balls": 852,
      "wickets": 36,
      "bestBowling": {
        "wickets": 3,
        "runs": 19
      },
      "average": 30.83,
      "catches": 45,
      "economy": 7.81
    }
  },
  {
    "id": 51,
    "name": "Joe Root",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 160,
      "runs": 6207,
      "balls": 7423,
      "average": 49.65,
      "strikeRate": 83.63,
      "notOuts": 35,
      "highestScore": 133,
      "fifties": 38,
      "hundreds": 16
    },
    "bowling": {
      "innings": 56,
      "balls": 1631,
      "wickets": 26,
      "bestBowling": {
        "wickets": 3,
        "runs": 52
      },
      "average": 45.5,
      "catches": 88,
      "economy": 4.35
    }
  },
  {
    "id": 52,
    "name": "Ben Stokes",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 98,
      "runs": 2919,
      "balls": 3211,
      "average": 38.93,
      "strikeRate": 90.9,
      "notOuts": 23,
      "highestScore": 102,
      "fifties": 21,
      "hundreds": 3
    },
    "bowling": {
      "innings": 89,
      "balls": 4469,
      "wickets": 74,
      "bestBowling": {
        "wickets": 5,
        "runs": 61
      },
      "average": 41.45,
      "catches": 56,
      "economy": 4.12
    }
  },
  {
    "id": 53,
    "name": "James Anderson",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 53,
      "runs": 265,
      "balls": 396,
      "average": 9.46,
      "strikeRate": 66.92,
      "notOuts": 25,
      "highestScore": 16,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 194,
      "balls": 9584,
      "wickets": 269,
      "bestBowling": {
        "wickets": 5,
        "runs": 23
      },
      "average": 26.29,
      "catches": 52,
      "economy": 4.43
    }
  },
  {
    "id": 54,
    "name": "Stuart Broad",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 53,
      "runs": 376,
      "balls": 408,
      "average": 13.43,
      "strikeRate": 92.16,
      "notOuts": 23,
      "highestScore": 45,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 121,
      "balls": 6071,
      "wickets": 178,
      "bestBowling": {
        "wickets": 5,
        "runs": 23
      },
      "average": 27.04,
      "catches": 26,
      "economy": 4.76
    }
  },
  {
    "id": 55,
    "name": "Jonny Bairstow",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "WK-Batsman",
    "batting": {
      "innings": 108,
      "runs": 4142,
      "balls": 4318,
      "average": 43.6,
      "strikeRate": 95.97,
      "notOuts": 13,
      "highestScore": 141,
      "fifties": 26,
      "hundreds": 11
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 186,
      "economy": null
    }
  },
  {
    "id": 56,
    "name": "Jos Buttler",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "WK-Batsman",
    "batting": {
      "innings": 160,
      "runs": 4604,
      "balls": 4874,
      "average": 40.38,
      "strikeRate": 94.47,
      "notOuts": 46,
      "highestScore": 150,
      "fifties": 30,
      "hundreds": 8
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 175,
      "economy": null
    }
  },
  {
    "id": 57,
    "name": "Moeen Ali",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 98,
      "runs": 1890,
      "balls": 2132,
      "average": 27,
      "strikeRate": 88.69,
      "notOuts": 28,
      "highestScore": 128,
      "fifties": 7,
      "hundreds": 2
    },
    "bowling": {
      "innings": 103,
      "balls": 5093,
      "wickets": 151,
      "bestBowling": {
        "wickets": 6,
        "runs": 29
      },
      "average": 38.32,
      "catches": 70,
      "economy": 6.82
    }
  },
  {
    "id": 58,
    "name": "Imran Khan",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 151,
      "runs": 3709,
      "balls": 5127,
      "average": 33.41,
      "strikeRate": 72.36,
      "notOuts": 40,
      "highestScore": 102,
      "fifties": 19,
      "hundreds": 1
    },
    "bowling": {
      "innings": 175,
      "balls": 9657,
      "wickets": 182,
      "bestBowling": {
        "wickets": 6,
        "runs": 14
      },
      "average": 26.61,
      "catches": 36,
      "economy": 3.01
    }
  },
  {
    "id": 59,
    "name": "Wasim Akram",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 280,
      "runs": 3717,
      "balls": 3798,
      "average": 16.52,
      "strikeRate": 97.87,
      "notOuts": 56,
      "highestScore": 86,
      "fifties": 6,
      "hundreds": 0
    },
    "bowling": {
      "innings": 356,
      "balls": 18186,
      "wickets": 502,
      "bestBowling": {
        "wickets": 5,
        "runs": 15
      },
      "average": 23.52,
      "catches": 88,
      "economy": 3.9
    }
  },
  {
    "id": 60,
    "name": "Waqar Younis",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 85,
      "runs": 788,
      "balls": 927,
      "average": 14.76,
      "strikeRate": 85.01,
      "notOuts": 32,
      "highestScore": 37,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 262,
      "balls": 13913,
      "wickets": 416,
      "bestBowling": {
        "wickets": 7,
        "runs": 36
      },
      "average": 23.84,
      "catches": 42,
      "economy": 4.28
    }
  },
  {
    "id": 61,
    "name": "Inzamam-ul-Haq",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 350,
      "runs": 11739,
      "balls": 14901,
      "average": 39.52,
      "strikeRate": 74.29,
      "notOuts": 46,
      "highestScore": 137,
      "fifties": 83,
      "hundreds": 10
    },
    "bowling": {
      "innings": 3,
      "balls": 78,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 0
      },
      "average": 36,
      "catches": 89,
      "economy": 2.77
    }
  },
  {
    "id": 62,
    "name": "Saeed Anwar",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 244,
      "runs": 8824,
      "balls": 10702,
      "average": 39.21,
      "strikeRate": 82.45,
      "notOuts": 19,
      "highestScore": 194,
      "fifties": 43,
      "hundreds": 20
    },
    "bowling": {
      "innings": 3,
      "balls": 72,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 9
      },
      "average": 9,
      "catches": 43,
      "economy": 0.75
    }
  },
  {
    "id": 63,
    "name": "Shoaib Akhtar",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 40,
      "runs": 458,
      "balls": 461,
      "average": 15.79,
      "strikeRate": 99.35,
      "notOuts": 11,
      "highestScore": 43,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 163,
      "balls": 8564,
      "wickets": 247,
      "bestBowling": {
        "wickets": 6,
        "runs": 16
      },
      "average": 24.97,
      "catches": 26,
      "economy": 4.32
    }
  },
  {
    "id": 64,
    "name": "Shahid Afridi",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 369,
      "runs": 8064,
      "balls": 6948,
      "average": 23.57,
      "strikeRate": 116.09,
      "notOuts": 31,
      "highestScore": 124,
      "fifties": 39,
      "hundreds": 6
    },
    "bowling": {
      "innings": 395,
      "balls": 17670,
      "wickets": 395,
      "bestBowling": {
        "wickets": 7,
        "runs": 12
      },
      "average": 34.51,
      "catches": 116,
      "economy": 4.63
    }
  },
  {
    "id": 65,
    "name": "Mohammad Yousuf",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 273,
      "runs": 9720,
      "balls": 12021,
      "average": 41.72,
      "strikeRate": 80.86,
      "notOuts": 40,
      "highestScore": 141,
      "fifties": 64,
      "hundreds": 15
    },
    "bowling": {
      "innings": 20,
      "balls": 633,
      "wickets": 7,
      "bestBowling": {
        "wickets": 1,
        "runs": 18
      },
      "average": 68.14,
      "catches": 59,
      "economy": 4.52
    }
  },
  {
    "id": 66,
    "name": "Babar Azam",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 113,
      "runs": 5798,
      "balls": 6828,
      "average": 59.16,
      "strikeRate": 87.35,
      "notOuts": 16,
      "highestScore": 158,
      "fifties": 34,
      "hundreds": 20
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 46,
      "economy": 5.51
    }
  },
  {
    "id": 67,
    "name": "Shaheen Afridi",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 14,
      "runs": 68,
      "balls": 76,
      "average": 5.67,
      "strikeRate": 89.47,
      "notOuts": 2,
      "highestScore": 16,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 61,
      "balls": 3122,
      "wickets": 122,
      "bestBowling": {
        "wickets": 6,
        "runs": 35
      },
      "average": 22.96,
      "catches": 14,
      "economy": 5.38
    }
  },
  {
    "id": 68,
    "name": "Mohammad Rizwan",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "WK-Batsman",
    "batting": {
      "innings": 80,
      "runs": 3207,
      "balls": 3368,
      "average": 53.45,
      "strikeRate": 95.21,
      "notOuts": 20,
      "highestScore": 115,
      "fifties": 22,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 102,
      "economy": null
    }
  },
  {
    "id": 69,
    "name": "Fakhar Zaman",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 84,
      "runs": 3436,
      "balls": 3736,
      "average": 44.62,
      "strikeRate": 91.97,
      "notOuts": 7,
      "highestScore": 210,
      "fifties": 16,
      "hundreds": 7
    },
    "bowling": {
      "innings": 1,
      "balls": 60,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 16,
      "economy": 5.35
    }
  },
  {
    "id": 70,
    "name": "Vivian Richards",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 167,
      "runs": 6721,
      "balls": 7452,
      "average": 47,
      "strikeRate": 90.19,
      "notOuts": 24,
      "highestScore": 189,
      "fifties": 45,
      "hundreds": 11
    },
    "bowling": {
      "innings": 72,
      "balls": 2750,
      "wickets": 118,
      "bestBowling": {
        "wickets": 6,
        "runs": 41
      },
      "average": 35.83,
      "catches": 100,
      "economy": 9.22
    }
  },
  {
    "id": 71,
    "name": "Brian Lara",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 289,
      "runs": 10405,
      "balls": 12725,
      "average": 40.48,
      "strikeRate": 79.54,
      "notOuts": 23,
      "highestScore": 169,
      "fifties": 63,
      "hundreds": 19
    },
    "bowling": {
      "innings": 9,
      "balls": 270,
      "wickets": 4,
      "bestBowling": {
        "wickets": 2,
        "runs": 33
      },
      "average": 44.5,
      "catches": 120,
      "economy": 3.96
    }
  },
  {
    "id": 72,
    "name": "Clive Lloyd",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 79,
      "runs": 1977,
      "balls": 2367,
      "average": 31.4,
      "strikeRate": 83.51,
      "notOuts": 16,
      "highestScore": 102,
      "fifties": 12,
      "hundreds": 1
    },
    "bowling": {
      "innings": 11,
      "balls": 284,
      "wickets": 8,
      "bestBowling": {
        "wickets": 2,
        "runs": 39
      },
      "average": 30.75,
      "catches": 39,
      "economy": 5.2
    }
  },
  {
    "id": 73,
    "name": "Malcolm Marshall",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 123,
      "runs": 1810,
      "balls": 2022,
      "average": 18.29,
      "strikeRate": 89.51,
      "notOuts": 42,
      "highestScore": 66,
      "fifties": 2,
      "hundreds": 0
    },
    "bowling": {
      "innings": 136,
      "balls": 7175,
      "wickets": 157,
      "bestBowling": {
        "wickets": 7,
        "runs": 22
      },
      "average": 26.96,
      "catches": 18,
      "economy": 3.54
    }
  },
  {
    "id": 74,
    "name": "Curtly Ambrose",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 68,
      "runs": 639,
      "balls": 845,
      "average": 16.38,
      "strikeRate": 75.62,
      "notOuts": 29,
      "highestScore": 32,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 176,
      "balls": 8508,
      "wickets": 225,
      "bestBowling": {
        "wickets": 5,
        "runs": 17
      },
      "average": 24.12,
      "catches": 21,
      "economy": 3.83
    }
  },
  {
    "id": 75,
    "name": "Joel Garner",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 64,
      "runs": 521,
      "balls": 618,
      "average": 18.6,
      "strikeRate": 84.31,
      "notOuts": 36,
      "highestScore": 37,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 98,
      "balls": 5330,
      "wickets": 146,
      "bestBowling": {
        "wickets": 5,
        "runs": 31
      },
      "average": 18.84,
      "catches": 18,
      "economy": 3.1
    }
  },
  {
    "id": 76,
    "name": "Courtney Walsh",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 71,
      "runs": 466,
      "balls": 621,
      "average": 11.65,
      "strikeRate": 75.04,
      "notOuts": 31,
      "highestScore": 30,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 205,
      "balls": 10822,
      "wickets": 227,
      "bestBowling": {
        "wickets": 5,
        "runs": 1
      },
      "average": 30.47,
      "catches": 23,
      "economy": 3.84
    }
  },
  {
    "id": 77,
    "name": "Chris Gayle",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 294,
      "runs": 10480,
      "balls": 11936,
      "average": 37.83,
      "strikeRate": 87.8,
      "notOuts": 18,
      "highestScore": 215,
      "fifties": 54,
      "hundreds": 25
    },
    "bowling": {
      "innings": 145,
      "balls": 6148,
      "wickets": 167,
      "bestBowling": {
        "wickets": 5,
        "runs": 46
      },
      "average": 37.28,
      "catches": 108,
      "economy": 6.07
    }
  },
  {
    "id": 78,
    "name": "Shivnarine Chanderpaul",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 251,
      "runs": 8778,
      "balls": 11891,
      "average": 41.6,
      "strikeRate": 73.82,
      "notOuts": 40,
      "highestScore": 150,
      "fifties": 59,
      "hundreds": 11
    },
    "bowling": {
      "innings": 12,
      "balls": 368,
      "wickets": 4,
      "bestBowling": {
        "wickets": 2,
        "runs": 51
      },
      "average": 72.5,
      "catches": 57,
      "economy": 4.73
    }
  },
  {
    "id": 79,
    "name": "Dwayne Bravo",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 149,
      "runs": 2968,
      "balls": 3213,
      "average": 25.8,
      "strikeRate": 92.37,
      "notOuts": 34,
      "highestScore": 112,
      "fifties": 12,
      "hundreds": 2
    },
    "bowling": {
      "innings": 171,
      "balls": 7836,
      "wickets": 199,
      "bestBowling": {
        "wickets": 6,
        "runs": 55
      },
      "average": 31.44,
      "catches": 66,
      "economy": 4.79
    }
  },
  {
    "id": 80,
    "name": "Kieron Pollard",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 96,
      "runs": 2812,
      "balls": 2674,
      "average": 34.29,
      "strikeRate": 105.17,
      "notOuts": 14,
      "highestScore": 119,
      "fifties": 14,
      "hundreds": 2
    },
    "bowling": {
      "innings": 64,
      "balls": 2648,
      "wickets": 58,
      "bestBowling": {
        "wickets": 3,
        "runs": 11
      },
      "average": 47.1,
      "catches": 49,
      "economy": 6.19
    }
  },
  {
    "id": 81,
    "name": "Nicholas Pooran",
    "country": "West Indies",
    "flag": "🌴",
    "role": "WK-Batsman",
    "batting": {
      "innings": 52,
      "runs": 1523,
      "balls": 1514,
      "average": 37.14,
      "strikeRate": 100.59,
      "notOuts": 11,
      "highestScore": 118,
      "fifties": 10,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 66,
      "economy": null
    }
  },
  {
    "id": 82,
    "name": "Muttiah Muralitharan",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Bowler",
    "batting": {
      "innings": 88,
      "runs": 674,
      "balls": 975,
      "average": 11.86,
      "strikeRate": 69.12,
      "notOuts": 31,
      "highestScore": 33,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 350,
      "balls": 18811,
      "wickets": 534,
      "bestBowling": {
        "wickets": 7,
        "runs": 30
      },
      "average": 23.08,
      "catches": 67,
      "economy": 3.93
    }
  },
  {
    "id": 83,
    "name": "Kumar Sangakkara",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "WK-Batsman",
    "batting": {
      "innings": 380,
      "runs": 14234,
      "balls": 17134,
      "average": 41.98,
      "strikeRate": 83.07,
      "notOuts": 41,
      "highestScore": 169,
      "fifties": 93,
      "hundreds": 25
    },
    "bowling": {
      "innings": 1,
      "balls": 6,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 383,
      "economy": 5.9
    }
  },
  {
    "id": 84,
    "name": "Mahela Jayawardene",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Batsman",
    "batting": {
      "innings": 418,
      "runs": 12650,
      "balls": 14815,
      "average": 33.37,
      "strikeRate": 85.38,
      "notOuts": 40,
      "highestScore": 120,
      "fifties": 77,
      "hundreds": 19
    },
    "bowling": {
      "innings": 4,
      "balls": 36,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 18
      },
      "average": 18,
      "catches": 218,
      "economy": 3
    }
  },
  {
    "id": 85,
    "name": "Arjuna Ranatunga",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Batsman",
    "batting": {
      "innings": 255,
      "runs": 7456,
      "balls": 10141,
      "average": 35.84,
      "strikeRate": 72.94,
      "notOuts": 46,
      "highestScore": 131,
      "fifties": 49,
      "hundreds": 4
    },
    "bowling": {
      "innings": 57,
      "balls": 1900,
      "wickets": 26,
      "bestBowling": {
        "wickets": 2,
        "runs": 25
      },
      "average": 44.08,
      "catches": 42,
      "economy": 3.62
    }
  },
  {
    "id": 86,
    "name": "Sanath Jayasuriya",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 433,
      "runs": 13430,
      "balls": 14900,
      "average": 32.36,
      "strikeRate": 91.18,
      "notOuts": 18,
      "highestScore": 189,
      "fifties": 68,
      "hundreds": 28
    },
    "bowling": {
      "innings": 296,
      "balls": 14262,
      "wickets": 323,
      "bestBowling": {
        "wickets": 6,
        "runs": 29
      },
      "average": 36.75,
      "catches": 123,
      "economy": 4.99
    }
  },
  {
    "id": 87,
    "name": "Lasith Malinga",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Bowler",
    "batting": {
      "innings": 79,
      "runs": 293,
      "balls": 336,
      "average": 8.62,
      "strikeRate": 87.2,
      "notOuts": 45,
      "highestScore": 37,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 226,
      "balls": 11606,
      "wickets": 338,
      "bestBowling": {
        "wickets": 6,
        "runs": 38
      },
      "average": 28.49,
      "catches": 27,
      "economy": 4.98
    }
  },
  {
    "id": 88,
    "name": "Angelo Mathews",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 208,
      "runs": 6985,
      "balls": 8563,
      "average": 42.06,
      "strikeRate": 81.57,
      "notOuts": 42,
      "highestScore": 139,
      "fifties": 51,
      "hundreds": 6
    },
    "bowling": {
      "innings": 105,
      "balls": 3997,
      "wickets": 97,
      "bestBowling": {
        "wickets": 4,
        "runs": 7
      },
      "average": 38.32,
      "catches": 71,
      "economy": 5.58
    }
  },
  {
    "id": 89,
    "name": "Dimuth Karunaratne",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Batsman",
    "batting": {
      "innings": 57,
      "runs": 1494,
      "balls": 1866,
      "average": 28.73,
      "strikeRate": 80.06,
      "notOuts": 5,
      "highestScore": 101,
      "fifties": 9,
      "hundreds": 1
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 11,
      "economy": 6.31
    }
  },
  {
    "id": 90,
    "name": "Wanindu Hasaranga",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 33,
      "runs": 468,
      "balls": 500,
      "average": 20.35,
      "strikeRate": 93.6,
      "notOuts": 10,
      "highestScore": 38,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 59,
      "balls": 3037,
      "wickets": 93,
      "bestBowling": {
        "wickets": 6,
        "runs": 35
      },
      "average": 25.06,
      "catches": 14,
      "economy": 4.61
    }
  },
  {
    "id": 91,
    "name": "Jacques Kallis",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 314,
      "runs": 11579,
      "balls": 14877,
      "average": 44.36,
      "strikeRate": 72.42,
      "notOuts": 53,
      "highestScore": 139,
      "fifties": 86,
      "hundreds": 17
    },
    "bowling": {
      "innings": 235,
      "balls": 10744,
      "wickets": 273,
      "bestBowling": {
        "wickets": 5,
        "runs": 30
      },
      "average": 31.79,
      "catches": 133,
      "economy": 4.85
    }
  },
  {
    "id": 92,
    "name": "AB de Villiers",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "WK-Batsman",
    "batting": {
      "innings": 218,
      "runs": 9577,
      "balls": 10417,
      "average": 53.5,
      "strikeRate": 101.01,
      "notOuts": 39,
      "highestScore": 176,
      "fifties": 53,
      "hundreds": 25
    },
    "bowling": {
      "innings": 12,
      "balls": 320,
      "wickets": 5,
      "bestBowling": {
        "wickets": 2,
        "runs": 35
      },
      "average": 52.6,
      "catches": 155,
      "economy": 4.93
    }
  },
  {
    "id": 93,
    "name": "Graeme Smith",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 192,
      "runs": 6989,
      "balls": 8406,
      "average": 37.98,
      "strikeRate": 83.14,
      "notOuts": 13,
      "highestScore": 141,
      "fifties": 47,
      "hundreds": 10
    },
    "bowling": {
      "innings": 2,
      "balls": 60,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 6
      },
      "average": 9,
      "catches": 57,
      "economy": 0.9
    }
  },
  {
    "id": 94,
    "name": "Dale Steyn",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 53,
      "runs": 540,
      "balls": 642,
      "average": 16.36,
      "strikeRate": 84.11,
      "notOuts": 20,
      "highestScore": 34,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 125,
      "balls": 6482,
      "wickets": 196,
      "bestBowling": {
        "wickets": 6,
        "runs": 39
      },
      "average": 25.95,
      "catches": 23,
      "economy": 4.71
    }
  },
  {
    "id": 95,
    "name": "Hashim Amla",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 176,
      "runs": 8113,
      "balls": 9602,
      "average": 49.46,
      "strikeRate": 88.28,
      "notOuts": 12,
      "highestScore": 159,
      "fifties": 48,
      "hundreds": 27
    },
    "bowling": {
      "innings": 2,
      "balls": 36,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 53,
      "economy": 4.69
    }
  },
  {
    "id": 96,
    "name": "Faf du Plessis",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 138,
      "runs": 5507,
      "balls": 6353,
      "average": 42.37,
      "strikeRate": 86.68,
      "notOuts": 8,
      "highestScore": 185,
      "fifties": 35,
      "hundreds": 12
    },
    "bowling": {
      "innings": 1,
      "balls": 18,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 79,
      "economy": 4.54
    }
  },
  {
    "id": 97,
    "name": "Quinton de Kock",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "WK-Batsman",
    "batting": {
      "innings": 148,
      "runs": 6043,
      "balls": 6645,
      "average": 44.43,
      "strikeRate": 90.94,
      "notOuts": 12,
      "highestScore": 178,
      "fifties": 33,
      "hundreds": 16
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 215,
      "economy": null
    }
  },
  {
    "id": 98,
    "name": "Kagiso Rabada",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 28,
      "runs": 281,
      "balls": 329,
      "average": 13.38,
      "strikeRate": 85.41,
      "notOuts": 7,
      "highestScore": 31,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 84,
      "balls": 4219,
      "wickets": 161,
      "bestBowling": {
        "wickets": 6,
        "runs": 16
      },
      "average": 23.13,
      "catches": 14,
      "economy": 5.3
    }
  },
  {
    "id": 99,
    "name": "Lungi Ngidi",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 12,
      "runs": 71,
      "balls": 67,
      "average": 7.88,
      "strikeRate": 105.97,
      "notOuts": 3,
      "highestScore": 22,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 51,
      "balls": 2614,
      "wickets": 83,
      "bestBowling": {
        "wickets": 6,
        "runs": 58
      },
      "average": 26.23,
      "catches": 8,
      "economy": 5
    }
  },
  {
    "id": 100,
    "name": "Richard Hadlee",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "All-rounder",
    "batting": {
      "innings": 70,
      "runs": 1751,
      "balls": 2059,
      "average": 21.61,
      "strikeRate": 85.04,
      "notOuts": 19,
      "highestScore": 79,
      "fifties": 4,
      "hundreds": 0
    },
    "bowling": {
      "innings": 115,
      "balls": 6286,
      "wickets": 158,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 21.57,
      "catches": 28,
      "economy": 3.25
    }
  },
  {
    "id": 101,
    "name": "Kane Williamson",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "All-rounder",
    "batting": {
      "innings": 155,
      "runs": 6554,
      "balls": 7762,
      "average": 47.49,
      "strikeRate": 80.05,
      "notOuts": 11,
      "highestScore": 148,
      "fifties": 40,
      "hundreds": 13
    },
    "bowling": {
      "innings": 51,
      "balls": 1530,
      "wickets": 37,
      "bestBowling": {
        "wickets": 4,
        "runs": 22
      },
      "average": 40.61,
      "catches": 58,
      "economy": 5.89
    }
  },
  {
    "id": 102,
    "name": "Trent Boult",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Bowler",
    "batting": {
      "innings": 36,
      "runs": 353,
      "balls": 412,
      "average": 14.29,
      "strikeRate": 85.68,
      "notOuts": 12,
      "highestScore": 41,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 107,
      "balls": 5605,
      "wickets": 180,
      "bestBowling": {
        "wickets": 7,
        "runs": 34
      },
      "average": 22.74,
      "catches": 26,
      "economy": 4.38
    }
  },
  {
    "id": 103,
    "name": "Suresh Raina",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 194,
      "runs": 5615,
      "balls": 6012,
      "average": 35.31,
      "strikeRate": 93.39,
      "notOuts": 35,
      "highestScore": 116,
      "fifties": 36,
      "hundreds": 5
    },
    "bowling": {
      "innings": 93,
      "balls": 2214,
      "wickets": 36,
      "bestBowling": {
        "wickets": 3,
        "runs": 34
      },
      "average": 50.31,
      "catches": 102,
      "economy": 4.91
    }
  },
  {
    "id": 104,
    "name": "Gautam Gambhir",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 143,
      "runs": 5238,
      "balls": 6147,
      "average": 39.68,
      "strikeRate": 85.21,
      "notOuts": 11,
      "highestScore": 150,
      "fifties": 34,
      "hundreds": 11
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 36,
      "economy": null
    }
  },
  {
    "id": 105,
    "name": "Mohammed Siraj",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 15,
      "runs": 42,
      "balls": 56,
      "average": 5.25,
      "strikeRate": 75,
      "notOuts": 7,
      "highestScore": 9,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 41,
      "balls": 1982,
      "wickets": 68,
      "bestBowling": {
        "wickets": 6,
        "runs": 21
      },
      "average": 22.15,
      "catches": 8,
      "economy": 4.56
    }
  },
  {
    "id": 106,
    "name": "Bhuvneshwar Kumar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 59,
      "runs": 552,
      "balls": 721,
      "average": 14.15,
      "strikeRate": 76.56,
      "notOuts": 20,
      "highestScore": 53,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 121,
      "balls": 6051,
      "wickets": 141,
      "bestBowling": {
        "wickets": 5,
        "runs": 42
      },
      "average": 34.01,
      "catches": 30,
      "economy": 4.76
    }
  },
  {
    "id": 107,
    "name": "Axar Patel",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 35,
      "runs": 481,
      "balls": 474,
      "average": 18.5,
      "strikeRate": 101.47,
      "notOuts": 9,
      "highestScore": 64,
      "fifties": 2,
      "hundreds": 0
    },
    "bowling": {
      "innings": 55,
      "balls": 2758,
      "wickets": 59,
      "bestBowling": {
        "wickets": 3,
        "runs": 24
      },
      "average": 31.86,
      "catches": 19,
      "economy": 4.09
    }
  },
  {
    "id": 108,
    "name": "Monank Patel",
    "country": "USA",
    "flag": "🇺🇸",
    "role": "WK-Batsman",
    "batting": {
      "innings": 45,
      "runs": 1450,
      "balls": 1705,
      "average": 32.22222222222222,
      "strikeRate": 85,
      "notOuts": 4,
      "highestScore": 102,
      "fifties": 10,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 109,
    "name": "Ambati Rayudu",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 50,
      "runs": 1694,
      "balls": 2142,
      "average": 47.05,
      "strikeRate": 79.08,
      "notOuts": 14,
      "highestScore": 124,
      "fifties": 10,
      "hundreds": 3
    },
    "bowling": {
      "innings": 9,
      "balls": 121,
      "wickets": 3,
      "bestBowling": {
        "wickets": 1,
        "runs": 5
      },
      "average": 40.33,
      "catches": 18,
      "economy": 6
    }
  },
  {
    "id": 110,
    "name": "Yusuf Pathan",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 41,
      "runs": 810,
      "balls": 712,
      "average": 27,
      "strikeRate": 113.76,
      "notOuts": 11,
      "highestScore": 123,
      "fifties": 3,
      "hundreds": 2
    },
    "bowling": {
      "innings": 45,
      "balls": 1431,
      "wickets": 33,
      "bestBowling": {
        "wickets": 3,
        "runs": 34
      },
      "average": 41.36,
      "catches": 17,
      "economy": 5.72
    }
  },
  {
    "id": 111,
    "name": "Ashish Nehra",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 38,
      "runs": 141,
      "balls": 248,
      "average": 5.42,
      "strikeRate": 56.85,
      "notOuts": 12,
      "highestScore": 24,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 120,
      "balls": 5751,
      "wickets": 157,
      "bestBowling": {
        "wickets": 6,
        "runs": 23
      },
      "average": 31.72,
      "catches": 18,
      "economy": 5.2
    }
  },
  {
    "id": 112,
    "name": "Robin Uthappa",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 42,
      "runs": 934,
      "balls": 1023,
      "average": 25.94,
      "strikeRate": 91.3,
      "notOuts": 6,
      "highestScore": 86,
      "fifties": 6,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 19,
      "economy": null
    }
  },
  {
    "id": 113,
    "name": "Mitchell Marsh",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 85,
      "runs": 2773,
      "balls": 2950,
      "average": 35.55,
      "strikeRate": 94,
      "notOuts": 7,
      "highestScore": 177,
      "fifties": 18,
      "hundreds": 3
    },
    "bowling": {
      "innings": 64,
      "balls": 2314,
      "wickets": 56,
      "bestBowling": {
        "wickets": 5,
        "runs": 33
      },
      "average": 36.21,
      "catches": 42,
      "economy": 5.26
    }
  },
  {
    "id": 114,
    "name": "Travis Head",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 62,
      "runs": 2393,
      "balls": 2312,
      "average": 42.73,
      "strikeRate": 103.5,
      "notOuts": 6,
      "highestScore": 152,
      "fifties": 16,
      "hundreds": 5
    },
    "bowling": {
      "innings": 28,
      "balls": 846,
      "wickets": 18,
      "bestBowling": {
        "wickets": 2,
        "runs": 15
      },
      "average": 48.33,
      "catches": 30,
      "economy": 6.17
    }
  },
  {
    "id": 115,
    "name": "Marcus Stoinis",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 65,
      "runs": 1450,
      "balls": 1532,
      "average": 27.88,
      "strikeRate": 94.65,
      "notOuts": 13,
      "highestScore": 146,
      "fifties": 6,
      "hundreds": 1
    },
    "bowling": {
      "innings": 58,
      "balls": 2314,
      "wickets": 46,
      "bestBowling": {
        "wickets": 3,
        "runs": 16
      },
      "average": 43.15,
      "catches": 22,
      "economy": 5.15
    }
  },
  {
    "id": 116,
    "name": "Adam Zampa",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 32,
      "runs": 186,
      "balls": 265,
      "average": 9.3,
      "strikeRate": 70.19,
      "notOuts": 12,
      "highestScore": 36,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 98,
      "balls": 5214,
      "wickets": 162,
      "bestBowling": {
        "wickets": 5,
        "runs": 19
      },
      "average": 28.05,
      "catches": 18,
      "economy": 5.23
    }
  },
  {
    "id": 117,
    "name": "Alex Carey",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "WK-Batsman",
    "batting": {
      "innings": 65,
      "runs": 1814,
      "balls": 2056,
      "average": 33.59,
      "strikeRate": 88.23,
      "notOuts": 11,
      "highestScore": 106,
      "fifties": 10,
      "hundreds": 1
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 105,
      "economy": null
    }
  },
  {
    "id": 118,
    "name": "Marnus Labuschagne",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 48,
      "runs": 1684,
      "balls": 1947,
      "average": 37.42,
      "strikeRate": 86.49,
      "notOuts": 3,
      "highestScore": 124,
      "fifties": 11,
      "hundreds": 2
    },
    "bowling": {
      "innings": 12,
      "balls": 312,
      "wickets": 6,
      "bestBowling": {
        "wickets": 2,
        "runs": 14
      },
      "average": 45.16,
      "catches": 25,
      "economy": 5.21
    }
  },
  {
    "id": 119,
    "name": "Aaron Jones",
    "country": "USA",
    "flag": "🇺🇸",
    "role": "Batsman",
    "batting": {
      "innings": 42,
      "runs": 1254,
      "balls": 1567,
      "average": 29.857142857142858,
      "strikeRate": 80,
      "notOuts": 4,
      "highestScore": 101,
      "fifties": 8,
      "hundreds": 1
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 120,
    "name": "Michael Bevan",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 196,
      "runs": 6912,
      "balls": 9324,
      "average": 53.58,
      "strikeRate": 74.13,
      "notOuts": 67,
      "highestScore": 108,
      "fifties": 46,
      "hundreds": 6
    },
    "bowling": {
      "innings": 45,
      "balls": 1121,
      "wickets": 36,
      "bestBowling": {
        "wickets": 3,
        "runs": 36
      },
      "average": 45.11,
      "catches": 69,
      "economy": 8.69
    }
  },
  {
    "id": 121,
    "name": "Damien Martyn",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 182,
      "runs": 5346,
      "balls": 6867,
      "average": 40.8,
      "strikeRate": 77.85,
      "notOuts": 51,
      "highestScore": 144,
      "fifties": 37,
      "hundreds": 5
    },
    "bowling": {
      "innings": 32,
      "balls": 651,
      "wickets": 12,
      "bestBowling": {
        "wickets": 2,
        "runs": 21
      },
      "average": 45.92,
      "catches": 69,
      "economy": 5.08
    }
  },
  {
    "id": 122,
    "name": "Mitchell Johnson",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 104,
      "runs": 951,
      "balls": 1102,
      "average": 16.11,
      "strikeRate": 86.3,
      "notOuts": 45,
      "highestScore": 73,
      "fifties": 2,
      "hundreds": 0
    },
    "bowling": {
      "innings": 153,
      "balls": 7489,
      "wickets": 239,
      "bestBowling": {
        "wickets": 6,
        "runs": 31
      },
      "average": 25.26,
      "catches": 33,
      "economy": 4.84
    }
  },
  {
    "id": 123,
    "name": "Adil Rashid",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 75,
      "runs": 712,
      "balls": 724,
      "average": 15.14,
      "strikeRate": 98.34,
      "notOuts": 28,
      "highestScore": 69,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 130,
      "balls": 6932,
      "wickets": 199,
      "bestBowling": {
        "wickets": 5,
        "runs": 27
      },
      "average": 32.14,
      "catches": 42,
      "economy": 5.54
    }
  },
  {
    "id": 124,
    "name": "Chris Woakes",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 83,
      "runs": 1421,
      "balls": 1614,
      "average": 24.5,
      "strikeRate": 88.04,
      "notOuts": 25,
      "highestScore": 95,
      "fifties": 5,
      "hundreds": 0
    },
    "bowling": {
      "innings": 115,
      "balls": 5614,
      "wickets": 163,
      "bestBowling": {
        "wickets": 6,
        "runs": 45
      },
      "average": 29.83,
      "catches": 45,
      "economy": 5.2
    }
  },
  {
    "id": 125,
    "name": "Mark Wood",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 28,
      "runs": 115,
      "balls": 138,
      "average": 8.21,
      "strikeRate": 83.33,
      "notOuts": 14,
      "highestScore": 23,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 64,
      "balls": 3215,
      "wickets": 77,
      "bestBowling": {
        "wickets": 4,
        "runs": 33
      },
      "average": 37.15,
      "catches": 15,
      "economy": 5.34
    }
  },
  {
    "id": 126,
    "name": "Jason Roy",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 116,
      "runs": 4271,
      "balls": 3986,
      "average": 39.91,
      "strikeRate": 107.15,
      "notOuts": 9,
      "highestScore": 180,
      "fifties": 21,
      "hundreds": 12
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 52,
      "economy": null
    }
  },
  {
    "id": 127,
    "name": "Sam Curran",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 32,
      "runs": 451,
      "balls": 472,
      "average": 22.55,
      "strikeRate": 95.55,
      "notOuts": 12,
      "highestScore": 95,
      "fifties": 2,
      "hundreds": 0
    },
    "bowling": {
      "innings": 32,
      "balls": 1451,
      "wickets": 33,
      "bestBowling": {
        "wickets": 5,
        "runs": 48
      },
      "average": 42.15,
      "catches": 12,
      "economy": 5.75
    }
  },
  {
    "id": 128,
    "name": "Steven Taylor",
    "country": "USA",
    "flag": "🇺🇸",
    "role": "Batsman",
    "batting": {
      "innings": 40,
      "runs": 1102,
      "balls": 1224,
      "average": 27.55,
      "strikeRate": 90,
      "notOuts": 4,
      "highestScore": 101,
      "fifties": 6,
      "hundreds": 1
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 129,
    "name": "Dawid Malan",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 30,
      "runs": 1450,
      "balls": 1500,
      "average": 55.76,
      "strikeRate": 96.67,
      "notOuts": 4,
      "highestScore": 140,
      "fifties": 6,
      "hundreds": 6
    },
    "bowling": {
      "innings": 2,
      "balls": 42,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 5
      },
      "average": 38,
      "catches": 12,
      "economy": 5.43
    }
  },
  {
    "id": 130,
    "name": "Saurabh Netravalkar",
    "country": "USA",
    "flag": "🇺🇸",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 30,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 45,
      "balls": 2250,
      "wickets": 72,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 22.5,
      "catches": null,
      "economy": 4.5
    }
  },
  {
    "id": 131,
    "name": "Eoin Morgan",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 230,
      "runs": 7701,
      "balls": 8440,
      "average": 39.29,
      "strikeRate": 91.24,
      "notOuts": 34,
      "highestScore": 148,
      "fifties": 47,
      "hundreds": 14
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 88,
      "economy": null
    }
  },
  {
    "id": 132,
    "name": "Paul Collingwood",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 181,
      "runs": 5092,
      "balls": 6614,
      "average": 35.36,
      "strikeRate": 76.99,
      "notOuts": 37,
      "highestScore": 120,
      "fifties": 26,
      "hundreds": 5
    },
    "bowling": {
      "innings": 110,
      "balls": 4132,
      "wickets": 111,
      "bestBowling": {
        "wickets": 6,
        "runs": 31
      },
      "average": 31.02,
      "catches": 108,
      "economy": 5
    }
  },
  {
    "id": 133,
    "name": "Mohammad Hafeez",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 216,
      "runs": 6614,
      "balls": 8632,
      "average": 32.9,
      "strikeRate": 76.61,
      "notOuts": 15,
      "highestScore": 140,
      "fifties": 38,
      "hundreds": 11
    },
    "bowling": {
      "innings": 189,
      "balls": 8632,
      "wickets": 139,
      "bestBowling": {
        "wickets": 4,
        "runs": 33
      },
      "average": 38.84,
      "catches": 85,
      "economy": 3.75
    }
  },
  {
    "id": 134,
    "name": "Shoaib Malik",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 258,
      "runs": 7534,
      "balls": 9192,
      "average": 34.55,
      "strikeRate": 81.96,
      "notOuts": 40,
      "highestScore": 143,
      "fifties": 44,
      "hundreds": 9
    },
    "bowling": {
      "innings": 202,
      "balls": 7853,
      "wickets": 158,
      "bestBowling": {
        "wickets": 4,
        "runs": 19
      },
      "average": 39.11,
      "catches": 98,
      "economy": 4.72
    }
  },
  {
    "id": 135,
    "name": "Misbah-ul-Haq",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 149,
      "runs": 5122,
      "balls": 6945,
      "average": 43.4,
      "strikeRate": 73.75,
      "notOuts": 31,
      "highestScore": 96,
      "fifties": 42,
      "hundreds": 0
    },
    "bowling": {
      "innings": 5,
      "balls": 72,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 66,
      "economy": 5.97
    }
  },
  {
    "id": 136,
    "name": "Saeed Ajmal",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 53,
      "runs": 324,
      "balls": 412,
      "average": 10.12,
      "strikeRate": 78.64,
      "notOuts": 21,
      "highestScore": 33,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 112,
      "balls": 6012,
      "wickets": 184,
      "bestBowling": {
        "wickets": 5,
        "runs": 24
      },
      "average": 22.72,
      "catches": 25,
      "economy": 4.17
    }
  },
  {
    "id": 137,
    "name": "Umar Gul",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 58,
      "runs": 452,
      "balls": 614,
      "average": 13.29,
      "strikeRate": 73.62,
      "notOuts": 24,
      "highestScore": 39,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 128,
      "balls": 6142,
      "wickets": 179,
      "bestBowling": {
        "wickets": 6,
        "runs": 42
      },
      "average": 29.35,
      "catches": 18,
      "economy": 5.13
    }
  },
  {
    "id": 138,
    "name": "Ali Khan",
    "country": "USA",
    "flag": "🇺🇸",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 28,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 55,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 25.1,
      "catches": null,
      "economy": 5.38
    }
  },
  {
    "id": 139,
    "name": "Haris Rauf",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 12,
      "runs": 42,
      "balls": 54,
      "average": 6,
      "strikeRate": 77.78,
      "notOuts": 5,
      "highestScore": 13,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 37,
      "balls": 1954,
      "wickets": 69,
      "bestBowling": {
        "wickets": 5,
        "runs": 18
      },
      "average": 26.12,
      "catches": 9,
      "economy": 5.54
    }
  },
  {
    "id": 140,
    "name": "Shadab Khan",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 45,
      "runs": 852,
      "balls": 1023,
      "average": 25.05,
      "strikeRate": 83.28,
      "notOuts": 11,
      "highestScore": 86,
      "fifties": 4,
      "hundreds": 0
    },
    "bowling": {
      "innings": 68,
      "balls": 3542,
      "wickets": 85,
      "bestBowling": {
        "wickets": 4,
        "runs": 27
      },
      "average": 34.11,
      "catches": 22,
      "economy": 4.91
    }
  },
  {
    "id": 141,
    "name": "Gerhard Erasmus",
    "country": "Namibia",
    "flag": "🇳🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 52,
      "runs": 1684,
      "balls": 2004,
      "average": 32.38461538461539,
      "strikeRate": 84,
      "notOuts": 5,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 25,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 33,
      "economy": 2.14
    }
  },
  {
    "id": 142,
    "name": "JJ Smit",
    "country": "Namibia",
    "flag": "🇳🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 48,
      "runs": 954,
      "balls": 829,
      "average": 19.875,
      "strikeRate": 115,
      "notOuts": 4,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 42,
      "balls": 2100,
      "wickets": 38,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 32,
      "economy": 1.57
    }
  },
  {
    "id": 143,
    "name": "Herschelle Gibbs",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 240,
      "runs": 8094,
      "balls": 9712,
      "average": 36.13,
      "strikeRate": 83.34,
      "notOuts": 16,
      "highestScore": 175,
      "fifties": 37,
      "hundreds": 21
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 108,
      "economy": null
    }
  },
  {
    "id": 144,
    "name": "Shaun Pollock",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 205,
      "runs": 3519,
      "balls": 4065,
      "average": 26.45,
      "strikeRate": 86.56,
      "notOuts": 72,
      "highestScore": 75,
      "fifties": 14,
      "hundreds": 0
    },
    "bowling": {
      "innings": 297,
      "balls": 15712,
      "wickets": 393,
      "bestBowling": {
        "wickets": 6,
        "runs": 35
      },
      "average": 24.5,
      "catches": 108,
      "economy": 3.68
    }
  },
  {
    "id": 145,
    "name": "Makhaya Ntini",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 47,
      "runs": 199,
      "balls": 298,
      "average": 8.65,
      "strikeRate": 66.77,
      "notOuts": 24,
      "highestScore": 42,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 171,
      "balls": 8642,
      "wickets": 266,
      "bestBowling": {
        "wickets": 6,
        "runs": 22
      },
      "average": 24.68,
      "catches": 33,
      "economy": 4.56
    }
  },
  {
    "id": 146,
    "name": "Allan Donald",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 40,
      "runs": 95,
      "balls": 148,
      "average": 4.75,
      "strikeRate": 64.18,
      "notOuts": 20,
      "highestScore": 13,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 162,
      "balls": 8561,
      "wickets": 272,
      "bestBowling": {
        "wickets": 6,
        "runs": 23
      },
      "average": 21.78,
      "catches": 28,
      "economy": 4.15
    }
  },
  {
    "id": 147,
    "name": "Jonty Rhodes",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 220,
      "runs": 5935,
      "balls": 7421,
      "average": 35.11,
      "strikeRate": 80,
      "notOuts": 51,
      "highestScore": 121,
      "fifties": 33,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 105,
      "economy": null
    }
  },
  {
    "id": 148,
    "name": "Aiden Markram",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 62,
      "runs": 2145,
      "balls": 2214,
      "average": 37.63,
      "strikeRate": 96.88,
      "notOuts": 5,
      "highestScore": 175,
      "fifties": 11,
      "hundreds": 3
    },
    "bowling": {
      "innings": 25,
      "balls": 642,
      "wickets": 18,
      "bestBowling": {
        "wickets": 3,
        "runs": 20
      },
      "average": 45.33,
      "catches": 30,
      "economy": 7.63
    }
  },
  {
    "id": 149,
    "name": "Heinrich Klaasen",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "WK-Batsman",
    "batting": {
      "innings": 52,
      "runs": 1723,
      "balls": 1532,
      "average": 40.06,
      "strikeRate": 112.46,
      "notOuts": 9,
      "highestScore": 174,
      "fifties": 6,
      "hundreds": 4
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 58,
      "economy": null
    }
  },
  {
    "id": 150,
    "name": "David Miller",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 165,
      "runs": 4458,
      "balls": 4321,
      "average": 42.45,
      "strikeRate": 103.17,
      "notOuts": 60,
      "highestScore": 139,
      "fifties": 24,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 88,
      "economy": null
    }
  },
  {
    "id": 151,
    "name": "Lance Klusener",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 137,
      "runs": 3576,
      "balls": 3976,
      "average": 41.1,
      "strikeRate": 89.93,
      "notOuts": 50,
      "highestScore": 103,
      "fifties": 19,
      "hundreds": 2
    },
    "bowling": {
      "innings": 164,
      "balls": 7336,
      "wickets": 192,
      "bestBowling": {
        "wickets": 6,
        "runs": 49
      },
      "average": 29.95,
      "catches": 35,
      "economy": 4.7
    }
  },
  {
    "id": 152,
    "name": "Brendon McCullum",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "WK-Batsman",
    "batting": {
      "innings": 228,
      "runs": 6083,
      "balls": 6314,
      "average": 30.41,
      "strikeRate": 96.34,
      "notOuts": 28,
      "highestScore": 166,
      "fifties": 32,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 262,
      "economy": null
    }
  },
  {
    "id": 153,
    "name": "Ross Taylor",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Batsman",
    "batting": {
      "innings": 218,
      "runs": 8607,
      "balls": 10324,
      "average": 47.55,
      "strikeRate": 83.36,
      "notOuts": 37,
      "highestScore": 181,
      "fifties": 51,
      "hundreds": 21
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 142,
      "economy": null
    }
  },
  {
    "id": 154,
    "name": "Martin Guptill",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Batsman",
    "batting": {
      "innings": 195,
      "runs": 7346,
      "balls": 8412,
      "average": 41.73,
      "strikeRate": 87.32,
      "notOuts": 19,
      "highestScore": 237,
      "fifties": 39,
      "hundreds": 18
    },
    "bowling": {
      "innings": 5,
      "balls": 123,
      "wickets": 4,
      "bestBowling": {
        "wickets": 1,
        "runs": 6
      },
      "average": 30.75,
      "catches": 104,
      "economy": 6
    }
  },
  {
    "id": 155,
    "name": "Daniel Vettori",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "All-rounder",
    "batting": {
      "innings": 187,
      "runs": 2253,
      "balls": 2712,
      "average": 17.33,
      "strikeRate": 83.07,
      "notOuts": 57,
      "highestScore": 83,
      "fifties": 4,
      "hundreds": 0
    },
    "bowling": {
      "innings": 277,
      "balls": 14060,
      "wickets": 305,
      "bestBowling": {
        "wickets": 5,
        "runs": 7
      },
      "average": 31.71,
      "catches": 87,
      "economy": 4.13
    }
  },
  {
    "id": 156,
    "name": "Stephen Fleming",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Batsman",
    "batting": {
      "innings": 269,
      "runs": 8037,
      "balls": 11245,
      "average": 32.4,
      "strikeRate": 71.47,
      "notOuts": 21,
      "highestScore": 134,
      "fifties": 49,
      "hundreds": 8
    },
    "bowling": {
      "innings": 1,
      "balls": 6,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 8
      },
      "average": 8,
      "catches": 133,
      "economy": 8
    }
  },
  {
    "id": 157,
    "name": "Mitchell Santner",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "All-rounder",
    "batting": {
      "innings": 72,
      "runs": 1254,
      "balls": 1421,
      "average": 28.5,
      "strikeRate": 88.24,
      "notOuts": 28,
      "highestScore": 67,
      "fifties": 3,
      "hundreds": 0
    },
    "bowling": {
      "innings": 95,
      "balls": 4895,
      "wickets": 105,
      "bestBowling": {
        "wickets": 5,
        "runs": 50
      },
      "average": 37.12,
      "catches": 44,
      "economy": 4.78
    }
  },
  {
    "id": 158,
    "name": "Shane Bond",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Bowler",
    "batting": {
      "innings": 41,
      "runs": 292,
      "balls": 312,
      "average": 12.16,
      "strikeRate": 93.58,
      "notOuts": 17,
      "highestScore": 31,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 80,
      "balls": 4295,
      "wickets": 147,
      "bestBowling": {
        "wickets": 6,
        "runs": 19
      },
      "average": 20.88,
      "catches": 15,
      "economy": 4.29
    }
  },
  {
    "id": 159,
    "name": "Jan Frylinck",
    "country": "Namibia",
    "flag": "🇳🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 45,
      "runs": 752,
      "balls": 817,
      "average": 16.711111111111112,
      "strikeRate": 92,
      "notOuts": 4,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 48,
      "balls": 2400,
      "wickets": 55,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 32,
      "economy": 1.96
    }
  },
  {
    "id": 160,
    "name": "Andre Russell",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 45,
      "runs": 1034,
      "balls": 794,
      "average": 27.21,
      "strikeRate": 130.22,
      "notOuts": 7,
      "highestScore": 92,
      "fifties": 4,
      "hundreds": 0
    },
    "bowling": {
      "innings": 52,
      "balls": 2314,
      "wickets": 70,
      "bestBowling": {
        "wickets": 4,
        "runs": 35
      },
      "average": 31.84,
      "catches": 15,
      "economy": 5.78
    }
  },
  {
    "id": 161,
    "name": "Sunil Narine",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 25,
      "runs": 363,
      "balls": 442,
      "average": 16.5,
      "strikeRate": 82.12,
      "notOuts": 3,
      "highestScore": 36,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 65,
      "balls": 3542,
      "wickets": 92,
      "bestBowling": {
        "wickets": 6,
        "runs": 27
      },
      "average": 26.46,
      "catches": 12,
      "economy": 4.12
    }
  },
  {
    "id": 162,
    "name": "Jason Holder",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 112,
      "runs": 2212,
      "balls": 2754,
      "average": 24.85,
      "strikeRate": 80.31,
      "notOuts": 23,
      "highestScore": 99,
      "fifties": 11,
      "hundreds": 0
    },
    "bowling": {
      "innings": 135,
      "balls": 6891,
      "wickets": 159,
      "bestBowling": {
        "wickets": 5,
        "runs": 27
      },
      "average": 37.33,
      "catches": 66,
      "economy": 5.17
    }
  },
  {
    "id": 163,
    "name": "Shai Hope",
    "country": "West Indies",
    "flag": "🌴",
    "role": "WK-Batsman",
    "batting": {
      "innings": 115,
      "runs": 5049,
      "balls": 6712,
      "average": 51.52,
      "strikeRate": 75.22,
      "notOuts": 17,
      "highestScore": 170,
      "fifties": 24,
      "hundreds": 15
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 125,
      "economy": null
    }
  },
  {
    "id": 164,
    "name": "Alzarri Joseph",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 25,
      "runs": 188,
      "balls": 248,
      "average": 10.44,
      "strikeRate": 75.8,
      "notOuts": 7,
      "highestScore": 49,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 63,
      "balls": 3314,
      "wickets": 104,
      "bestBowling": {
        "wickets": 5,
        "runs": 51
      },
      "average": 27.91,
      "catches": 12,
      "economy": 5.26
    }
  },
  {
    "id": 165,
    "name": "Shimron Hetmyer",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 51,
      "runs": 1580,
      "balls": 1487,
      "average": 32.24,
      "strikeRate": 106.25,
      "notOuts": 2,
      "highestScore": 139,
      "fifties": 5,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 19,
      "economy": null
    }
  },
  {
    "id": 166,
    "name": "Carl Hooper",
    "country": "West Indies",
    "flag": "🌴",
    "role": "All-rounder",
    "batting": {
      "innings": 206,
      "runs": 5761,
      "balls": 7521,
      "average": 35.34,
      "strikeRate": 76.59,
      "notOuts": 43,
      "highestScore": 113,
      "fifties": 29,
      "hundreds": 7
    },
    "bowling": {
      "innings": 189,
      "balls": 9573,
      "wickets": 193,
      "bestBowling": {
        "wickets": 4,
        "runs": 37
      },
      "average": 36.03,
      "catches": 120,
      "economy": 4.36
    }
  },
  {
    "id": 167,
    "name": "Shakib Al Hasan",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "All-rounder",
    "batting": {
      "innings": 235,
      "runs": 7570,
      "balls": 9142,
      "average": 37.29,
      "strikeRate": 82.8,
      "notOuts": 32,
      "highestScore": 134,
      "fifties": 56,
      "hundreds": 9
    },
    "bowling": {
      "innings": 242,
      "balls": 12543,
      "wickets": 317,
      "bestBowling": {
        "wickets": 5,
        "runs": 29
      },
      "average": 29.41,
      "catches": 58,
      "economy": 4.46
    }
  },
  {
    "id": 168,
    "name": "Tamim Iqbal",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "Batsman",
    "batting": {
      "innings": 240,
      "runs": 8357,
      "balls": 10642,
      "average": 36.65,
      "strikeRate": 78.52,
      "notOuts": 12,
      "highestScore": 158,
      "fifties": 56,
      "hundreds": 14
    },
    "bowling": {
      "innings": 1,
      "balls": 6,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 69,
      "economy": 6.1
    }
  },
  {
    "id": 169,
    "name": "Mushfiqur Rahim",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "WK-Batsman",
    "batting": {
      "innings": 245,
      "runs": 7705,
      "balls": 9812,
      "average": 36.86,
      "strikeRate": 78.52,
      "notOuts": 36,
      "highestScore": 144,
      "fifties": 48,
      "hundreds": 9
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 212,
      "economy": null
    }
  },
  {
    "id": 170,
    "name": "Mahmudullah",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "All-rounder",
    "batting": {
      "innings": 195,
      "runs": 5352,
      "balls": 6954,
      "average": 35.68,
      "strikeRate": 76.96,
      "notOuts": 45,
      "highestScore": 128,
      "fifties": 28,
      "hundreds": 4
    },
    "bowling": {
      "innings": 121,
      "balls": 4321,
      "wickets": 82,
      "bestBowling": {
        "wickets": 3,
        "runs": 4
      },
      "average": 45.12,
      "catches": 73,
      "economy": 5.14
    }
  },
  {
    "id": 171,
    "name": "Mustafizur Rahman",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "Bowler",
    "batting": {
      "innings": 32,
      "runs": 115,
      "balls": 165,
      "average": 6.76,
      "strikeRate": 69.69,
      "notOuts": 15,
      "highestScore": 18,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 102,
      "balls": 5142,
      "wickets": 162,
      "bestBowling": {
        "wickets": 6,
        "runs": 43
      },
      "average": 23.41,
      "catches": 15,
      "economy": 4.43
    }
  },
  {
    "id": 172,
    "name": "Taskin Ahmed",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "Bowler",
    "batting": {
      "innings": 28,
      "runs": 142,
      "balls": 187,
      "average": 9.46,
      "strikeRate": 75.93,
      "notOuts": 13,
      "highestScore": 21,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 68,
      "balls": 3214,
      "wickets": 95,
      "bestBowling": {
        "wickets": 5,
        "runs": 28
      },
      "average": 29.54,
      "catches": 12,
      "economy": 5.24
    }
  },
  {
    "id": 173,
    "name": "Litton Das",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "WK-Batsman",
    "batting": {
      "innings": 85,
      "runs": 2576,
      "balls": 2914,
      "average": 32.2,
      "strikeRate": 88.4,
      "notOuts": 5,
      "highestScore": 176,
      "fifties": 12,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 88,
      "economy": null
    }
  },
  {
    "id": 174,
    "name": "Mehidy Hasan Miraz",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "role": "All-rounder",
    "batting": {
      "innings": 72,
      "runs": 1254,
      "balls": 1531,
      "average": 22.8,
      "strikeRate": 81.9,
      "notOuts": 17,
      "highestScore": 112,
      "fifties": 3,
      "hundreds": 2
    },
    "bowling": {
      "innings": 95,
      "balls": 4851,
      "wickets": 102,
      "bestBowling": {
        "wickets": 4,
        "runs": 25
      },
      "average": 35.12,
      "catches": 30,
      "economy": 4.43
    }
  },
  {
    "id": 175,
    "name": "Rashid Khan",
    "country": "Afghanistan",
    "flag": "🇦🇫",
    "role": "All-rounder",
    "batting": {
      "innings": 72,
      "runs": 1241,
      "balls": 1182,
      "average": 20.34,
      "strikeRate": 104.99,
      "notOuts": 11,
      "highestScore": 60,
      "fifties": 5,
      "hundreds": 0
    },
    "bowling": {
      "innings": 98,
      "balls": 5214,
      "wickets": 175,
      "bestBowling": {
        "wickets": 7,
        "runs": 18
      },
      "average": 18.52,
      "catches": 33,
      "economy": 3.73
    }
  },
  {
    "id": 176,
    "name": "Mohammad Nabi",
    "country": "Afghanistan",
    "flag": "🇦🇫",
    "role": "All-rounder",
    "batting": {
      "innings": 145,
      "runs": 3241,
      "balls": 3712,
      "average": 24.36,
      "strikeRate": 87.31,
      "notOuts": 12,
      "highestScore": 136,
      "fifties": 16,
      "hundreds": 2
    },
    "bowling": {
      "innings": 142,
      "balls": 6932,
      "wickets": 162,
      "bestBowling": {
        "wickets": 4,
        "runs": 30
      },
      "average": 32.14,
      "catches": 58,
      "economy": 4.51
    }
  },
  {
    "id": 177,
    "name": "Mujeeb Ur Rahman",
    "country": "Afghanistan",
    "flag": "🇦🇫",
    "role": "Bowler",
    "batting": {
      "innings": 32,
      "runs": 154,
      "balls": 188,
      "average": 8.55,
      "strikeRate": 81.91,
      "notOuts": 14,
      "highestScore": 23,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 75,
      "balls": 4132,
      "wickets": 101,
      "bestBowling": {
        "wickets": 5,
        "runs": 20
      },
      "average": 24.31,
      "catches": 10,
      "economy": 3.57
    }
  },
  {
    "id": 178,
    "name": "Bernard Scholtz",
    "country": "Namibia",
    "flag": "🇳🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 35,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 50,
      "balls": 2500,
      "wickets": 68,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 23.4,
      "catches": null,
      "economy": 4.01
    }
  },
  {
    "id": 179,
    "name": "Ruben Trumpelmann",
    "country": "Namibia",
    "flag": "🇳🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 30,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 42,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 28.1,
      "catches": null,
      "economy": 5.62
    }
  },
  {
    "id": 180,
    "name": "Richie Berrington",
    "country": "Scotland",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 110,
      "runs": 2854,
      "balls": 3480,
      "average": 25.945454545454545,
      "strikeRate": 82,
      "notOuts": 11,
      "highestScore": 104,
      "fifties": 16,
      "hundreds": 4
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 181,
    "name": "Kyle Coetzer",
    "country": "Scotland",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 115,
      "runs": 3121,
      "balls": 3901,
      "average": 27.139130434782608,
      "strikeRate": 80,
      "notOuts": 11,
      "highestScore": 105,
      "fifties": 20,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 182,
    "name": "Mohammad Shahzad",
    "country": "Afghanistan",
    "flag": "🇦🇫",
    "role": "WK-Batsman",
    "batting": {
      "innings": 82,
      "runs": 2727,
      "balls": 3065,
      "average": 33.66,
      "strikeRate": 88.97,
      "notOuts": 1,
      "highestScore": 131,
      "fifties": 14,
      "hundreds": 6
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 0,
      "economy": null
    }
  },
  {
    "id": 183,
    "name": "Michael Hussey",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 157,
      "runs": 5442,
      "balls": 6245,
      "average": 48.15,
      "strikeRate": 87.14,
      "notOuts": 44,
      "highestScore": 109,
      "fifties": 39,
      "hundreds": 3
    },
    "bowling": {
      "innings": 5,
      "balls": 120,
      "wickets": 2,
      "bestBowling": {
        "wickets": 1,
        "runs": 12
      },
      "average": 45,
      "catches": 105,
      "economy": 4.5
    }
  },
  {
    "id": 184,
    "name": "Andrew Symonds",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 161,
      "runs": 5088,
      "balls": 5421,
      "average": 39.75,
      "strikeRate": 93.85,
      "notOuts": 33,
      "highestScore": 156,
      "fifties": 30,
      "hundreds": 6
    },
    "bowling": {
      "innings": 145,
      "balls": 6142,
      "wickets": 133,
      "bestBowling": {
        "wickets": 5,
        "runs": 18
      },
      "average": 37.25,
      "catches": 82,
      "economy": 4.84
    }
  },
  {
    "id": 185,
    "name": "Michael Clarke",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 223,
      "runs": 7981,
      "balls": 10123,
      "average": 44.58,
      "strikeRate": 78.83,
      "notOuts": 44,
      "highestScore": 130,
      "fifties": 58,
      "hundreds": 8
    },
    "bowling": {
      "innings": 85,
      "balls": 2314,
      "wickets": 57,
      "bestBowling": {
        "wickets": 5,
        "runs": 35
      },
      "average": 37.64,
      "catches": 106,
      "economy": 5.56
    }
  },
  {
    "id": 186,
    "name": "Calum MacLeod",
    "country": "Scotland",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 102,
      "runs": 3042,
      "balls": 3578,
      "average": 29.823529411764707,
      "strikeRate": 85,
      "notOuts": 10,
      "highestScore": 110,
      "fifties": 18,
      "hundreds": 10
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 187,
    "name": "Mark Watt",
    "country": "Scotland",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 32,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 85,
      "balls": 4250,
      "wickets": 121,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 25.6,
      "catches": null,
      "economy": 4.8
    }
  },
  {
    "id": 188,
    "name": "Mohinder Amarnath",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 75,
      "runs": 1924,
      "balls": 2314,
      "average": 30.53,
      "strikeRate": 83.14,
      "notOuts": 12,
      "highestScore": 102,
      "fifties": 13,
      "hundreds": 2
    },
    "bowling": {
      "innings": 64,
      "balls": 2132,
      "wickets": 46,
      "bestBowling": {
        "wickets": 3,
        "runs": 12
      },
      "average": 42.85,
      "catches": 25,
      "economy": 5.55
    }
  },
  {
    "id": 189,
    "name": "Dilip Vengsarkar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 120,
      "runs": 3508,
      "balls": 5142,
      "average": 34.73,
      "strikeRate": 68.22,
      "notOuts": 19,
      "highestScore": 105,
      "fifties": 23,
      "hundreds": 1
    },
    "bowling": {
      "innings": 1,
      "balls": 6,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 30,
      "economy": 6.03
    }
  },
  {
    "id": 190,
    "name": "Ravi Shastri",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 128,
      "runs": 3108,
      "balls": 5042,
      "average": 29.04,
      "strikeRate": 61.64,
      "notOuts": 21,
      "highestScore": 109,
      "fifties": 18,
      "hundreds": 4
    },
    "bowling": {
      "innings": 142,
      "balls": 6614,
      "wickets": 129,
      "bestBowling": {
        "wickets": 5,
        "runs": 15
      },
      "average": 36.04,
      "catches": 40,
      "economy": 4.22
    }
  },
  {
    "id": 191,
    "name": "Kris Srikkanth",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 145,
      "runs": 4091,
      "balls": 5702,
      "average": 29.01,
      "strikeRate": 71.74,
      "notOuts": 4,
      "highestScore": 123,
      "fifties": 27,
      "hundreds": 4
    },
    "bowling": {
      "innings": 32,
      "balls": 1121,
      "wickets": 25,
      "bestBowling": {
        "wickets": 5,
        "runs": 27
      },
      "average": 45.12,
      "catches": 42,
      "economy": 6.04
    }
  },
  {
    "id": 192,
    "name": "Mohammad Azharuddin",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 308,
      "runs": 9378,
      "balls": 12642,
      "average": 36.92,
      "strikeRate": 74.18,
      "notOuts": 54,
      "highestScore": 153,
      "fifties": 58,
      "hundreds": 7
    },
    "bowling": {
      "innings": 32,
      "balls": 542,
      "wickets": 12,
      "bestBowling": {
        "wickets": 3,
        "runs": 19
      },
      "average": 45.16,
      "catches": 156,
      "economy": 6
    }
  },
  {
    "id": 193,
    "name": "Javagal Srinath",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 121,
      "runs": 883,
      "balls": 1104,
      "average": 10.63,
      "strikeRate": 79.98,
      "notOuts": 38,
      "highestScore": 53,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 226,
      "balls": 11971,
      "wickets": 315,
      "bestBowling": {
        "wickets": 5,
        "runs": 23
      },
      "average": 28.08,
      "catches": 32,
      "economy": 4.43
    }
  },
  {
    "id": 194,
    "name": "Venkatesh Prasad",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 45,
      "runs": 221,
      "balls": 312,
      "average": 7.12,
      "strikeRate": 70.83,
      "notOuts": 14,
      "highestScore": 19,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 160,
      "balls": 8129,
      "wickets": 196,
      "bestBowling": {
        "wickets": 5,
        "runs": 27
      },
      "average": 32.3,
      "catches": 37,
      "economy": 4.67
    }
  },
  {
    "id": 195,
    "name": "Ajay Jadeja",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 179,
      "runs": 5359,
      "balls": 7642,
      "average": 37.47,
      "strikeRate": 70.12,
      "notOuts": 36,
      "highestScore": 119,
      "fifties": 30,
      "hundreds": 6
    },
    "bowling": {
      "innings": 45,
      "balls": 1121,
      "wickets": 20,
      "bestBowling": {
        "wickets": 3,
        "runs": 3
      },
      "average": 56.05,
      "catches": 59,
      "economy": 6
    }
  },
  {
    "id": 196,
    "name": "Navjot Singh Sidhu",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 127,
      "runs": 4413,
      "balls": 6321,
      "average": 37.08,
      "strikeRate": 69.81,
      "notOuts": 8,
      "highestScore": 134,
      "fifties": 33,
      "hundreds": 6
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 35,
      "economy": null
    }
  },
  {
    "id": 197,
    "name": "Bas de Leede",
    "country": "Netherlands",
    "flag": "🇳🇱",
    "role": "All-rounder",
    "batting": {
      "innings": 32,
      "runs": 852,
      "balls": 1023,
      "average": 28.4,
      "strikeRate": 83.28,
      "notOuts": 2,
      "highestScore": 123,
      "fifties": 3,
      "hundreds": 1
    },
    "bowling": {
      "innings": 35,
      "balls": 1654,
      "wickets": 55,
      "bestBowling": {
        "wickets": 5,
        "runs": 52
      },
      "average": 30.07,
      "catches": 12,
      "economy": 6
    }
  },
  {
    "id": 198,
    "name": "Scott Edwards",
    "country": "Netherlands",
    "flag": "🇳🇱",
    "role": "WK-Batsman",
    "batting": {
      "innings": 38,
      "runs": 1254,
      "balls": 1481,
      "average": 38,
      "strikeRate": 84.67,
      "notOuts": 5,
      "highestScore": 86,
      "fifties": 11,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 52,
      "economy": null
    }
  },
  {
    "id": 199,
    "name": "Paul Stirling",
    "country": "Ireland",
    "flag": "🇮🇪",
    "role": "Batsman",
    "batting": {
      "innings": 154,
      "runs": 5621,
      "balls": 6512,
      "average": 38.5,
      "strikeRate": 86.31,
      "notOuts": 8,
      "highestScore": 177,
      "fifties": 28,
      "hundreds": 14
    },
    "bowling": {
      "innings": 85,
      "balls": 2314,
      "wickets": 43,
      "bestBowling": {
        "wickets": 6,
        "runs": 55
      },
      "average": 53.81,
      "catches": 55,
      "economy": 6
    }
  },
  {
    "id": 200,
    "name": "Andrew Balbirnie",
    "country": "Ireland",
    "flag": "🇮🇪",
    "role": "Batsman",
    "batting": {
      "innings": 102,
      "runs": 3042,
      "balls": 4123,
      "average": 32.36,
      "strikeRate": 73.78,
      "notOuts": 8,
      "highestScore": 145,
      "fifties": 14,
      "hundreds": 8
    },
    "bowling": {
      "innings": 1,
      "balls": 6,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 10
      },
      "average": 10,
      "catches": 40,
      "economy": 10
    }
  },
  {
    "id": 201,
    "name": "Joshua Little",
    "country": "Ireland",
    "flag": "🇮🇪",
    "role": "Bowler",
    "batting": {
      "innings": 20,
      "runs": 112,
      "balls": 148,
      "average": 8.61,
      "strikeRate": 75.67,
      "notOuts": 7,
      "highestScore": 24,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 38,
      "balls": 1982,
      "wickets": 56,
      "bestBowling": {
        "wickets": 4,
        "runs": 33
      },
      "average": 35.39,
      "catches": 8,
      "economy": 6
    }
  },
  {
    "id": 202,
    "name": "Harry Tector",
    "country": "Ireland",
    "flag": "🇮🇪",
    "role": "Batsman",
    "batting": {
      "innings": 35,
      "runs": 1450,
      "balls": 1723,
      "average": 53.7,
      "strikeRate": 84.15,
      "notOuts": 8,
      "highestScore": 113,
      "fifties": 11,
      "hundreds": 4
    },
    "bowling": {
      "innings": 12,
      "balls": 312,
      "wickets": 5,
      "bestBowling": {
        "wickets": 2,
        "runs": 12
      },
      "average": 62.4,
      "catches": 15,
      "economy": 6
    }
  },
  {
    "id": 203,
    "name": "Sikandar Raza",
    "country": "Zimbabwe",
    "flag": "🇿🇼",
    "role": "All-rounder",
    "batting": {
      "innings": 138,
      "runs": 4124,
      "balls": 4851,
      "average": 33.52,
      "strikeRate": 85.01,
      "notOuts": 15,
      "highestScore": 141,
      "fifties": 21,
      "hundreds": 7
    },
    "bowling": {
      "innings": 112,
      "balls": 4612,
      "wickets": 85,
      "bestBowling": {
        "wickets": 4,
        "runs": 25
      },
      "average": 54.25,
      "catches": 52,
      "economy": 6
    }
  },
  {
    "id": 204,
    "name": "Sean Williams",
    "country": "Zimbabwe",
    "flag": "🇿🇼",
    "role": "All-rounder",
    "batting": {
      "innings": 151,
      "runs": 4852,
      "balls": 5842,
      "average": 37.9,
      "strikeRate": 83.05,
      "notOuts": 23,
      "highestScore": 174,
      "fifties": 34,
      "hundreds": 8
    },
    "bowling": {
      "innings": 125,
      "balls": 4321,
      "wickets": 82,
      "bestBowling": {
        "wickets": 4,
        "runs": 29
      },
      "average": 52.69,
      "catches": 44,
      "economy": 6
    }
  },
  {
    "id": 205,
    "name": "Brendan Taylor",
    "country": "Zimbabwe",
    "flag": "🇿🇼",
    "role": "WK-Batsman",
    "batting": {
      "innings": 202,
      "runs": 6684,
      "balls": 8642,
      "average": 35.55,
      "strikeRate": 77.34,
      "notOuts": 14,
      "highestScore": 145,
      "fifties": 39,
      "hundreds": 11
    },
    "bowling": {
      "innings": 5,
      "balls": 72,
      "wickets": 2,
      "bestBowling": {
        "wickets": 1,
        "runs": 5
      },
      "average": 36,
      "catches": 142,
      "economy": 6
    }
  },
  {
    "id": 206,
    "name": "Andy Flower",
    "country": "Zimbabwe",
    "flag": "🇿🇼",
    "role": "WK-Batsman",
    "batting": {
      "innings": 212,
      "runs": 6786,
      "balls": 9123,
      "average": 35.34,
      "strikeRate": 74.38,
      "notOuts": 20,
      "highestScore": 145,
      "fifties": 55,
      "hundreds": 4
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 173,
      "economy": null
    }
  },
  {
    "id": 207,
    "name": "Heath Streak",
    "country": "Zimbabwe",
    "flag": "🇿🇼",
    "role": "All-rounder",
    "batting": {
      "innings": 157,
      "runs": 2943,
      "balls": 4065,
      "average": 28.29,
      "strikeRate": 72.39,
      "notOuts": 53,
      "highestScore": 79,
      "fifties": 13,
      "hundreds": 0
    },
    "bowling": {
      "innings": 188,
      "balls": 9654,
      "wickets": 239,
      "bestBowling": {
        "wickets": 5,
        "runs": 32
      },
      "average": 29.82,
      "catches": 46,
      "economy": 4.43
    }
  },
  {
    "id": 208,
    "name": "Richie Richardson",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 218,
      "runs": 6248,
      "balls": 9142,
      "average": 33.41,
      "strikeRate": 68.34,
      "notOuts": 31,
      "highestScore": 122,
      "fifties": 44,
      "hundreds": 5
    },
    "bowling": {
      "innings": 1,
      "balls": 6,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 4
      },
      "average": 4,
      "catches": 75,
      "economy": 4
    }
  },
  {
    "id": 209,
    "name": "Gordon Greenidge",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 127,
      "runs": 5134,
      "balls": 7854,
      "average": 45.03,
      "strikeRate": 65.36,
      "notOuts": 13,
      "highestScore": 133,
      "fifties": 31,
      "hundreds": 11
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 21
      },
      "average": 21,
      "catches": 45,
      "economy": 10.5
    }
  },
  {
    "id": 210,
    "name": "Desmond Haynes",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 237,
      "runs": 8648,
      "balls": 13745,
      "average": 41.37,
      "strikeRate": 62.91,
      "notOuts": 28,
      "highestScore": 152,
      "fifties": 57,
      "hundreds": 17
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 59,
      "economy": null
    }
  },
  {
    "id": 211,
    "name": "Jeff Dujon",
    "country": "West Indies",
    "flag": "🌴",
    "role": "WK-Batsman",
    "batting": {
      "innings": 120,
      "runs": 1945,
      "balls": 2854,
      "average": 23.15,
      "strikeRate": 68.15,
      "notOuts": 36,
      "highestScore": 82,
      "fifties": 6,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 183,
      "economy": null
    }
  },
  {
    "id": 212,
    "name": "Michael Holding",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 64,
      "runs": 282,
      "balls": 312,
      "average": 9.09,
      "strikeRate": 90.38,
      "notOuts": 33,
      "highestScore": 64,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 102,
      "balls": 5473,
      "wickets": 142,
      "bestBowling": {
        "wickets": 5,
        "runs": 26
      },
      "average": 21.36,
      "catches": 30,
      "economy": 3.33
    }
  },
  {
    "id": 213,
    "name": "Andy Roberts",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 40,
      "runs": 231,
      "balls": 315,
      "average": 10.04,
      "strikeRate": 73.33,
      "notOuts": 17,
      "highestScore": 37,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 56,
      "balls": 3127,
      "wickets": 87,
      "bestBowling": {
        "wickets": 5,
        "runs": 22
      },
      "average": 20.35,
      "catches": 6,
      "economy": 3.4
    }
  },
  {
    "id": 214,
    "name": "Geoffrey Boycott",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 36,
      "runs": 1082,
      "balls": 2012,
      "average": 36.06,
      "strikeRate": 53.77,
      "notOuts": 6,
      "highestScore": 105,
      "fifties": 9,
      "hundreds": 1
    },
    "bowling": {
      "innings": 5,
      "balls": 142,
      "wickets": 5,
      "bestBowling": {
        "wickets": 2,
        "runs": 14
      },
      "average": 28.4,
      "catches": 5,
      "economy": 6
    }
  },
  {
    "id": 215,
    "name": "David Gower",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 111,
      "runs": 3179,
      "balls": 4231,
      "average": 32.77,
      "strikeRate": 75.13,
      "notOuts": 14,
      "highestScore": 158,
      "fifties": 12,
      "hundreds": 7
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 36,
      "economy": 5.9
    }
  },
  {
    "id": 216,
    "name": "Allan Lamb",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 118,
      "runs": 4010,
      "balls": 5321,
      "average": 39.31,
      "strikeRate": 75.36,
      "notOuts": 16,
      "highestScore": 118,
      "fifties": 26,
      "hundreds": 4
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 1,
      "bestBowling": {
        "wickets": 1,
        "runs": 6
      },
      "average": 6,
      "catches": 42,
      "economy": 3
    }
  },
  {
    "id": 217,
    "name": "Marcus Trescothick",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 122,
      "runs": 4335,
      "balls": 5087,
      "average": 37.37,
      "strikeRate": 85.21,
      "notOuts": 6,
      "highestScore": 137,
      "fifties": 21,
      "hundreds": 12
    },
    "bowling": {
      "innings": 1,
      "balls": 12,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 45,
      "economy": 5.44
    }
  },
  {
    "id": 218,
    "name": "Andrew Strauss",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 126,
      "runs": 4205,
      "balls": 5214,
      "average": 35.63,
      "strikeRate": 80.64,
      "notOuts": 8,
      "highestScore": 158,
      "fifties": 27,
      "hundreds": 6
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 46,
      "economy": null
    }
  },
  {
    "id": 219,
    "name": "Graeme Hick",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Batsman",
    "batting": {
      "innings": 118,
      "runs": 3846,
      "balls": 5214,
      "average": 37.33,
      "strikeRate": 73.76,
      "notOuts": 15,
      "highestScore": 126,
      "fifties": 27,
      "hundreds": 5
    },
    "bowling": {
      "innings": 52,
      "balls": 1642,
      "wickets": 30,
      "bestBowling": {
        "wickets": 5,
        "runs": 33
      },
      "average": 54.73,
      "catches": 56,
      "economy": 6
    }
  },
  {
    "id": 220,
    "name": "Darren Gough",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 65,
      "runs": 609,
      "balls": 842,
      "average": 12.42,
      "strikeRate": 72.32,
      "notOuts": 16,
      "highestScore": 46,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 156,
      "balls": 8462,
      "wickets": 235,
      "bestBowling": {
        "wickets": 5,
        "runs": 44
      },
      "average": 26.29,
      "catches": 25,
      "economy": 4.38
    }
  },
  {
    "id": 221,
    "name": "Bob Willis",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 40,
      "runs": 125,
      "balls": 213,
      "average": 6.25,
      "strikeRate": 58.68,
      "notOuts": 20,
      "highestScore": 24,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 64,
      "balls": 3564,
      "wickets": 80,
      "bestBowling": {
        "wickets": 4,
        "runs": 11
      },
      "average": 24.6,
      "catches": 15,
      "economy": 3.31
    }
  },
  {
    "id": 222,
    "name": "Safyaan Sharif",
    "country": "Scotland",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 35,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 92,
      "balls": 4600,
      "wickets": 125,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 29.8,
      "catches": null,
      "economy": 5.11
    }
  },
  {
    "id": 223,
    "name": "Kusal Mendis",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "WK-Batsman",
    "batting": {
      "innings": 110,
      "runs": 3342,
      "balls": 3812,
      "average": 32.76,
      "strikeRate": 87.67,
      "notOuts": 8,
      "highestScore": 122,
      "fifties": 24,
      "hundreds": 3
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 105,
      "economy": null
    }
  },
  {
    "id": 224,
    "name": "Pathum Nissanka",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Batsman",
    "batting": {
      "innings": 52,
      "runs": 2154,
      "balls": 2421,
      "average": 44.87,
      "strikeRate": 88.97,
      "notOuts": 4,
      "highestScore": 210,
      "fifties": 13,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 18,
      "economy": null
    }
  },
  {
    "id": 225,
    "name": "Charith Asalanka",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Batsman",
    "batting": {
      "innings": 48,
      "runs": 1852,
      "balls": 2054,
      "average": 44.09,
      "strikeRate": 90.16,
      "notOuts": 6,
      "highestScore": 110,
      "fifties": 11,
      "hundreds": 3
    },
    "bowling": {
      "innings": 12,
      "balls": 312,
      "wickets": 6,
      "bestBowling": {
        "wickets": 4,
        "runs": 18
      },
      "average": 45.31,
      "catches": 22,
      "economy": 5.23
    }
  },
  {
    "id": 226,
    "name": "Dasun Shanaka",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 64,
      "runs": 1254,
      "balls": 1421,
      "average": 21.62,
      "strikeRate": 88.24,
      "notOuts": 6,
      "highestScore": 108,
      "fifties": 3,
      "hundreds": 2
    },
    "bowling": {
      "innings": 53,
      "balls": 1642,
      "wickets": 28,
      "bestBowling": {
        "wickets": 5,
        "runs": 43
      },
      "average": 51.34,
      "catches": 28,
      "economy": 5.25
    }
  },
  {
    "id": 227,
    "name": "Maheesh Theekshana",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "role": "Bowler",
    "batting": {
      "innings": 25,
      "runs": 188,
      "balls": 265,
      "average": 9.4,
      "strikeRate": 70.94,
      "notOuts": 5,
      "highestScore": 29,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 42,
      "balls": 2314,
      "wickets": 56,
      "bestBowling": {
        "wickets": 4,
        "runs": 28
      },
      "average": 38.12,
      "catches": 15,
      "economy": 5.54
    }
  },
  {
    "id": 228,
    "name": "Zeeshan Maqsood",
    "country": "Oman",
    "flag": "🇴🇲",
    "role": "All-rounder",
    "batting": {
      "innings": 65,
      "runs": 1421,
      "balls": 1776,
      "average": 21.861538461538462,
      "strikeRate": 80,
      "notOuts": 6,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 55,
      "balls": 2750,
      "wickets": 62,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 43,
      "economy": 2.25
    }
  },
  {
    "id": 229,
    "name": "Marco Jansen",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 25,
      "runs": 512,
      "balls": 542,
      "average": 28.44,
      "strikeRate": 94.46,
      "notOuts": 7,
      "highestScore": 84,
      "fifties": 2,
      "hundreds": 0
    },
    "bowling": {
      "innings": 32,
      "balls": 1654,
      "wickets": 52,
      "bestBowling": {
        "wickets": 5,
        "runs": 39
      },
      "average": 33.05,
      "catches": 12,
      "economy": 6.24
    }
  },
  {
    "id": 230,
    "name": "Keshav Maharaj",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 28,
      "runs": 212,
      "balls": 242,
      "average": 10.6,
      "strikeRate": 87.6,
      "notOuts": 8,
      "highestScore": 40,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 45,
      "balls": 2311,
      "wickets": 55,
      "bestBowling": {
        "wickets": 4,
        "runs": 33
      },
      "average": 38.12,
      "catches": 15,
      "economy": 5.44
    }
  },
  {
    "id": 231,
    "name": "Tabraiz Shamsi",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 12,
      "runs": 32,
      "balls": 54,
      "average": 5.33,
      "strikeRate": 59.25,
      "notOuts": 6,
      "highestScore": 10,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 52,
      "balls": 2642,
      "wickets": 68,
      "bestBowling": {
        "wickets": 5,
        "runs": 49
      },
      "average": 35.12,
      "catches": 10,
      "economy": 5.42
    }
  },
  {
    "id": 232,
    "name": "Aqib Ilyas",
    "country": "Oman",
    "flag": "🇴🇲",
    "role": "Batsman",
    "batting": {
      "innings": 45,
      "runs": 1612,
      "balls": 1831,
      "average": 35.82222222222222,
      "strikeRate": 88,
      "notOuts": 4,
      "highestScore": 102,
      "fifties": 11,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 233,
    "name": "Imam-ul-Haq",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 72,
      "runs": 3122,
      "balls": 3812,
      "average": 48.78,
      "strikeRate": 81.89,
      "notOuts": 8,
      "highestScore": 151,
      "fifties": 20,
      "hundreds": 9
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 25,
      "economy": null
    }
  },
  {
    "id": 234,
    "name": "Hasan Ali",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 45,
      "runs": 412,
      "balls": 395,
      "average": 13.73,
      "strikeRate": 104.3,
      "notOuts": 15,
      "highestScore": 59,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 65,
      "balls": 3514,
      "wickets": 104,
      "bestBowling": {
        "wickets": 5,
        "runs": 18
      },
      "average": 30.12,
      "catches": 20,
      "economy": 5.35
    }
  },
  {
    "id": 235,
    "name": "Imad Wasim",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 55,
      "runs": 1052,
      "balls": 1002,
      "average": 40.46,
      "strikeRate": 104.99,
      "notOuts": 29,
      "highestScore": 63,
      "fifties": 5,
      "hundreds": 0
    },
    "bowling": {
      "innings": 55,
      "balls": 3012,
      "wickets": 44,
      "bestBowling": {
        "wickets": 5,
        "runs": 14
      },
      "average": 44.15,
      "catches": 15,
      "economy": 3.87
    }
  },
  {
    "id": 236,
    "name": "Jatinder Singh",
    "country": "Oman",
    "flag": "🇴🇲",
    "role": "Batsman",
    "batting": {
      "innings": 60,
      "runs": 1854,
      "balls": 2376,
      "average": 30.9,
      "strikeRate": 78,
      "notOuts": 6,
      "highestScore": 103,
      "fifties": 12,
      "hundreds": 3
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 237,
    "name": "Brandon King",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 32,
      "runs": 1254,
      "balls": 1421,
      "average": 40.45,
      "strikeRate": 88.24,
      "notOuts": 1,
      "highestScore": 112,
      "fifties": 6,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 15,
      "economy": null
    }
  },
  {
    "id": 238,
    "name": "Bilal Khan",
    "country": "Oman",
    "flag": "🇴🇲",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 28,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 55,
      "balls": 2750,
      "wickets": 95,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 19.8,
      "catches": null,
      "economy": 4.24
    }
  },
  {
    "id": 239,
    "name": "Kaleemullah",
    "country": "Oman",
    "flag": "🇴🇲",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 35,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 45,
      "balls": 2250,
      "wickets": 48,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30.5,
      "catches": null,
      "economy": 5.23
    }
  },
  {
    "id": 240,
    "name": "Assad Vala",
    "country": "PNG",
    "flag": "🇵🇬",
    "role": "All-rounder",
    "batting": {
      "innings": 75,
      "runs": 1812,
      "balls": 2416,
      "average": 24.16,
      "strikeRate": 75,
      "notOuts": 7,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 60,
      "balls": 3000,
      "wickets": 52,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 49,
      "economy": 2.4
    }
  },
  {
    "id": 241,
    "name": "Charles Amini",
    "country": "PNG",
    "flag": "🇵🇬",
    "role": "All-rounder",
    "batting": {
      "innings": 55,
      "runs": 954,
      "balls": 1163,
      "average": 17.345454545454544,
      "strikeRate": 82,
      "notOuts": 5,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 52,
      "balls": 2600,
      "wickets": 45,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 37,
      "economy": 2.2
    }
  },
  {
    "id": 242,
    "name": "Norman Vanua",
    "country": "PNG",
    "flag": "🇵🇬",
    "role": "All-rounder",
    "batting": {
      "innings": 50,
      "runs": 742,
      "balls": 674,
      "average": 14.84,
      "strikeRate": 110,
      "notOuts": 5,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 48,
      "balls": 2400,
      "wickets": 38,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 34,
      "economy": 1.64
    }
  },
  {
    "id": 243,
    "name": "Mansoor Ali Khan Pataudi",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 46,
      "runs": 2793,
      "balls": 4296,
      "average": 60.71739130434783,
      "strikeRate": 65,
      "notOuts": 4,
      "highestScore": 106,
      "fifties": 16,
      "hundreds": 6
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 244,
    "name": "Bishan Singh Bedi",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 80,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 67,
      "balls": 3350,
      "wickets": 266,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 28.7,
      "catches": null,
      "economy": 2.15
    }
  },
  {
    "id": 245,
    "name": "Bhagwath Chandrasekhar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 65,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 58,
      "balls": 2900,
      "wickets": 242,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 29.7,
      "catches": null,
      "economy": 2.74
    }
  },
  {
    "id": 246,
    "name": "Erapalli Prasanna",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 75,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 49,
      "balls": 2450,
      "wickets": 189,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30.3,
      "catches": null,
      "economy": 2.42
    }
  },
  {
    "id": 247,
    "name": "Srinivas Venkataraghavan",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 95,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 57,
      "balls": 2850,
      "wickets": 156,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 36.1,
      "catches": null,
      "economy": 2.28
    }
  },
  {
    "id": 248,
    "name": "Madan Lal",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 67,
      "runs": 1002,
      "balls": 1336,
      "average": 14.955223880597014,
      "strikeRate": 75,
      "notOuts": 6,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 67,
      "balls": 3350,
      "wickets": 73,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 46,
      "economy": 2.4
    }
  },
  {
    "id": 249,
    "name": "Roger Binny",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 72,
      "runs": 830,
      "balls": 1012,
      "average": 11.527777777777779,
      "strikeRate": 82,
      "notOuts": 7,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 72,
      "balls": 3600,
      "wickets": 77,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 50,
      "economy": 2.2
    }
  },
  {
    "id": 250,
    "name": "Sandeep Patil",
    "country": "India",
    "flag": "🇮🇳",
    "role": "Batsman",
    "batting": {
      "innings": 45,
      "runs": 1005,
      "balls": 1182,
      "average": 22.333333333333332,
      "strikeRate": 85,
      "notOuts": 4,
      "highestScore": 59,
      "fifties": 9,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 251,
    "name": "Doug Walters",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 74,
      "runs": 5357,
      "balls": 6867,
      "average": 72.39189189189189,
      "strikeRate": 78,
      "notOuts": 7,
      "highestScore": 115,
      "fifties": 33,
      "hundreds": 15
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 252,
    "name": "Jeff Thomson",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 52,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 50,
      "balls": 2500,
      "wickets": 200,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 28,
      "catches": null,
      "economy": 3.23
    }
  },
  {
    "id": 253,
    "name": "Dennis Lillee",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 52,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 70,
      "balls": 3500,
      "wickets": 355,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 23.9,
      "catches": null,
      "economy": 2.76
    }
  },
  {
    "id": 254,
    "name": "Greg Chappell",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 87,
      "runs": 7110,
      "balls": 9480,
      "average": 81.72413793103448,
      "strikeRate": 75,
      "notOuts": 8,
      "highestScore": 124,
      "fifties": 31,
      "hundreds": 24
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 255,
    "name": "Ian Chappell",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 75,
      "runs": 5345,
      "balls": 7635,
      "average": 71.26666666666667,
      "strikeRate": 70,
      "notOuts": 7,
      "highestScore": 114,
      "fifties": 26,
      "hundreds": 14
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 256,
    "name": "Bill Lawry",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 67,
      "runs": 5234,
      "balls": 8723,
      "average": 78.11940298507463,
      "strikeRate": 60,
      "notOuts": 6,
      "highestScore": 113,
      "fifties": 27,
      "hundreds": 13
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 257,
    "name": "Bob Simpson",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 62,
      "runs": 4869,
      "balls": 7490,
      "average": 78.53225806451613,
      "strikeRate": 65,
      "notOuts": 6,
      "highestScore": 110,
      "fifties": 27,
      "hundreds": 10
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 258,
    "name": "Richie Benaud",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "All-rounder",
    "batting": {
      "innings": 63,
      "runs": 2201,
      "balls": 3236,
      "average": 34.93650793650794,
      "strikeRate": 68,
      "notOuts": 6,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 63,
      "balls": 3150,
      "wickets": 248,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 44,
      "economy": 2.65
    }
  },
  {
    "id": 259,
    "name": "Neil Harvey",
    "country": "Australia",
    "flag": "🇦🇺",
    "role": "Batsman",
    "batting": {
      "innings": 79,
      "runs": 6149,
      "balls": 8784,
      "average": 77.83544303797468,
      "strikeRate": 70,
      "notOuts": 7,
      "highestScore": 121,
      "fifties": 24,
      "hundreds": 21
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 260,
    "name": "Mushtaq Ahmed",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 45,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 144,
      "balls": 7200,
      "wickets": 185,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 31,
      "catches": null,
      "economy": 4.13
    }
  },
  {
    "id": 261,
    "name": "Abdul Qadir",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 42,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 104,
      "balls": 5200,
      "wickets": 132,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 26.1,
      "catches": null,
      "economy": 3.73
    }
  },
  {
    "id": 262,
    "name": "Majid Khan",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 82,
      "runs": 2262,
      "balls": 3141,
      "average": 27.585365853658537,
      "strikeRate": 72,
      "notOuts": 8,
      "highestScore": 101,
      "fifties": 14,
      "hundreds": 1
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 263,
    "name": "Mudassar Nazar",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "All-rounder",
    "batting": {
      "innings": 122,
      "runs": 2653,
      "balls": 4421,
      "average": 21.74590163934426,
      "strikeRate": 60,
      "notOuts": 12,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 115,
      "balls": 5750,
      "wickets": 111,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 84,
      "economy": 3
    }
  },
  {
    "id": 264,
    "name": "Mohsin Khan",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 75,
      "runs": 1877,
      "balls": 2760,
      "average": 25.026666666666667,
      "strikeRate": 68,
      "notOuts": 7,
      "highestScore": 102,
      "fifties": 8,
      "hundreds": 2
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 265,
    "name": "Saleem Malik",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 283,
      "runs": 7170,
      "balls": 9434,
      "average": 25.335689045936395,
      "strikeRate": 76,
      "notOuts": 28,
      "highestScore": 105,
      "fifties": 47,
      "hundreds": 5
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 266,
    "name": "Ijaz Ahmed",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Batsman",
    "batting": {
      "innings": 250,
      "runs": 6564,
      "balls": 8205,
      "average": 26.256,
      "strikeRate": 80,
      "notOuts": 25,
      "highestScore": 110,
      "fifties": 37,
      "hundreds": 10
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 267,
    "name": "Aaqib Javed",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 48,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 163,
      "balls": 8150,
      "wickets": 182,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 31.4,
      "catches": null,
      "economy": 3.92
    }
  },
  {
    "id": 268,
    "name": "George Headley",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 35,
      "runs": 2190,
      "balls": 2737,
      "average": 62.57142857142857,
      "strikeRate": 65,
      "notOuts": 5,
      "highestScore": 100,
      "fifties": 10,
      "hundreds": 10
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": 30,
      "catches": 30,
      "economy": 2.77
    }
  },
  {
    "id": 269,
    "name": "Everton Weekes",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 81,
      "runs": 4455,
      "balls": 5568,
      "average": 55,
      "strikeRate": 68,
      "notOuts": 5,
      "highestScore": 100,
      "fifties": 10,
      "hundreds": 15
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": 30,
      "catches": 30,
      "economy": 2.65
    }
  },
  {
    "id": 270,
    "name": "Reece Topley",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "Bowler",
    "batting": {
      "innings": 12,
      "runs": 15,
      "balls": 24,
      "average": 2.14,
      "strikeRate": 62.5,
      "notOuts": 5,
      "highestScore": 6,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 32,
      "balls": 1451,
      "wickets": 46,
      "bestBowling": {
        "wickets": 6,
        "runs": 24
      },
      "average": 29.12,
      "catches": 6,
      "economy": 5.54
    }
  },
  {
    "id": 271,
    "name": "David Willey",
    "country": "England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "role": "All-rounder",
    "batting": {
      "innings": 52,
      "runs": 651,
      "balls": 752,
      "average": 24.11,
      "strikeRate": 86.57,
      "notOuts": 25,
      "highestScore": 51,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 70,
      "balls": 3127,
      "wickets": 94,
      "bestBowling": {
        "wickets": 4,
        "runs": 25
      },
      "average": 32.14,
      "catches": 22,
      "economy": 5.8
    }
  },
  {
    "id": 272,
    "name": "Wayne Parnell",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 55,
      "runs": 562,
      "balls": 712,
      "average": 18.12,
      "strikeRate": 78.93,
      "notOuts": 14,
      "highestScore": 56,
      "fifties": 1,
      "hundreds": 0
    },
    "bowling": {
      "innings": 70,
      "balls": 3121,
      "wickets": 98,
      "bestBowling": {
        "wickets": 5,
        "runs": 48
      },
      "average": 31.84,
      "catches": 25,
      "economy": 6
    }
  },
  {
    "id": 273,
    "name": "Lockie Ferguson",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Bowler",
    "batting": {
      "innings": 18,
      "runs": 45,
      "balls": 62,
      "average": 4.5,
      "strikeRate": 72.58,
      "notOuts": 8,
      "highestScore": 12,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 65,
      "balls": 3142,
      "wickets": 91,
      "bestBowling": {
        "wickets": 5,
        "runs": 45
      },
      "average": 32.14,
      "catches": 15,
      "economy": 5.59
    }
  },
  {
    "id": 274,
    "name": "Ish Sodhi",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "role": "Bowler",
    "batting": {
      "innings": 32,
      "runs": 212,
      "balls": 285,
      "average": 11.15,
      "strikeRate": 74.38,
      "notOuts": 13,
      "highestScore": 35,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 60,
      "balls": 3012,
      "wickets": 65,
      "bestBowling": {
        "wickets": 4,
        "runs": 25
      },
      "average": 46.33,
      "catches": 20,
      "economy": 6
    }
  },
  {
    "id": 275,
    "name": "Roy Gilchrist",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 55,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 135,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 26.6,
      "catches": null,
      "economy": 2.9
    }
  },
  {
    "id": 276,
    "name": "Sandeep Lamichhane",
    "country": "Nepal",
    "flag": "🇳🇵",
    "role": "Bowler",
    "batting": {
      "innings": 25,
      "runs": 181,
      "balls": 212,
      "average": 10.05,
      "strikeRate": 85.37,
      "notOuts": 7,
      "highestScore": 35,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 51,
      "balls": 2642,
      "wickets": 112,
      "bestBowling": {
        "wickets": 6,
        "runs": 11
      },
      "average": 18.05,
      "catches": 10,
      "economy": 4.59
    }
  },
  {
    "id": 277,
    "name": "Ryan ten Doeschate",
    "country": "Netherlands",
    "flag": "🇳🇱",
    "role": "All-rounder",
    "batting": {
      "innings": 32,
      "runs": 1541,
      "balls": 1682,
      "average": 67,
      "strikeRate": 91.61,
      "notOuts": 9,
      "highestScore": 119,
      "fifties": 9,
      "hundreds": 5
    },
    "bowling": {
      "innings": 33,
      "balls": 1421,
      "wickets": 55,
      "bestBowling": {
        "wickets": 4,
        "runs": 31
      },
      "average": 24.12,
      "catches": 15,
      "economy": 5.6
    }
  },
  {
    "id": 278,
    "name": "Wes Hall",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 58,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 73,
      "balls": 3650,
      "wickets": 192,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 26.3,
      "catches": null,
      "economy": 2.72
    }
  },
  {
    "id": 279,
    "name": "Kevin O'Brien",
    "country": "Ireland",
    "flag": "🇮🇪",
    "role": "All-rounder",
    "batting": {
      "innings": 150,
      "runs": 3619,
      "balls": 4123,
      "average": 29.42,
      "strikeRate": 87.77,
      "notOuts": 27,
      "highestScore": 113,
      "fifties": 18,
      "hundreds": 2
    },
    "bowling": {
      "innings": 120,
      "balls": 5124,
      "wickets": 114,
      "bestBowling": {
        "wickets": 4,
        "runs": 13
      },
      "average": 32.75,
      "catches": 68,
      "economy": 4.37
    }
  },
  {
    "id": 280,
    "name": "William Porterfield",
    "country": "Ireland",
    "flag": "🇮🇪",
    "role": "Batsman",
    "batting": {
      "innings": 145,
      "runs": 4343,
      "balls": 6321,
      "average": 30.58,
      "strikeRate": 68.7,
      "notOuts": 3,
      "highestScore": 139,
      "fifties": 20,
      "hundreds": 11
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": 66,
      "economy": null
    }
  },
  {
    "id": 281,
    "name": "Charlie Griffith",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 50,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 31,
      "balls": 1550,
      "wickets": 94,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 24.3,
      "catches": null,
      "economy": 2.92
    }
  },
  {
    "id": 282,
    "name": "Lance Gibbs",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 85,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 79,
      "balls": 3950,
      "wickets": 309,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 29,
      "catches": null,
      "economy": 2.05
    }
  },
  {
    "id": 283,
    "name": "Rohan Kanhai",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 79,
      "runs": 6227,
      "balls": 8895,
      "average": 78.82278481012658,
      "strikeRate": 70,
      "notOuts": 7,
      "highestScore": 115,
      "fifties": 28,
      "hundreds": 15
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 284,
    "name": "Alvin Kallicharran",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 81,
      "runs": 4399,
      "balls": 6469,
      "average": 54.30864197530864,
      "strikeRate": 68,
      "notOuts": 8,
      "highestScore": 112,
      "fifties": 21,
      "hundreds": 12
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 285,
    "name": "Lawrence Rowe",
    "country": "West Indies",
    "flag": "🌴",
    "role": "Batsman",
    "batting": {
      "innings": 30,
      "runs": 2047,
      "balls": 3149,
      "average": 68.23333333333333,
      "strikeRate": 65,
      "notOuts": 3,
      "highestScore": 107,
      "fifties": 7,
      "hundreds": 7
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 286,
    "name": "Peter Pollock",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 55,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 116,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 24.1,
      "catches": null,
      "economy": 2.63
    }
  },
  {
    "id": 287,
    "name": "Eddie Barlow",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 35,
      "runs": 2516,
      "balls": 3594,
      "average": 71.88571428571429,
      "strikeRate": 70,
      "notOuts": 3,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 40,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 24,
      "economy": 2.57
    }
  },
  {
    "id": 288,
    "name": "Mike Procter",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 35,
      "runs": 1200,
      "balls": 1411,
      "average": 34.285714285714285,
      "strikeRate": 85,
      "notOuts": 3,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 41,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 24,
      "economy": 2.12
    }
  },
  {
    "id": 289,
    "name": "Barry Richards",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 35,
      "runs": 2500,
      "balls": 3333,
      "average": 71.42857142857143,
      "strikeRate": 75,
      "notOuts": 3,
      "highestScore": 109,
      "fifties": 15,
      "hundreds": 9
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 290,
    "name": "Graeme Pollock",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 35,
      "runs": 2256,
      "balls": 3133,
      "average": 64.45714285714286,
      "strikeRate": 72,
      "notOuts": 3,
      "highestScore": 107,
      "fifties": 11,
      "hundreds": 7
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 291,
    "name": "Peter Kirsten",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Batsman",
    "batting": {
      "innings": 40,
      "runs": 1293,
      "balls": 1847,
      "average": 32.325,
      "strikeRate": 70,
      "notOuts": 4,
      "highestScore": 59,
      "fifties": 9,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 292,
    "name": "Dave Richardson",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "WK-Batsman",
    "batting": {
      "innings": 122,
      "runs": 1359,
      "balls": 2090,
      "average": 11.139344262295081,
      "strikeRate": 65,
      "notOuts": 12,
      "highestScore": 56,
      "fifties": 6,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 293,
    "name": "Pat Symcox",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 55,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 80,
      "balls": 4000,
      "wickets": 72,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 34.5,
      "catches": null,
      "economy": 3.76
    }
  },
  {
    "id": 294,
    "name": "Paul Adams",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": null,
      "strikeRate": 62,
      "notOuts": null,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 45,
      "balls": 2250,
      "wickets": 134,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 32.8,
      "catches": null,
      "economy": 3.17
    }
  },
  {
    "id": 295,
    "name": "Manoj Prabhakar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 130,
      "runs": 1858,
      "balls": 2580,
      "average": 14.292307692307693,
      "strikeRate": 72,
      "notOuts": 13,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 98,
      "balls": 4900,
      "wickets": 96,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 84,
      "economy": 2.5
    }
  },
  {
    "id": 296,
    "name": "Nayan Mongia",
    "country": "India",
    "flag": "🇮🇳",
    "role": "WK-Batsman",
    "batting": {
      "innings": 140,
      "runs": 1272,
      "balls": 1956,
      "average": 9.085714285714285,
      "strikeRate": 65,
      "notOuts": 14,
      "highestScore": 54,
      "fifties": 4,
      "hundreds": 0
    },
    "bowling": {
      "innings": 0,
      "balls": 0,
      "wickets": 0,
      "bestBowling": null,
      "average": null,
      "catches": null,
      "economy": null
    }
  },
  {
    "id": 297,
    "name": "Ajit Agarkar",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 191,
      "runs": 1273,
      "balls": 1591,
      "average": 6.664921465968586,
      "strikeRate": 80,
      "notOuts": 19,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 188,
      "balls": 9400,
      "wickets": 288,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 133,
      "economy": 2.25
    }
  },
  {
    "id": 298,
    "name": "Hansie Cronje",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "All-rounder",
    "batting": {
      "innings": 188,
      "runs": 5565,
      "balls": 7420,
      "average": 29.601063829787233,
      "strikeRate": 75,
      "notOuts": 18,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 150,
      "balls": 7500,
      "wickets": 114,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 124,
      "economy": 2.4
    }
  },
  {
    "id": 299,
    "name": "Kyle Abbott",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": 0,
      "strikeRate": 30,
      "notOuts": 5,
      "highestScore": 100,
      "fifties": 10,
      "hundreds": 0
    },
    "bowling": {
      "innings": 35,
      "balls": 1750,
      "wickets": 55,
      "bestBowling": null,
      "average": 25.4,
      "catches": 30,
      "economy": 5.08
    }
  },
  {
    "id": 300,
    "name": "Andre Nel",
    "country": "South Africa",
    "flag": "🇿🇦",
    "role": "Bowler",
    "batting": {
      "innings": 0,
      "runs": 0,
      "balls": 0,
      "average": 0,
      "strikeRate": 38,
      "notOuts": 5,
      "highestScore": 100,
      "fifties": 10,
      "hundreds": 0
    },
    "bowling": {
      "innings": 79,
      "balls": 3950,
      "wickets": 106,
      "bestBowling": null,
      "average": 31.5,
      "catches": 30,
      "economy": 4.97
    }
  },
  {
    "id": 301,
    "name": "Kedar Jadhav",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 73,
      "runs": 1389,
      "balls": 1736,
      "average": 19.027397260273972,
      "strikeRate": 101,
      "notOuts": 5,
      "highestScore": 100,
      "fifties": 10,
      "hundreds": 0
    },
    "bowling": {
      "innings": 40,
      "balls": 2000,
      "wickets": 27,
      "bestBowling": null,
      "average": 30,
      "catches": 30,
      "economy": 1.78
    }
  },
  {
    "id": 302,
    "name": "Robin Singh",
    "country": "India",
    "flag": "🇮🇳",
    "role": "All-rounder",
    "batting": {
      "innings": 113,
      "runs": 2336,
      "balls": 3156,
      "average": 20.672566371681416,
      "strikeRate": 74,
      "notOuts": 11,
      "highestScore": null,
      "fifties": 0,
      "hundreds": 0
    },
    "bowling": {
      "innings": 102,
      "balls": 5100,
      "wickets": 69,
      "bestBowling": {
        "wickets": 5,
        "runs": 25
      },
      "average": 30,
      "catches": 76,
      "economy": 2.43
    }
  }
];

module.exports = cricketers;