const QUESTIONS = {
  science: {
    easy: [
      {
        question: "What is the closest planet to the Sun?",
        options: ["Venus", "Mercury", "Earth", "Mars"],
        answer: 1
      },
      {
        question: "How many legs does a spider have?",
        options: ["6", "8", "10", "12"],
        answer: 1
      },
      {
        question: "What gas do plants absorb from the atmosphere during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: 2
      },
      {
        question: "What is the chemical symbol for water?",
        options: ["WA", "H2O2", "H2O", "HO"],
        answer: 2
      },
      {
        question: "What is the boiling point of water at sea level in Celsius?",
        options: ["90°C", "110°C", "80°C", "100°C"],
        answer: 3
      }
    ],
    medium: [
      {
        question: "What organelle is known as the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
        answer: 2
      },
      {
        question: "What element has the atomic number 79?",
        options: ["Silver", "Platinum", "Gold", "Copper"],
        answer: 2
      },
      {
        question: "What is the most abundant element in the universe?",
        options: ["Helium", "Oxygen", "Carbon", "Hydrogen"],
        answer: 3
      },
      {
        question: "What type of chemical bond involves the sharing of electron pairs?",
        options: ["Ionic bond", "Metallic bond", "Hydrogen bond", "Covalent bond"],
        answer: 3
      },
      {
        question: "What is the approximate speed of light in a vacuum?",
        options: ["150,000 km/s", "299,792 km/s", "500,000 km/s", "199,792 km/s"],
        answer: 1
      }
    ],
    hard: [
      {
        question: "What does DNA stand for?",
        options: ["Dioxynucleic Acid", "Deoxyribonucleic Acid", "Diribonucleic Acid", "Deoxyribonicotinic Acid"],
        answer: 1
      },
      {
        question: "What is the approximate half-life of Carbon-14?",
        options: ["1,000 years", "57,300 years", "5,730 years", "573,000 years"],
        answer: 2
      },
      {
        question: "What is the Chandrasekhar limit?",
        options: ["Max speed of a black hole", "Max mass of a stable white dwarf", "Min mass for a neutron star", "Max temperature of a star"],
        answer: 1
      },
      {
        question: "What force holds protons and neutrons together inside the atomic nucleus?",
        options: ["Gravitational force", "Electromagnetic force", "Weak nuclear force", "Strong nuclear force"],
        answer: 3
      },
      {
        question: "Which scientist formulated the Uncertainty Principle in quantum mechanics?",
        options: ["Niels Bohr", "Werner Heisenberg", "Erwin Schrödinger", "Max Planck"],
        answer: 1
      }
    ]
  },

  history: {
    easy: [
      {
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
        answer: 2
      },
      {
        question: "In what year did World War II end?",
        options: ["1943", "1944", "1946", "1945"],
        answer: 3
      },
      {
        question: "Which ancient wonder was located in Alexandria, Egypt?",
        options: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Hanging Gardens", "Temple of Artemis"],
        answer: 1
      },
      {
        question: "Which civilization built the Great Pyramids of Giza?",
        options: ["Romans", "Greeks", "Ancient Egyptians", "Mesopotamians"],
        answer: 2
      },
      {
        question: "In what year did the Berlin Wall fall?",
        options: ["1987", "1991", "1985", "1989"],
        answer: 3
      }
    ],
    medium: [
      {
        question: "Who was the last pharaoh of ancient Egypt?",
        options: ["Nefertiti", "Cleopatra VII", "Hatshepsut", "Nefertari"],
        answer: 1
      },
      {
        question: "Which empire was founded and ruled by Genghis Khan?",
        options: ["Ottoman Empire", "Mongol Empire", "Persian Empire", "Mughal Empire"],
        answer: 1
      },
      {
        question: "In what year did the French Revolution begin?",
        options: ["1776", "1799", "1789", "1804"],
        answer: 2
      },
      {
        question: "Who co-authored 'The Communist Manifesto' with Friedrich Engels?",
        options: ["Vladimir Lenin", "Leon Trotsky", "Joseph Stalin", "Karl Marx"],
        answer: 3
      },
      {
        question: "Which ancient Roman city was buried by the eruption of Mount Vesuvius in 79 AD?",
        options: ["Herculaneum", "Ostia Antica", "Pompeii", "Capua"],
        answer: 2
      }
    ],
    hard: [
      {
        question: "Who was the Byzantine Emperor during the fall of Constantinople in 1453?",
        options: ["Basil II", "John VIII Palaiologos", "Constantine XI", "Alexios I Komnenos"],
        answer: 2
      },
      {
        question: "What was the name of the first artificial satellite launched into space?",
        options: ["Explorer 1", "Vostok 1", "Sputnik 1", "Luna 1"],
        answer: 2
      },
      {
        question: "In what year was the Magna Carta signed?",
        options: ["1066", "1215", "1307", "1189"],
        answer: 1
      },
      {
        question: "Who was the first woman to win a Nobel Prize?",
        options: ["Rosalind Franklin", "Marie Curie", "Dorothy Hodgkin", "Lise Meitner"],
        answer: 1
      },
      {
        question: "Which treaty officially ended World War I?",
        options: ["Treaty of Paris", "Treaty of Vienna", "Treaty of Versailles", "Treaty of Brest-Litovsk"],
        answer: 2
      }
    ]
  },

  sports: {
    easy: [
      {
        question: "How many players from each team are on a basketball court at one time?",
        options: ["4", "6", "5", "7"],
        answer: 2
      },
      {
        question: "In which sport do players use a puck?",
        options: ["Field Hockey", "Polo", "Lacrosse", "Ice Hockey"],
        answer: 3
      },
      {
        question: "How many holes are played in a standard round of golf?",
        options: ["9", "18", "12", "21"],
        answer: 1
      },
      {
        question: "How long is a marathon race in kilometers?",
        options: ["40 km", "45 km", "42.195 km", "38.5 km"],
        answer: 2
      },
      {
        question: "Which country is credited with inventing the sport of basketball?",
        options: ["Canada", "United States", "United Kingdom", "France"],
        answer: 1
      }
    ],
    medium: [
      {
        question: "Who holds the record for the most Olympic gold medals of all time?",
        options: ["Usain Bolt", "Carl Lewis", "Michael Phelps", "Mark Spitz"],
        answer: 2
      },
      {
        question: "In what year were the first modern Olympic Games held?",
        options: ["1900", "1886", "1904", "1896"],
        answer: 3
      },
      {
        question: "Which sport uses a shuttlecock?",
        options: ["Squash", "Badminton", "Pickleball", "Table Tennis"],
        answer: 1
      },
      {
        question: "How many players are on a cricket team?",
        options: ["9", "12", "10", "11"],
        answer: 3
      },
      {
        question: "In Formula 1, how many points does the race winner receive?",
        options: ["20", "15", "25", "30"],
        answer: 2
      }
    ],
    hard: [
      {
        question: "Which country won the first FIFA World Cup held in 1930?",
        options: ["Brazil", "Argentina", "Uruguay", "Italy"],
        answer: 2
      },
      {
        question: "What is the maximum score possible in a single bowling frame?",
        options: ["20", "10", "30", "15"],
        answer: 2
      },
      {
        question: "In tennis, what term describes a score of zero?",
        options: ["Nil", "Void", "Love", "Zero"],
        answer: 2
      },
      {
        question: "How many points is a try worth in rugby union?",
        options: ["3", "4", "6", "5"],
        answer: 3
      },
      {
        question: "Who was the first gymnast to score a perfect 10 at the Olympic Games?",
        options: ["Mary Lou Retton", "Larisa Latynina", "Nadia Comaneci", "Olga Korbut"],
        answer: 2
      }
    ]
  },

  movies: {
    easy: [
      {
        question: "Who provided the voice for Woody in the 'Toy Story' franchise?",
        options: ["Bill Murray", "Tom Hanks", "Robin Williams", "Steve Martin"],
        answer: 1
      },
      {
        question: "Which film features the famous line 'I'll be back'?",
        options: ["RoboCop", "Predator", "The Terminator", "Total Recall"],
        answer: 2
      },
      {
        question: "Who played Tony Stark / Iron Man in the Marvel Cinematic Universe?",
        options: ["Chris Evans", "Mark Ruffalo", "Chris Hemsworth", "Robert Downey Jr."],
        answer: 3
      },
      {
        question: "What Disney animated film features a lion cub named Simba?",
        options: ["Bambi", "The Jungle Book", "The Lion King", "Tarzan"],
        answer: 2
      },
      {
        question: "In what year was the original Star Wars (A New Hope) released?",
        options: ["1975", "1980", "1977", "1979"],
        answer: 2
      }
    ],
    medium: [
      {
        question: "Who directed the blockbuster film 'Jurassic Park' (1993)?",
        options: ["James Cameron", "George Lucas", "Steven Spielberg", "Ron Howard"],
        answer: 2
      },
      {
        question: "In 'The Matrix', what color pill does Neo choose to take?",
        options: ["Blue", "Red", "Green", "White"],
        answer: 1
      },
      {
        question: "Who played the Joker in 'The Dark Knight' (2008)?",
        options: ["Jared Leto", "Jack Nicholson", "Crispin Glover", "Heath Ledger"],
        answer: 3
      },
      {
        question: "Which film won the very first Academy Award for Best Picture?",
        options: ["Sunrise", "Wings", "All Quiet on the Western Front", "The Broadway Melody"],
        answer: 1
      },
      {
        question: "What is the highest-grossing film of all time (not adjusted for inflation)?",
        options: ["Titanic", "Avengers: Endgame", "Avatar", "Star Wars: The Force Awakens"],
        answer: 2
      }
    ],
    hard: [
      {
        question: "Who composed the iconic musical score for the original Star Wars trilogy?",
        options: ["Hans Zimmer", "Ennio Morricone", "John Williams", "Bernard Herrmann"],
        answer: 2
      },
      {
        question: "What 1927 film is widely considered the first feature-length sound film ('talkie')?",
        options: ["The General", "Metropolis", "Sunrise", "The Jazz Singer"],
        answer: 3
      },
      {
        question: "In 'Inception', how many dream levels deep do the characters ultimately go?",
        options: ["2", "4", "5", "3"],
        answer: 3
      },
      {
        question: "Which actress holds the record for the most Academy Award acting wins?",
        options: ["Meryl Streep", "Katharine Hepburn", "Bette Davis", "Ingrid Bergman"],
        answer: 1
      },
      {
        question: "The improvised line 'We're gonna need a bigger boat' comes from which film?",
        options: ["The Abyss", "Jaws", "Das Boot", "Titanic"],
        answer: 1
      }
    ]
  }
};
