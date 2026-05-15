export type Question = {
  id: number;
  category: string;
  question: string;
  options: string[];
  answer: string;
};

export const quizData: Question[] = [
  // Computer Science
  {
    id: 1,
    category: "Computer Science",
    question: "What is the full form of CPU?",
    options: [
      "Central Process Unit",
      "Central Processing Unit",
      "Computer Unit",
      "Control Unit"
    ],
    answer: "Central Processing Unit"
  },
  {
    id: 2,
    category: "Computer Science",
    question: "Which of the following is an operating system?",
    options: ["Python", "Linux", "HTML", "Java"],
    answer: "Linux"
  },
  {
    id: 3,
    category: "Computer Science",
    question: "What does HTTP stand for?",
    options: [
      "Hypertext Transfer Protocol",
      "Hyperlink Text Transfer Protocol",
      "High Tech Transfer Protocol",
      "Hypertext Transition Protocol"
    ],
    answer: "Hypertext Transfer Protocol"
  },
  {
    id: 9,
    category: "Computer Science",
    question: "Which language is used for web styling?",
    options: ["HTML", "CSS", "JS", "PHP"],
    answer: "CSS"
  },
  {
    id: 10,
    category: "Computer Science",
    question: "What is the primary function of RAM?",
    options: ["Permanent Storage", "Temporary Data Storage", "Processing Power", "Graphics Rendering"],
    answer: "Temporary Data Storage"
  },
  // GK
  {
    id: 4,
    category: "GK",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    id: 5,
    category: "GK",
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: "William Shakespeare"
  },
  {
    id: 11,
    category: "GK",
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    id: 12,
    category: "GK",
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  },
  {
    id: 13,
    category: "GK",
    question: "Who is known as the 'Iron Man of India'?",
    options: ["Sardar Vallabhbhai Patel", "Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose"],
    answer: "Sardar Vallabhbhai Patel"
  },
  // Math
  {
    id: 6,
    category: "Math",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: "12"
  },
  {
    id: 7,
    category: "Math",
    question: "What is 25 * 5?",
    options: ["100", "125", "150", "75"],
    answer: "125"
  },
  {
    id: 14,
    category: "Math",
    question: "What is the value of Pi (approx)?",
    options: ["3.14", "2.14", "3.41", "4.13"],
    answer: "3.14"
  },
  {
    id: 15,
    category: "Math",
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6"
  },
  {
    id: 16,
    category: "Math",
    question: "What is 15% of 200?",
    options: ["20", "25", "30", "35"],
    answer: "30"
  },
  // Reasoning
  {
    id: 8,
    category: "Reasoning",
    question: "Find the odd one out: Apple, Banana, Carrot, Grapes",
    options: ["Apple", "Banana", "Carrot", "Grapes"],
    answer: "Carrot"
  },
  {
    id: 17,
    category: "Reasoning",
    question: "If A = 1, B = 2, what is C + D?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  },
  {
    id: 18,
    category: "Reasoning",
    question: "What comes next: 2, 4, 8, 16, ...?",
    options: ["24", "30", "32", "36"],
    answer: "32"
  },
  {
    id: 19,
    category: "Reasoning",
    question: "Book is to Reading as Fork is to ...?",
    options: ["Writing", "Eating", "Cutting", "Digging"],
    answer: "Eating"
  },
  {
    id: 20,
    category: "Reasoning",
    question: "Which number should replace the question mark? 1, 4, 9, 16, ?",
    options: ["20", "24", "25", "30"],
    answer: "25"
  },
  // Science
  {
    id: 21,
    category: "Science",
    question: "What is the chemical symbol for water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: "H2O"
  },
  {
    id: 22,
    category: "Science",
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide"
  },
  {
    id: 23,
    category: "Science",
    question: "What is the power house of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"],
    answer: "Mitochondria"
  },
  {
    id: 24,
    category: "Science",
    question: "What is the speed of light approx?",
    options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
    answer: "300,000 km/s"
  },
  {
    id: 25,
    category: "Science",
    question: "Which vitamin is obtained from Sunlight?",
    options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
    answer: "Vitamin D"
  },
  // History
  {
    id: 26,
    category: "History",
    question: "Who was the first Prime Minister of India?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Dr. B.R. Ambedkar", "Sardar Patel"],
    answer: "Jawaharlal Nehru"
  },
  {
    id: 27,
    category: "History",
    question: "In which year did World War II end?",
    options: ["1918", "1942", "1945", "1950"],
    answer: "1945"
  },
  {
    id: 28,
    category: "History",
    question: "The French Revolution began in which year?",
    options: ["1776", "1789", "1804", "1815"],
    answer: "1789"
  },
  {
    id: 29,
    category: "History",
    question: "Who built the Taj Mahal?",
    options: ["Akbar", "Shah Jahan", "Babur", "Humayun"],
    answer: "Shah Jahan"
  },
  {
    id: 30,
    category: "History",
    question: "Which civilization is known for the Great Bath?",
    options: ["Mesopotamian", "Egyptian", "Indus Valley", "Chinese"],
    answer: "Indus Valley"
  },
  // Geography
  {
    id: 31,
    category: "Geography",
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Nile", "Ganga", "Mississippi"],
    answer: "Nile"
  },
  {
    id: 32,
    category: "Geography",
    question: "Which country is also known as the 'Land of the Rising Sun'?",
    options: ["China", "Japan", "Thailand", "Korea"],
    answer: "Japan"
  },
  {
    id: 33,
    category: "Geography",
    question: "Mount Everest is located in which mountain range?",
    options: ["Andes", "Rockies", "Himalayas", "Alps"],
    answer: "Himalayas"
  },
  {
    id: 34,
    category: "Geography",
    question: "Which is the smallest continent by land area?",
    options: ["Europe", "Antarctica", "Australia", "South America"],
    answer: "Australia"
  },
  {
    id: 35,
    category: "Geography",
    question: "Which imaginary line divides the Earth into Northern and Southern hemispheres?",
    options: ["Prime Meridian", "Equator", "Tropic of Cancer", "Tropic of Capricorn"],
    answer: "Equator"
  }
];
