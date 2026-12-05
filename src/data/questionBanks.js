// AUTO-GENERATED QUESTION BANK DATA MODULE
// Source instruments:
// 1. Interest Record (Raghuraj Pal Singh) - 168 pairs
// 2. Edwards Personal Preference Schedule (EPPS) - 225 pairs
// 3. Work Values Inventory - 40 values across 4 categories
// 4. Differential Aptitude Tests (DAT) - Verbal, Numerical, Abstract, Spatial, Mechanical

export const interestFactors = [
  {
    name: 'Mechanical',
    symbol: 'A',
    title: 'Mechanical & Practical Engineering',
    description: 'Strong interest in operating, assembling, maintaining, and repairing machinery, tools, electrical devices, and technical hardware.',
    attributes: 'Hands-on dexterity, mechanical troubleshooting, practical spatial aptitude, system diagnostics.',
    careers: 'Mechanical Engineer · Robotics Engineer · Automobile Designer · Aerospace Specialist · Mechatronics Lead',
    courses: 'B.Tech Mechanical / Mechatronics · Automobile Engineering · Industrial Robotics · Applied Physics',
    color: '#0e7490'
  },
  {
    name: 'Business',
    symbol: 'B',
    title: 'Commerce, Management & Entrepreneurship',
    description: 'Interest in commercial transactions, financial trends, market operations, selling, negotiation, enterprise management, and resource allocation.',
    attributes: 'Persuasion, financial literacy, commercial strategy, risk management, executive decision-making.',
    careers: 'Entrepreneur · Investment Analyst · Business Development Director · Financial Strategist · Product Manager',
    courses: 'BBA / MBA · Commerce & Accounting (CA/CFA) · Economics (Hons) · International Trade',
    color: '#059669'
  },
  {
    name: 'Scientific',
    symbol: 'C',
    title: 'Scientific Research & Empirical Inquiry',
    description: 'Interest in physical laws, biological phenomena, laboratory experimentation, data investigation, medical science, and research hypotheses.',
    attributes: 'Analytical reasoning, hypothesis testing, empirical rigor, research methodology, scientific curiosity.',
    careers: 'Research Scientist · Bio-Medical Specialist · Data Scientist · Physician · Laboratory Director',
    courses: 'B.Sc / M.Sc Pure Sciences · MBBS / Medicine · Biotechnology · Applied Data Science · Bioinformatics',
    color: '#2563eb'
  },
  {
    name: 'Aesthetic',
    symbol: 'D',
    title: 'Creative Arts, Design & Expression',
    description: 'Interest in visual aesthetics, fine arts, creative writing, architectural composition, music, and decorative or multimedia crafts.',
    attributes: 'Visual sensibility, storytelling, divergent creative thinking, aesthetic nuance, conceptual design.',
    careers: 'Architect · UX/UI Designer · Fine Artist · Creative Director · Author / Screenwriter · Interior Architect',
    courses: 'B.Arch · Fine Arts (BFA) · Visual Communication · Fashion & Industrial Design · Creative Writing',
    color: '#7c3aed'
  },
  {
    name: 'Social',
    symbol: 'E',
    title: 'Human Services, Education & Guidance',
    description: 'Interest in helping people grow, teaching, mentoring, community leadership, psychological counseling, and public welfare initiatives.',
    attributes: 'Active listening, empathy, interpersonal communication, civic leadership, collaborative facilitation.',
    careers: 'School / Career Counselor · Educator / Professor · Clinical Psychologist · HR Specialist · NGO Director',
    courses: 'B.A / M.A Psychology · Education (B.Ed/M.Ed) · Social Work (MSW) · Public Policy · Human Resource Dev',
    color: '#ea580c'
  },
  {
    name: 'Clerical',
    symbol: 'F',
    title: 'Administrative Systems & Organization',
    description: 'Interest in meticulous documentation, accounting sheets, official correspondence, database records, and procedural accuracy.',
    attributes: 'Attention to detail, organizational discipline, systematic data entry, precision, audit readiness.',
    careers: 'Operations Director · Chartered Accountant · Records Manager · Compliance Officer · Information Registrar',
    courses: 'B.Com Accounting & Finance · Corporate Governance · Information Systems Management · Public Administration',
    color: '#475569'
  },
  {
    name: 'Outdoor',
    symbol: 'G',
    title: 'Field Operations & Natural Environment',
    description: 'Interest in physical outdoor work, agriculture, wildlife conservation, forestry, athletics, geology, and fieldwork logistics.',
    attributes: 'Physical resilience, environmental awareness, fieldwork adaptability, observational stamina.',
    careers: 'Agricultural Officer · Environmental Consultant · Wildlife Biologist · Sports Coach · Geologist / Surveyor',
    courses: 'B.Sc Agriculture · Environmental Science · Forestry & Ecology · Geology · Sports Science',
    color: '#65a30d'
  }
];

export const personalityNeeds = [
  { symbol: 'ACH', name: 'Achievement', description: 'Drive to accomplish challenging tasks, solve difficult problems, and reach mastery.' },
  { symbol: 'DEF', name: 'Deference', description: 'Respect for established procedures, willingness to follow guidance from respected mentors.' },
  { symbol: 'ORD', name: 'Order', description: 'Preference for structured routines, tidy arrangements, and systematic planning.' },
  { symbol: 'EXH', name: 'Exhibition', description: 'Desire to be heard, share experiences, present ideas to groups, and stand out.' },
  { symbol: 'AUT', name: 'Autonomy', description: 'Need for independence, freedom of decision, and self-directed work arrangements.' },
  { symbol: 'AFF', name: 'Affiliation', description: 'Value placed on forming loyal friendships, teamwork, and strong social bonds.' },
  { symbol: 'INT', name: 'Intraception', description: 'Desire to analyze psychological motivations, understand why people behave as they do.' },
  { symbol: 'SUC', name: 'Succorance', description: 'Appreciation for supportive environments, encouragement, and empathetic peer feedback.' },
  { symbol: 'DOM', name: 'Dominance', description: 'Readiness to step into leadership, supervise workflows, and influence decisions.' },
  { symbol: 'ABA', name: 'Abasement', description: 'Self-reflective humility, willingness to acknowledge errors and accept responsibility.' },
  { symbol: 'NUR', name: 'Nurturance', description: 'Compassion for peers, eagerness to provide assistance and care to those in need.' },
  { symbol: 'CHG', name: 'Change', description: 'Enthusiasm for novelty, variety, travel, and exploring fresh methodologies.' },
  { symbol: 'END', name: 'Endurance', description: 'Grit, persistence, and staying focused on long-term goals despite obstacles.' },
  { symbol: 'HET', name: 'Sociability', description: 'Comfort and enjoyment in active co-ed social environments and community events.' },
  { symbol: 'AGG', name: 'Assertiveness', description: 'Directness in expressing viewpoints, challenging assumptions, and speaking out.' }
];

export const interestQuestions = [
  {
    "id": 1,
    "options": [
      {
        "letter": "A",
        "text": "Write good poems",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Find the cause for thunder in the sky",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 2,
    "options": [
      {
        "letter": "A",
        "text": "Experiment on magnet",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Construct irrigation channels in fields",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 3,
    "options": [
      {
        "letter": "A",
        "text": "Organise an exhibition of paintings in school",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Do physical exercise in a gymnasium",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 4,
    "options": [
      {
        "letter": "A",
        "text": "Collect taxes on an octroi post",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Write essays on composition of colours",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 5,
    "options": [
      {
        "letter": "A",
        "text": "Learn the use of a microscope",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Recite poems, in a melodious voice",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 6,
    "options": [
      {
        "letter": "A",
        "text": "Repair a water tap",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Work as a village 'lekhpal' (record keeper)",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 7,
    "options": [
      {
        "letter": "A",
        "text": "Canvass in an election campaign",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Prepare cycle licenses in a municipal office",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 8,
    "options": [
      {
        "letter": "A",
        "text": "Collect beautiful pictures for one's album",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Solve arithmetic problems",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 9,
    "options": [
      {
        "letter": "A",
        "text": "Collect data about price fluctuation",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Experiment on need of light for plants",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 10,
    "options": [
      {
        "letter": "A",
        "text": "Work as an office clerk",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Work in a rice field",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 11,
    "options": [
      {
        "letter": "A",
        "text": "Understand the parts of a steam locomotive",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Read biographies of renowned politicians",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 12,
    "options": [
      {
        "letter": "A",
        "text": "Collect information about social organizations of other countries",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Find cause for malarial fever",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 13,
    "options": [
      {
        "letter": "A",
        "text": "Have correct knowledge of money conversion tables",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Buy decoratives for one's drawing room",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 14,
    "options": [
      {
        "letter": "A",
        "text": "Hunt birds",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Learn shop accounting",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 15,
    "options": [
      {
        "letter": "A",
        "text": "Fix loud-speakers in public meetings",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Pilot the bombers",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 16,
    "options": [
      {
        "letter": "A",
        "text": "Work as a village milkman",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Work as a hotel manager",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 17,
    "options": [
      {
        "letter": "A",
        "text": "Study the educational system of other countries",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Work as a forest ranger",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 18,
    "options": [
      {
        "letter": "A",
        "text": "Work for the improvement of agriculture",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Be the leader of a political party",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 19,
    "options": [
      {
        "letter": "A",
        "text": "Write essays on scientific aspects of food",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Repair tractors",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 20,
    "options": [
      {
        "letter": "A",
        "text": "Grow beautiful flowers in the garden",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Work as a machine man",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 21,
    "options": [
      {
        "letter": "A",
        "text": "Perform experiments in a science laboratory",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Buy the best possible articles for the same price in the market",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 22,
    "options": [
      {
        "letter": "A",
        "text": "Be a petition writer in a court",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Write essays on utility of plants",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 23,
    "options": [
      {
        "letter": "A",
        "text": "Work as a cinema machine operator",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Study politics",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 24,
    "options": [
      {
        "letter": "A",
        "text": "Work as a postal peon",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Keep a shop of newspapers and magazines",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 25,
    "options": [
      {
        "letter": "A",
        "text": "Study the effect of edibles like oil on human body",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Arrange files in an office",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 26,
    "options": [
      {
        "letter": "A",
        "text": "Plant trees in an orchard",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Learn new ways of social service",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 27,
    "options": [
      {
        "letter": "A",
        "text": "Examine a patient",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Work as a whole-sale cloth dealer",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 28,
    "options": [
      {
        "letter": "A",
        "text": "Carry merchandise through river routes",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Do embroidery on cloth",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 29,
    "options": [
      {
        "letter": "A",
        "text": "Arrange for the education of blind children",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Tour other countries for sale of goods",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 30,
    "options": [
      {
        "letter": "A",
        "text": "Study details about electricity",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Be a military officer",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 31,
    "options": [
      {
        "letter": "A",
        "text": "Be a musical instrument teacher",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Work as a clerk to a lawyer",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 32,
    "options": [
      {
        "letter": "A",
        "text": "Sketch models of a steam engine",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Work on a river dam",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 33,
    "options": [
      {
        "letter": "A",
        "text": "Harvest the crop with a machine",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Be a reader in a court",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 34,
    "options": [
      {
        "letter": "A",
        "text": "Study the cause of variation in the length of day",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Go for sight seeing in the forest",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 35,
    "options": [
      {
        "letter": "A",
        "text": "Study banking",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Be a soldier in the army",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 36,
    "options": [
      {
        "letter": "A",
        "text": "Tour distant places on a bicycle",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Store grains when market rates are low",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 37,
    "options": [
      {
        "letter": "A",
        "text": "Learn the principle of generation of hydroelectricity",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Work as a telegraph operator",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 38,
    "options": [
      {
        "letter": "A",
        "text": "Draw paintings on rural life",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Be a retail cloth dealer",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 39,
    "options": [
      {
        "letter": "A",
        "text": "Be a postmaster",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Learn barometer reading",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 40,
    "options": [
      {
        "letter": "A",
        "text": "Teach science in the classroom",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Learn the new methods of physical exercise",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 41,
    "options": [
      {
        "letter": "A",
        "text": "Write short plays for radio broadcast",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Operate and fix electrically run machines",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 42,
    "options": [
      {
        "letter": "A",
        "text": "Go for a walk in a garden",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Prepare tin models of an aeroplane",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 43,
    "options": [
      {
        "letter": "A",
        "text": "Study the causes of lightning",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Solve labour problems",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 44,
    "options": [
      {
        "letter": "A",
        "text": "Learn the rules of office inspection",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Open schools for education of children",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 45,
    "options": [
      {
        "letter": "A",
        "text": "Play musical instruments",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Learn fishing",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 46,
    "options": [
      {
        "letter": "A",
        "text": "Work as a typist",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Keep information about exports and imports of the country",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 47,
    "options": [
      {
        "letter": "A",
        "text": "Work as an office accountant",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Draw beautiful designs on sarees",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 48,
    "options": [
      {
        "letter": "A",
        "text": "Go for outing to beautiful places",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Prepare beautiful water colour paintings",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 49,
    "options": [
      {
        "letter": "A",
        "text": "Prepare small wooden toys",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Carve good designs on wood",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 50,
    "options": [
      {
        "letter": "A",
        "text": "Repair science instruments",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Learn the construction of a telescope",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 51,
    "options": [
      {
        "letter": "A",
        "text": "Learn the construction of a camera",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Teach accountancy to clerk",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 52,
    "options": [
      {
        "letter": "A",
        "text": "Repair old locks",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Work in red cross or in Sarvodaya Samaj",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 53,
    "options": [
      {
        "letter": "A",
        "text": "Save money by curtailing daily expenses",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Learn the principle of flying an aeroplane",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 54,
    "options": [
      {
        "letter": "A",
        "text": "Carry on rice cultivation according to Japanese method",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Do electric wiring in buildings",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 55,
    "options": [
      {
        "letter": "A",
        "text": "Purchase beautiful pictures for homes from the market",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Be a manager of an insurance company",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 56,
    "options": [
      {
        "letter": "A",
        "text": "Repair and overhaul the machine of a motor car",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Learn about different types of agricultural implements",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 57,
    "options": [
      {
        "letter": "A",
        "text": "Be a famous social worker",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Prepare different types of dishes",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 58,
    "options": [
      {
        "letter": "A",
        "text": "Be a pilot",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Receive people, go to office and reply letters at the right time",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 59,
    "options": [
      {
        "letter": "A",
        "text": "Learn about different types of cheques",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Be a captain of a volleyball team",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 60,
    "options": [
      {
        "letter": "A",
        "text": "Prepare a list of people in different occupations",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Reform the marriage customs in India",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 61,
    "options": [
      {
        "letter": "A",
        "text": "Draw maps of fields",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Work in the flood control team",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 62,
    "options": [
      {
        "letter": "A",
        "text": "Acquire efficiency in office work",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Catalogue books in a library",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 63,
    "options": [
      {
        "letter": "A",
        "text": "Learn shop accountancy",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Work as a cleaner of a railway engine",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 64,
    "options": [
      {
        "letter": "A",
        "text": "Repair guns and other fire weapons",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Draw beautiful pictures for children",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 65,
    "options": [
      {
        "letter": "A",
        "text": "Learn different methods of sculpture",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Advertise Brooke Bond Tea in newspapers",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 66,
    "options": [
      {
        "letter": "A",
        "text": "Work as an electrician in a power house",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Write books on office work",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 67,
    "options": [
      {
        "letter": "A",
        "text": "Work as a mechanic in a railway workshop",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Make drawings of beautiful buildings",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 68,
    "options": [
      {
        "letter": "A",
        "text": "Hunt in a forest",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Prepare beautiful paper flowers",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 69,
    "options": [
      {
        "letter": "A",
        "text": "Work as a life insurance agent",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Be a clerk in the secretariat",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 70,
    "options": [
      {
        "letter": "A",
        "text": "Correspond with good artists",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Repair and clean a stove",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 71,
    "options": [
      {
        "letter": "A",
        "text": "Be a goods clerk in a railway office",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Write articles for newspapers on such social problems as 'entry of Harijans in temples'",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 72,
    "options": [
      {
        "letter": "A",
        "text": "Collect population statistics and prepare charts",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Draw beautiful sketches for magazines",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 73,
    "options": [
      {
        "letter": "A",
        "text": "Work as a weed cutter in forests",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Polish brass utensils",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 74,
    "options": [
      {
        "letter": "A",
        "text": "Study the way of living of Tibetans",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Study the chemical composition of glass",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 75,
    "options": [
      {
        "letter": "A",
        "text": "Study the biographies of famous saints",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Work as a fountain pen repairer",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 76,
    "options": [
      {
        "letter": "A",
        "text": "Study the cause of rise and fall in prices",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Contribute towards the Harijans welfare fund",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 77,
    "options": [
      {
        "letter": "A",
        "text": "Participate in music competitions",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Study the colour composition of rays",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 78,
    "options": [
      {
        "letter": "A",
        "text": "Study the methods of office work of other countries",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Be a telephone operator",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 79,
    "options": [
      {
        "letter": "A",
        "text": "Be a manager of an educational institution",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Translate books in different languages",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 80,
    "options": [
      {
        "letter": "A",
        "text": "Run a shop to repair electric fans",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Have information of leading cloth merchants of the town",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 81,
    "options": [
      {
        "letter": "A",
        "text": "Be the principal of a college",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Use machines to cut fodder for animals",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 82,
    "options": [
      {
        "letter": "A",
        "text": "Tour other countries for trade and commerce",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Listen to programmes of instrumental music on radio",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 83,
    "options": [
      {
        "letter": "A",
        "text": "Collect honey in the forests",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Be a Booking clerk in a railway office",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 84,
    "options": [
      {
        "letter": "A",
        "text": "Collect flood relief funds",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Repair a gramophone",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 85,
    "options": [
      {
        "letter": "A",
        "text": "Teach mathematics to higher classes",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Learn new methods of trade",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 86,
    "options": [
      {
        "letter": "A",
        "text": "Prepare a new fountain pen ink",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Study the foreign policy of the country",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 87,
    "options": [
      {
        "letter": "A",
        "text": "Keep accounts of the hostel",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Tour different places of the country",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 88,
    "options": [
      {
        "letter": "A",
        "text": "Study the stars by a telescope",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Draw beautiful drawings on the walls of the room",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 89,
    "options": [
      {
        "letter": "A",
        "text": "Have a stationery shop in the school",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Work as a bank accountant",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 90,
    "options": [
      {
        "letter": "A",
        "text": "Listen to a talk on new methods in sculpture",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Arrange for the boarding and lodging of delegates to a conference",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 91,
    "options": [
      {
        "letter": "A",
        "text": "Work in an aeroplane work-shop",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Be a shorthand clerk in an office",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 92,
    "options": [
      {
        "letter": "A",
        "text": "Search for wild animals on the hills",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Experiment on the properties of water",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 93,
    "options": [
      {
        "letter": "A",
        "text": "Raise crops in the fields",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Make electric fittings in buildings",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 94,
    "options": [
      {
        "letter": "A",
        "text": "Be a captain in airforce",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Be a mathematics teacher in a college",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 95,
    "options": [
      {
        "letter": "A",
        "text": "Study the case of solar eclipse",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Be an inspector of schools",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 96,
    "options": [
      {
        "letter": "A",
        "text": "Remember telephone numbers to avoid the frequent use of directory",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Inform the local newspapers of the important happenings of the locality",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 97,
    "options": [
      {
        "letter": "A",
        "text": "Run a radio repair workshop",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Teach typewriting to students",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 98,
    "options": [
      {
        "letter": "A",
        "text": "Collect information about the rates of interest of different banks",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Take part in social gatherings",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 99,
    "options": [
      {
        "letter": "A",
        "text": "Prepare beautiful charts and pictures for school magazine",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Keep information of market rates",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 100,
    "options": [
      {
        "letter": "A",
        "text": "Repair motor cycles",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Study the postal parcel rates",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 101,
    "options": [
      {
        "letter": "A",
        "text": "Work with good artists",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Organise meetings against dowry system",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 102,
    "options": [
      {
        "letter": "A",
        "text": "Repair a camera",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Devise new trade techniques",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 103,
    "options": [
      {
        "letter": "A",
        "text": "Grow vegetables in the garden",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Be an interest teller in banks",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 104,
    "options": [
      {
        "letter": "A",
        "text": "Play instruments in clubs or social gatherings",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Contest for prizes in cricket matches",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 105,
    "options": [
      {
        "letter": "A",
        "text": "Study the method to measure rainfall",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Fix hand water pumps in building",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 106,
    "options": [
      {
        "letter": "A",
        "text": "Learn how to deliver a speech",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Solve riders in geometry",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 107,
    "options": [
      {
        "letter": "A",
        "text": "Be a librarian",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Study the causes of rainfall",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 108,
    "options": [
      {
        "letter": "A",
        "text": "Fix machines in tube-wells",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Buy new instruments for science laboratory",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 109,
    "options": [
      {
        "letter": "A",
        "text": "Be a music teacher",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Run a shop to frame pictures",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 110,
    "options": [
      {
        "letter": "A",
        "text": "Compare the ways of living of different countries",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Prepare small brass plates",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 111,
    "options": [
      {
        "letter": "A",
        "text": "Prepare beautiful clay toys",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Deliver a radio talk on the necessity of the girls' education",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 112,
    "options": [
      {
        "letter": "A",
        "text": "Collect statistics about exports and imports of the country",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Construct roads through 'shramdan'",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 113,
    "options": [
      {
        "letter": "A",
        "text": "Organise mohalla welfare committee",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Study the cause of fog",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 114,
    "options": [
      {
        "letter": "A",
        "text": "Prepare drawings of a machine",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Study how the plants grow",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 115,
    "options": [
      {
        "letter": "A",
        "text": "Be a shareholder in big firms",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Fix a machine with the help of its paper design",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 116,
    "options": [
      {
        "letter": "A",
        "text": "Plough the tractors in the field",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Investigate about the beginning of life on earth",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 117,
    "options": [
      {
        "letter": "A",
        "text": "Be a successful lawyer",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Be a well paid motor driver",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 118,
    "options": [
      {
        "letter": "A",
        "text": "Participate in long races",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Learn how to be a good salesman",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 119,
    "options": [
      {
        "letter": "A",
        "text": "Prepare profit and loss account of a firm",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Enlist new members for a political party",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 120,
    "options": [
      {
        "letter": "A",
        "text": "Repair a cinema machine",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Buy clothes of good design from the market",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 121,
    "options": [
      {
        "letter": "A",
        "text": "Educate farmers about the sowing of seeds",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Study the method of generation of electricity from atomic power",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 122,
    "options": [
      {
        "letter": "A",
        "text": "Keep an account of home expenditure",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Fix electric bell in one's own house",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 123,
    "options": [
      {
        "letter": "A",
        "text": "Be a judge",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Award prizes for good pictures",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 124,
    "options": [
      {
        "letter": "A",
        "text": "Study the functioning of a television set",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Know the mechanism of a telephone set",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 125,
    "options": [
      {
        "letter": "A",
        "text": "Sell second hand books",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Run a dairy",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 126,
    "options": [
      {
        "letter": "A",
        "text": "Keep cows and other domestic animals",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Study different methods of sculpture",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 127,
    "options": [
      {
        "letter": "A",
        "text": "Study about the growth and germination of a seed",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Work as a tea agent",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 128,
    "options": [
      {
        "letter": "A",
        "text": "Inform strangers about the town",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Be a player in the football team of the college",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 129,
    "options": [
      {
        "letter": "A",
        "text": "Place the problems of one's residential locality before authorities",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Run printing press machines",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 130,
    "options": [
      {
        "letter": "A",
        "text": "Study how to make a thermometer",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Be a head clerk in an office",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 131,
    "options": [
      {
        "letter": "A",
        "text": "Know how to prepare family budgets",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Record speeches delivered at public meetings",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 132,
    "options": [
      {
        "letter": "A",
        "text": "Study about the different forms of government",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Sing songs in public functions",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 133,
    "options": [
      {
        "letter": "A",
        "text": "Study lives of good musicians",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Be a treasurer in a bank",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 134,
    "options": [
      {
        "letter": "A",
        "text": "Be a contractor for building and road work",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Study about the sea animals",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 135,
    "options": [
      {
        "letter": "A",
        "text": "Prepare models of machine tools",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Be a captain of a steamship",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 136,
    "options": [
      {
        "letter": "A",
        "text": "Be a mechanical engineer",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Know the method of sending messages by wireless",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 137,
    "options": [
      {
        "letter": "A",
        "text": "Keep accounts of public functions",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Carry on agitation against social evils",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 138,
    "options": [
      {
        "letter": "A",
        "text": "Study the history of Congress",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Run a shop to sell milk, butter and other milk products",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 139,
    "options": [
      {
        "letter": "A",
        "text": "Study the working of a diesel engine",
        "factor": "Mechanical",
        "symbol": "A"
      },
      {
        "letter": "B",
        "text": "Whitewash one's own house",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 140,
    "options": [
      {
        "letter": "A",
        "text": "Be a personal assistant to a minister",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Repair old chairs and cots",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 141,
    "options": [
      {
        "letter": "A",
        "text": "Keep accounts of the sale of tickets at an exhibition",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Run a watch repair shop",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 142,
    "options": [
      {
        "letter": "A",
        "text": "Carve flowers or designs on leather goods",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Study the reasons for falling of stars",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 143,
    "options": [
      {
        "letter": "A",
        "text": "Study the digestive system of man",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Decorate room tastefully",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 144,
    "options": [
      {
        "letter": "A",
        "text": "Write propaganda literature",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Repair old torches and lamps",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 145,
    "options": [
      {
        "letter": "A",
        "text": "Keep a list of unlawful currency notes",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Work with hammer and chisel",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  },
  {
    "id": 146,
    "options": [
      {
        "letter": "A",
        "text": "Take part in radio programmes",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Help people during cholera epidemic",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 147,
    "options": [
      {
        "letter": "A",
        "text": "Participate in school dramatic activities",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Teach shorthand to students",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 148,
    "options": [
      {
        "letter": "A",
        "text": "Produce different crops in different seasons",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Contest election to legislative assembly",
        "factor": "Social",
        "symbol": "E"
      }
    ]
  },
  {
    "id": 149,
    "options": [
      {
        "letter": "A",
        "text": "Deliver radio talks about office work",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Make beautiful pencil drawings",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 150,
    "options": [
      {
        "letter": "A",
        "text": "Keep contacts with leading business men",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Learn how to trim and maintain plants",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 151,
    "options": [
      {
        "letter": "A",
        "text": "Learn business correspondence",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Solve mathematical riddles",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 152,
    "options": [
      {
        "letter": "A",
        "text": "Propagate about women's education",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Listen to the radio announcement about market rates",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 153,
    "options": [
      {
        "letter": "A",
        "text": "Know why ice floats on water",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Recognise voices of singers on the radio",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 154,
    "options": [
      {
        "letter": "A",
        "text": "Deliver radio talks on unemployment",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Find about the mineral deposits on the mountains",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 155,
    "options": [
      {
        "letter": "A",
        "text": "Study the properties of a lemon",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Arrange goods attractively in the shop for better sale",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 156,
    "options": [
      {
        "letter": "A",
        "text": "Sell goods at shop",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Examine the arithmetic answer books",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 157,
    "options": [
      {
        "letter": "A",
        "text": "Participate in picture drawing competitions",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Study the anatomy of a frog",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 158,
    "options": [
      {
        "letter": "A",
        "text": "Study the cause for the change of season",
        "factor": "Scientific",
        "symbol": "C"
      },
      {
        "letter": "B",
        "text": "Transplant the plants in a garden",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 159,
    "options": [
      {
        "letter": "A",
        "text": "Prepare manure from leaves",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Carry on the money lending business",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 160,
    "options": [
      {
        "letter": "A",
        "text": "Do horse riding",
        "factor": "Outdoor",
        "symbol": "G"
      },
      {
        "letter": "B",
        "text": "Find the speed of light",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 161,
    "options": [
      {
        "letter": "A",
        "text": "Write essays on basic education",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Work as a bill clerk at a leading shop",
        "factor": "Clerical",
        "symbol": "F"
      }
    ]
  },
  {
    "id": 162,
    "options": [
      {
        "letter": "A",
        "text": "Be an office superintendent",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Keep track of rise and fall of grain prices",
        "factor": "Business",
        "symbol": "B"
      }
    ]
  },
  {
    "id": 163,
    "options": [
      {
        "letter": "A",
        "text": "Listen to instrumental music on a radio",
        "factor": "Aesthetic",
        "symbol": "D"
      },
      {
        "letter": "B",
        "text": "Grow plants in one's garden",
        "factor": "Outdoor",
        "symbol": "G"
      }
    ]
  },
  {
    "id": 164,
    "options": [
      {
        "letter": "A",
        "text": "Learn about office correspondence",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Study the blood circulation activity",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 165,
    "options": [
      {
        "letter": "A",
        "text": "Arrange office files systematically",
        "factor": "Business",
        "symbol": "B"
      },
      {
        "letter": "B",
        "text": "Draw good cartoons",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 166,
    "options": [
      {
        "letter": "A",
        "text": "Write on the necessity to eradicate casteism",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Study the movement of stars",
        "factor": "Scientific",
        "symbol": "C"
      }
    ]
  },
  {
    "id": 167,
    "options": [
      {
        "letter": "A",
        "text": "Work in Bhoodan movement",
        "factor": "Social",
        "symbol": "E"
      },
      {
        "letter": "B",
        "text": "Make silken borders on sarees",
        "factor": "Aesthetic",
        "symbol": "D"
      }
    ]
  },
  {
    "id": 168,
    "options": [
      {
        "letter": "A",
        "text": "Work in population enumeration scheme",
        "factor": "Clerical",
        "symbol": "F"
      },
      {
        "letter": "B",
        "text": "Work in a machine tool factory",
        "factor": "Mechanical",
        "symbol": "A"
      }
    ]
  }
];
export const personalityQuestions = [
  {
    "id": 1,
    "options": [
      {
        "letter": "A",
        "text": "I like to help my friends when they are in trouble."
      },
      {
        "letter": "B",
        "text": "I like to do my very best in whatever I undertake."
      }
    ]
  },
  {
    "id": 2,
    "options": [
      {
        "letter": "A",
        "text": "I like to find out what great men and women have thought about various problems in which I am interested."
      },
      {
        "letter": "B",
        "text": "I would like to accomplish something of great significance."
      }
    ]
  },
  {
    "id": 3,
    "options": [
      {
        "letter": "A",
        "text": "Any written work that I do I like to have precise, neat and well organized."
      },
      {
        "letter": "B",
        "text": "I would like to be a recognized authority in some job, profession or field of specialization."
      }
    ]
  },
  {
    "id": 4,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell amusing stories and jokes at parties."
      },
      {
        "letter": "B",
        "text": "I would like to write a great novel or play."
      }
    ]
  },
  {
    "id": 5,
    "options": [
      {
        "letter": "A",
        "text": "I like to be able to come and go as I want to."
      },
      {
        "letter": "B",
        "text": "I like to be able to say that I have done a difficult job well."
      }
    ]
  },
  {
    "id": 6,
    "options": [
      {
        "letter": "A",
        "text": "I like to solve puzzles and problems that other people have difficulty with."
      },
      {
        "letter": "B",
        "text": "I like to follow instructions and to do what is expected of me."
      }
    ]
  },
  {
    "id": 7,
    "options": [
      {
        "letter": "A",
        "text": "I like to experience novelty and change in my daily routine."
      },
      {
        "letter": "B",
        "text": "I like to tell my superiors that they have done a good job on something, when I think they have."
      }
    ]
  },
  {
    "id": 8,
    "options": [
      {
        "letter": "A",
        "text": "I like to plan and organize the details of any work that I have to undertake."
      },
      {
        "letter": "B",
        "text": "I like to be independent of others in deciding what I want to do."
      }
    ]
  },
  {
    "id": 9,
    "options": [
      {
        "letter": "A",
        "text": "I like people to notice and to comment upon my appearance when I am out in public."
      },
      {
        "letter": "B",
        "text": "I like to read about the lives of great men and women."
      }
    ]
  },
  {
    "id": 10,
    "options": [
      {
        "letter": "A",
        "text": "I like to avoid situations where I am expected to do things in a conventional way."
      },
      {
        "letter": "B",
        "text": "I like to read about the lives of great men and women."
      }
    ]
  },
  {
    "id": 11,
    "options": [
      {
        "letter": "A",
        "text": "I would like to be a recognized authority in some job, profession, or field of specialization."
      },
      {
        "letter": "B",
        "text": "I like to have my work organized and planned before beginning it."
      }
    ]
  },
  {
    "id": 12,
    "options": [
      {
        "letter": "A",
        "text": "I like to find out what great men and women have thought about various problems in which I am interested."
      },
      {
        "letter": "B",
        "text": "If I have to take a trip, I like to have things planned in advance."
      }
    ]
  },
  {
    "id": 13,
    "options": [
      {
        "letter": "A",
        "text": "I like to finish any job or task that I begin."
      },
      {
        "letter": "B",
        "text": "I like to keep my things neat and orderly on my desk or workspace."
      }
    ]
  },
  {
    "id": 14,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell other people about adventures and strange things that have happened to me."
      },
      {
        "letter": "B",
        "text": "I like to have my meals organized and a definite time set aside for eating."
      }
    ]
  },
  {
    "id": 15,
    "options": [
      {
        "letter": "A",
        "text": "I like to be independent of others in deciding what I want to do."
      },
      {
        "letter": "B",
        "text": "I like to keep my things neat and orderly on my desk or workspace."
      }
    ]
  },
  {
    "id": 16,
    "options": [
      {
        "letter": "A",
        "text": "I like to be able to do things better than other people can."
      },
      {
        "letter": "B",
        "text": "I like to tell amusing stories and jokes at parties."
      }
    ]
  },
  {
    "id": 17,
    "options": [
      {
        "letter": "A",
        "text": "I like to conform to custom and to avoid doing things that people I respect might consider unconventional."
      },
      {
        "letter": "B",
        "text": "I like to talk about my achievements."
      }
    ]
  },
  {
    "id": 18,
    "options": [
      {
        "letter": "A",
        "text": "I like to have my life so arranged that it runs smoothly and without much change in my plans."
      },
      {
        "letter": "B",
        "text": "I like to tell other people about adventures and strange things that have happened to me."
      }
    ]
  },
  {
    "id": 19,
    "options": [
      {
        "letter": "A",
        "text": "I like to read books and plays in which sex plays a major part."
      },
      {
        "letter": "B",
        "text": "I like to be the center of attention in a group."
      }
    ]
  },
  {
    "id": 20,
    "options": [
      {
        "letter": "A",
        "text": "I like to criticize people who are in a position of authority."
      },
      {
        "letter": "B",
        "text": "I like to use words which other people often do not know the meaning of."
      }
    ]
  },
  {
    "id": 21,
    "options": [
      {
        "letter": "A",
        "text": "I like to accomplish tasks that others recognize as requiring skill and effort."
      },
      {
        "letter": "B",
        "text": "I like to be able to come and go as I want to."
      }
    ]
  },
  {
    "id": 22,
    "options": [
      {
        "letter": "A",
        "text": "I like to praise someone I admire."
      },
      {
        "letter": "B",
        "text": "I like to feel free to do what I want to do."
      }
    ]
  },
  {
    "id": 23,
    "options": [
      {
        "letter": "A",
        "text": "I like to keep my letters, bills and other papers neatly arranged and filed according to some system."
      },
      {
        "letter": "B",
        "text": "I like to follow instructions and to do what is expected of me."
      }
    ]
  },
  {
    "id": 24,
    "options": [
      {
        "letter": "A",
        "text": "I like to ask questions which I know no one will be able to answer."
      },
      {
        "letter": "B",
        "text": "I like to criticize people who are in a position of authority."
      }
    ]
  },
  {
    "id": 25,
    "options": [
      {
        "letter": "A",
        "text": "I get so angry that I feel like throwing and breaking things."
      },
      {
        "letter": "B",
        "text": "I like to avoid responsibilities and obligations."
      }
    ]
  },
  {
    "id": 26,
    "options": [
      {
        "letter": "A",
        "text": "I like to be successful in things undertaken."
      },
      {
        "letter": "B",
        "text": "I like to form new friendships."
      }
    ]
  },
  {
    "id": 27,
    "options": [
      {
        "letter": "A",
        "text": "I like to follow instructions and to do what is expected of me."
      },
      {
        "letter": "B",
        "text": "I like to have strong attachments with my friends."
      }
    ]
  },
  {
    "id": 28,
    "options": [
      {
        "letter": "A",
        "text": "Any written work that I do I like to have precise, neat and well organized."
      },
      {
        "letter": "B",
        "text": "I like to make as many friends as I can."
      }
    ]
  },
  {
    "id": 29,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell amusing stories and jokes at parties."
      },
      {
        "letter": "B",
        "text": "I like to write letters to my friends."
      }
    ]
  },
  {
    "id": 30,
    "options": [
      {
        "letter": "A",
        "text": "I like to be able to come and go as I want to."
      },
      {
        "letter": "B",
        "text": "I like to share things with my friends."
      }
    ]
  },
  {
    "id": 31,
    "options": [
      {
        "letter": "A",
        "text": "I like to solve puzzles and problems that other people have difficulty with."
      },
      {
        "letter": "B",
        "text": "I like to judge people by why they do something, not by what they actually do."
      }
    ]
  },
  {
    "id": 32,
    "options": [
      {
        "letter": "A",
        "text": "I like to accept the leadership of people I admire."
      },
      {
        "letter": "B",
        "text": "I like to understand how my friends feel about various problems they have to face."
      }
    ]
  },
  {
    "id": 33,
    "options": [
      {
        "letter": "A",
        "text": "I like to have my meals organized and a definite time set aside for eating."
      },
      {
        "letter": "B",
        "text": "I like to study and to analyze the behavior of others."
      }
    ]
  },
  {
    "id": 34,
    "options": [
      {
        "letter": "A",
        "text": "I like to say things that are regarded as witty and clever by other people."
      },
      {
        "letter": "B",
        "text": "I like to put myself in someone else's place and to imagine how I would feel in the same situation."
      }
    ]
  },
  {
    "id": 35,
    "options": [
      {
        "letter": "A",
        "text": "I like to feel free to do what I want to do."
      },
      {
        "letter": "B",
        "text": "I like to observe how another individual feels in a given situation."
      }
    ]
  },
  {
    "id": 36,
    "options": [
      {
        "letter": "A",
        "text": "I like to accomplish tasks that others recognize as requiring skill and effort."
      },
      {
        "letter": "B",
        "text": "I like my friends to encourage me when I meet with failure."
      }
    ]
  },
  {
    "id": 37,
    "options": [
      {
        "letter": "A",
        "text": "When planning something, I like to get suggestions from other people whose opinions I respect."
      },
      {
        "letter": "B",
        "text": "I like my friends to treat me kindly."
      }
    ]
  },
  {
    "id": 38,
    "options": [
      {
        "letter": "A",
        "text": "I like to have my life so arranged that it runs smoothly and without much change in my plans."
      },
      {
        "letter": "B",
        "text": "I like my friends to feel sorry for me when I am sick."
      }
    ]
  },
  {
    "id": 39,
    "options": [
      {
        "letter": "A",
        "text": "I like to be the center of attention in a group."
      },
      {
        "letter": "B",
        "text": "I like my friends to make a fuss over me when I am hurt or sick."
      }
    ]
  },
  {
    "id": 40,
    "options": [
      {
        "letter": "A",
        "text": "I like to avoid situations where I am expected to do things in a conventional way."
      },
      {
        "letter": "B",
        "text": "I like my friends to sympathize with me and to cheer me up when I am depressed."
      }
    ]
  },
  {
    "id": 41,
    "options": [
      {
        "letter": "A",
        "text": "I would like to write a great novel or play."
      },
      {
        "letter": "B",
        "text": "When serving on a committee, I like to be appointed or elected chairperson."
      }
    ]
  },
  {
    "id": 42,
    "options": [
      {
        "letter": "A",
        "text": "When I am in a group, I like to accept the leadership of someone else in deciding what the group is going to do."
      },
      {
        "letter": "B",
        "text": "I like to supervise and to direct the actions of other people whenever I can."
      }
    ]
  },
  {
    "id": 43,
    "options": [
      {
        "letter": "A",
        "text": "I like to keep my letters, bills, and other papers neatly arranged and filed according to some system."
      },
      {
        "letter": "B",
        "text": "I like to be one of the leaders in the organizations and groups to which I belong."
      }
    ]
  },
  {
    "id": 44,
    "options": [
      {
        "letter": "A",
        "text": "I like to ask questions which I know no one will be able to answer."
      },
      {
        "letter": "B",
        "text": "I like to tell other people how to do their jobs."
      }
    ]
  },
  {
    "id": 45,
    "options": [
      {
        "letter": "A",
        "text": "I like to avoid responsibilities and obligations."
      },
      {
        "letter": "B",
        "text": "I like to be called upon to settle arguments and disputes between others."
      }
    ]
  },
  {
    "id": 46,
    "options": [
      {
        "letter": "A",
        "text": "I would like to be a recognized authority in some job, profession, or field of specialization."
      },
      {
        "letter": "B",
        "text": "I feel guilty whenever I have done something I know is wrong."
      }
    ]
  },
  {
    "id": 47,
    "options": [
      {
        "letter": "A",
        "text": "I like to read about the lives of great men and women."
      },
      {
        "letter": "B",
        "text": "I feel that I should confess the things that I have done that I regard as wrong."
      }
    ]
  },
  {
    "id": 48,
    "options": [
      {
        "letter": "A",
        "text": "I like to plan and organize the details of any work that I have to undertake."
      },
      {
        "letter": "B",
        "text": "When things go wrong for me, I feel that I am more to blame than anyone else."
      }
    ]
  },
  {
    "id": 49,
    "options": [
      {
        "letter": "A",
        "text": "I like to use words which other people often do not know the meaning of."
      },
      {
        "letter": "B",
        "text": "I feel that I am inferior to others in most respects."
      }
    ]
  },
  {
    "id": 50,
    "options": [
      {
        "letter": "A",
        "text": "I like to criticize people who are in a position of authority."
      },
      {
        "letter": "B",
        "text": "I feel timid in the presence of other people I regard as my superiors."
      }
    ]
  },
  {
    "id": 51,
    "options": [
      {
        "letter": "A",
        "text": "I like to do my very best in whatever I undertake."
      },
      {
        "letter": "B",
        "text": "I like to help other people who are less fortunate than I am."
      }
    ]
  },
  {
    "id": 52,
    "options": [
      {
        "letter": "A",
        "text": "I like to find out what great men and women have thought about various problems in which I am interested."
      },
      {
        "letter": "B",
        "text": "I like to be generous with my friends."
      }
    ]
  },
  {
    "id": 53,
    "options": [
      {
        "letter": "A",
        "text": "I like to make a plan before starting in to do something difficult."
      },
      {
        "letter": "B",
        "text": "I like to do small favors for my friends."
      }
    ]
  },
  {
    "id": 54,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell other people about adventures and strange things that have happened to me."
      },
      {
        "letter": "B",
        "text": "I like my friends to confide in me and to tell me their troubles."
      }
    ]
  },
  {
    "id": 55,
    "options": [
      {
        "letter": "A",
        "text": "I like to say what I think about things."
      },
      {
        "letter": "B",
        "text": "I like to forgive my friends who may sometimes hurt me."
      }
    ]
  },
  {
    "id": 56,
    "options": [
      {
        "letter": "A",
        "text": "I like to be able to do things better than other people can."
      },
      {
        "letter": "B",
        "text": "I like to eat in new and strange restaurants."
      }
    ]
  },
  {
    "id": 57,
    "options": [
      {
        "letter": "A",
        "text": "I like to conform to custom and to avoid doing things that people I respect might consider unconventional."
      },
      {
        "letter": "B",
        "text": "I like to participate in new fads and fashions."
      }
    ]
  },
  {
    "id": 58,
    "options": [
      {
        "letter": "A",
        "text": "I like to have my work organized and planned before beginning it."
      },
      {
        "letter": "B",
        "text": "I like to travel and to see the country."
      }
    ]
  },
  {
    "id": 59,
    "options": [
      {
        "letter": "A",
        "text": "I like people to notice and to comment upon my appearance when I am out in public."
      },
      {
        "letter": "B",
        "text": "I like to move about the country and to live in different places."
      }
    ]
  },
  {
    "id": 60,
    "options": [
      {
        "letter": "A",
        "text": "I like to be independent of others in deciding what I want to do."
      },
      {
        "letter": "B",
        "text": "I like to do new and different things."
      }
    ]
  },
  {
    "id": 61,
    "options": [
      {
        "letter": "A",
        "text": "I like to be able to say that I have done a difficult job well."
      },
      {
        "letter": "B",
        "text": "I like to work hard at any job I undertake."
      }
    ]
  },
  {
    "id": 62,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell my superiors that they have done a good job on something, when I think they have."
      },
      {
        "letter": "B",
        "text": "I like to complete a single job or task at a time before taking on others."
      }
    ]
  },
  {
    "id": 63,
    "options": [
      {
        "letter": "A",
        "text": "If I have to take a trip, I like to have things planned in advance."
      },
      {
        "letter": "B",
        "text": "I like to keep working at a puzzle or problem until it is solved."
      }
    ]
  },
  {
    "id": 64,
    "options": [
      {
        "letter": "A",
        "text": "I sometimes like to do things just to see what effect it will have on others."
      },
      {
        "letter": "B",
        "text": "I like to stick at a job or problem even when it may seem as if I am not getting anywhere with it."
      }
    ]
  },
  {
    "id": 65,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things that other people regard as unconventional."
      },
      {
        "letter": "B",
        "text": "I like to put in long hours of work without being distracted."
      }
    ]
  },
  {
    "id": 66,
    "options": [
      {
        "letter": "A",
        "text": "I would like to accomplish something of great significance."
      },
      {
        "letter": "B",
        "text": "I like to kiss attractive persons of the opposite sex."
      }
    ]
  },
  {
    "id": 67,
    "options": [
      {
        "letter": "A",
        "text": "I like to praise someone I admire."
      },
      {
        "letter": "B",
        "text": "I like to be regarded as physically attractive by those of the opposite sex."
      }
    ]
  },
  {
    "id": 68,
    "options": [
      {
        "letter": "A",
        "text": "I like to keep my things neat and orderly on my desk or workspace."
      },
      {
        "letter": "B",
        "text": "I like to be in love with someone of the opposite sex."
      }
    ]
  },
  {
    "id": 69,
    "options": [
      {
        "letter": "A",
        "text": "I like to talk about my achievements."
      },
      {
        "letter": "B",
        "text": "I like to listen to or to tell jokes in which sex plays a major part."
      }
    ]
  },
  {
    "id": 70,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things in my own way and without regard to what others may think."
      },
      {
        "letter": "B",
        "text": "I like to read books and plays in which sex plays a major part."
      }
    ]
  },
  {
    "id": 71,
    "options": [
      {
        "letter": "A",
        "text": "I would like to write a great novel or play."
      },
      {
        "letter": "B",
        "text": "I like to attack points of view that are contrary to mine."
      }
    ]
  },
  {
    "id": 72,
    "options": [
      {
        "letter": "A",
        "text": "When I am in a group, I like to accept the leadership of someone else in deciding what the group is going to do."
      },
      {
        "letter": "B",
        "text": "I feel like criticizing someone publicly if he or she deserves it."
      }
    ]
  },
  {
    "id": 73,
    "options": [
      {
        "letter": "A",
        "text": "I like to have my life so arranged that it runs smoothly and without much change in my plans."
      },
      {
        "letter": "B",
        "text": "I get so angry that I feel like throwing and breaking things."
      }
    ]
  },
  {
    "id": 74,
    "options": [
      {
        "letter": "A",
        "text": "I like to ask questions which I know no one will be able to answer."
      },
      {
        "letter": "B",
        "text": "I like to tell other people what I think of them."
      }
    ]
  },
  {
    "id": 75,
    "options": [
      {
        "letter": "A",
        "text": "I like to avoid responsibilities and obligations."
      },
      {
        "letter": "B",
        "text": "I feel like making fun of people who do things that I regard as stupid."
      }
    ]
  },
  {
    "id": 76,
    "options": [
      {
        "letter": "A",
        "text": "I like to be loyal to my friends."
      },
      {
        "letter": "B",
        "text": "I like to do my very best in whatever I undertake."
      }
    ]
  },
  {
    "id": 77,
    "options": [
      {
        "letter": "A",
        "text": "I like to observe how another individual feels in a given situation."
      },
      {
        "letter": "B",
        "text": "I like to be able to say that I have done a difficult job well."
      }
    ]
  },
  {
    "id": 78,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to encourage me when I meet with failure."
      },
      {
        "letter": "B",
        "text": "I like to be successful in things undertaken."
      }
    ]
  },
  {
    "id": 79,
    "options": [
      {
        "letter": "A",
        "text": "I like to be one of the leaders in the organizations and groups to which I belong."
      },
      {
        "letter": "B",
        "text": "I like to be able to do things better than other people can."
      }
    ]
  },
  {
    "id": 80,
    "options": [
      {
        "letter": "A",
        "text": "When things go wrong for me, I feel that I am more to blame than anyone else."
      },
      {
        "letter": "B",
        "text": "I like to solve puzzles and problems that other people have difficulty with."
      }
    ]
  },
  {
    "id": 81,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things for my friends."
      },
      {
        "letter": "B",
        "text": "When planning something, I like to get suggestions from other people whose opinions I respect."
      }
    ]
  },
  {
    "id": 82,
    "options": [
      {
        "letter": "A",
        "text": "I like to put myself in someone else's place and to imagine how I would feel in the same situation."
      },
      {
        "letter": "B",
        "text": "I like to tell my superiors that they have done a good job on something, when I think they have."
      }
    ]
  },
  {
    "id": 83,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to be sympathetic and understanding when I have problems."
      },
      {
        "letter": "B",
        "text": "I like to accept the leadership of people I admire."
      }
    ]
  },
  {
    "id": 84,
    "options": [
      {
        "letter": "A",
        "text": "When serving on a committee, I like to be appointed or elected chairperson."
      },
      {
        "letter": "B",
        "text": "When I am in a group, I like to accept the leadership of someone else in deciding what the group is going to do."
      }
    ]
  },
  {
    "id": 85,
    "options": [
      {
        "letter": "A",
        "text": "If I do something that is wrong, I feel that I should be punished for it."
      },
      {
        "letter": "B",
        "text": "I like to conform to custom and to avoid doing things that people I respect might consider unconventional."
      }
    ]
  },
  {
    "id": 86,
    "options": [
      {
        "letter": "A",
        "text": "I like to share things with my friends."
      },
      {
        "letter": "B",
        "text": "I like to make a plan before starting in to do something difficult."
      }
    ]
  },
  {
    "id": 87,
    "options": [
      {
        "letter": "A",
        "text": "I like to understand how my friends feel about various problems they have to face."
      },
      {
        "letter": "B",
        "text": "If I have to take a trip, I like to have things planned in advance."
      }
    ]
  },
  {
    "id": 88,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to treat me kindly."
      },
      {
        "letter": "B",
        "text": "I like to have my work organized and planned before beginning it."
      }
    ]
  },
  {
    "id": 89,
    "options": [
      {
        "letter": "A",
        "text": "I like to be regarded by others as a leader."
      },
      {
        "letter": "B",
        "text": "I like to keep my letters, bills, and other papers neatly arranged and filed according to some system."
      }
    ]
  },
  {
    "id": 90,
    "options": [
      {
        "letter": "A",
        "text": "I feel that the pain and misery that I have suffered has done me more good than harm."
      },
      {
        "letter": "B",
        "text": "I like to have my life so arranged that it runs smoothly and without much change in my plans."
      }
    ]
  },
  {
    "id": 91,
    "options": [
      {
        "letter": "A",
        "text": "I like to have strong attachments with my friends."
      },
      {
        "letter": "B",
        "text": "I like to say things that are regarded as witty and clever by other people."
      }
    ]
  },
  {
    "id": 92,
    "options": [
      {
        "letter": "A",
        "text": "I like to think about the personalities of my friends and to try to figure out what makes them as they are."
      },
      {
        "letter": "B",
        "text": "I sometimes like to do things just to see what effect it will have on others."
      }
    ]
  },
  {
    "id": 93,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to make a fuss over me when I am hurt or sick."
      },
      {
        "letter": "B",
        "text": "I like to talk about my achievements."
      }
    ]
  },
  {
    "id": 94,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell other people how to do their jobs."
      },
      {
        "letter": "B",
        "text": "I like to be the center of attention in a group."
      }
    ]
  },
  {
    "id": 95,
    "options": [
      {
        "letter": "A",
        "text": "I feel timid in the presence of other people I regard as my superiors."
      },
      {
        "letter": "B",
        "text": "I like to use words which other people often do not know the meaning of."
      }
    ]
  },
  {
    "id": 96,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things with my friends rather than by myself."
      },
      {
        "letter": "B",
        "text": "I like to say what I think about things."
      }
    ]
  },
  {
    "id": 97,
    "options": [
      {
        "letter": "A",
        "text": "I like to study and to analyze the behavior of others."
      },
      {
        "letter": "B",
        "text": "I like to do things that other people regard as unconventional."
      }
    ]
  },
  {
    "id": 98,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to feel sorry for me when I am sick."
      },
      {
        "letter": "B",
        "text": "I like to avoid situations where I am expected to do things in a conventional way."
      }
    ]
  },
  {
    "id": 99,
    "options": [
      {
        "letter": "A",
        "text": "I like to supervise and to direct the actions of other people whenever I can."
      },
      {
        "letter": "B",
        "text": "I like to do things in my own way without regard to what others may think."
      }
    ]
  },
  {
    "id": 100,
    "options": [
      {
        "letter": "A",
        "text": "I feel that I am inferior to others in most respects."
      },
      {
        "letter": "B",
        "text": "I like to avoid responsibilities and obligations."
      }
    ]
  },
  {
    "id": 101,
    "options": [
      {
        "letter": "A",
        "text": "I like to be successful in things undertaken."
      },
      {
        "letter": "B",
        "text": "I like to form new friendships."
      }
    ]
  },
  {
    "id": 102,
    "options": [
      {
        "letter": "A",
        "text": "I like to analyze my own motives and feelings."
      },
      {
        "letter": "B",
        "text": "I like to make as many friends as I can."
      }
    ]
  },
  {
    "id": 103,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to help me when I am in trouble."
      },
      {
        "letter": "B",
        "text": "I like to do things for my friends."
      }
    ]
  },
  {
    "id": 104,
    "options": [
      {
        "letter": "A",
        "text": "I like to argue for my point of view when it is attacked by others."
      },
      {
        "letter": "B",
        "text": "I like to write letters to my friends."
      }
    ]
  },
  {
    "id": 105,
    "options": [
      {
        "letter": "A",
        "text": "I feel guilty whenever I have done something I know is wrong."
      },
      {
        "letter": "B",
        "text": "I like to have strong attachments with my friends."
      }
    ]
  },
  {
    "id": 106,
    "options": [
      {
        "letter": "A",
        "text": "I like to share things with my friends."
      },
      {
        "letter": "B",
        "text": "I like to analyze my own motives and feelings."
      }
    ]
  },
  {
    "id": 107,
    "options": [
      {
        "letter": "A",
        "text": "I like to accept the leadership of people I admire."
      },
      {
        "letter": "B",
        "text": "I like to understand how my friends feel about various problems they have to face."
      }
    ]
  },
  {
    "id": 108,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to do many small favors for me cheerfully."
      },
      {
        "letter": "B",
        "text": "I like to judge people by why they do something, not by what they actually do."
      }
    ]
  },
  {
    "id": 109,
    "options": [
      {
        "letter": "A",
        "text": "When with a group of people, I like to make the decisions about what we are going to do."
      },
      {
        "letter": "B",
        "text": "I like to predict how my friends will act in various situations."
      }
    ]
  },
  {
    "id": 110,
    "options": [
      {
        "letter": "A",
        "text": "I feel better when I give in and avoid a fight than I would if I tried to have my own way."
      },
      {
        "letter": "B",
        "text": "I like to analyze the feelings and motives of others."
      }
    ]
  },
  {
    "id": 111,
    "options": [
      {
        "letter": "A",
        "text": "I like to form new friendships."
      },
      {
        "letter": "B",
        "text": "I like my friends to help me when I am in trouble."
      }
    ]
  },
  {
    "id": 112,
    "options": [
      {
        "letter": "A",
        "text": "I like to judge people by why they do something, not by what they actually do."
      },
      {
        "letter": "B",
        "text": "I like my friends to show a great deal of affection toward me."
      }
    ]
  },
  {
    "id": 113,
    "options": [
      {
        "letter": "A",
        "text": "I like to have my life so arranged that it runs smoothly and without much change in my plans."
      },
      {
        "letter": "B",
        "text": "I like my friends to feel sorry for me when I am sick."
      }
    ]
  },
  {
    "id": 114,
    "options": [
      {
        "letter": "A",
        "text": "I like to be called upon to settle arguments and disputes between others."
      },
      {
        "letter": "B",
        "text": "I like my friends to do many small favors for me cheerfully."
      }
    ]
  },
  {
    "id": 115,
    "options": [
      {
        "letter": "A",
        "text": "I feel that I should confess the things that I have done that I regard as wrong."
      },
      {
        "letter": "B",
        "text": "I like my friends to sympathize with me and to cheer me up when I am depressed."
      }
    ]
  },
  {
    "id": 116,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things with my friends rather than by myself."
      },
      {
        "letter": "B",
        "text": "I like to argue for my point of view when it is attacked by others."
      }
    ]
  },
  {
    "id": 117,
    "options": [
      {
        "letter": "A",
        "text": "I like to think about the personalities of my friends and to try to figure out what makes them as they are."
      },
      {
        "letter": "B",
        "text": "I like to be able to persuade and influence others to do what I want to do."
      }
    ]
  },
  {
    "id": 118,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to sympathize with me and to cheer me up when I am depressed."
      },
      {
        "letter": "B",
        "text": "When with a group of people, I like to make the decisions about what we are going to do."
      }
    ]
  },
  {
    "id": 119,
    "options": [
      {
        "letter": "A",
        "text": "I like to ask questions which I know no one will be able to answer."
      },
      {
        "letter": "B",
        "text": "I like to tell other people how to do their jobs."
      }
    ]
  },
  {
    "id": 120,
    "options": [
      {
        "letter": "A",
        "text": "I feel timid in the presence of other people I regard as my superiors."
      },
      {
        "letter": "B",
        "text": "I like to supervise and to direct the actions of other people whenever I can."
      }
    ]
  },
  {
    "id": 121,
    "options": [
      {
        "letter": "A",
        "text": "I like to participate in groups in which the members have warm and friendly feelings toward one another."
      },
      {
        "letter": "B",
        "text": "I feel guilty whenever I have done something I know is wrong."
      }
    ]
  },
  {
    "id": 122,
    "options": [
      {
        "letter": "A",
        "text": "I like to analyze the feelings and motives of others."
      },
      {
        "letter": "B",
        "text": "I feel depressed by my own inability to handle various situations."
      }
    ]
  },
  {
    "id": 123,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to feel sorry for me when I am sick."
      },
      {
        "letter": "B",
        "text": "I feel better when I give in and avoid a fight than I would if I tried to have my own way."
      }
    ]
  },
  {
    "id": 124,
    "options": [
      {
        "letter": "A",
        "text": "I like to be able to persuade and influence others to do what I want."
      },
      {
        "letter": "B",
        "text": "I feel depressed by my own inability to handle various situations."
      }
    ]
  },
  {
    "id": 125,
    "options": [
      {
        "letter": "A",
        "text": "I like to criticize people who are in a position of authority."
      },
      {
        "letter": "B",
        "text": "I feel timid in the presence of other people I regard as my superiors."
      }
    ]
  },
  {
    "id": 126,
    "options": [
      {
        "letter": "A",
        "text": "I like to participate in groups in which the members have warm and friendly feelings toward one another."
      },
      {
        "letter": "B",
        "text": "I like to help my friends when they are in trouble."
      }
    ]
  },
  {
    "id": 127,
    "options": [
      {
        "letter": "A",
        "text": "I like to analyze my own motives and feelings."
      },
      {
        "letter": "B",
        "text": "I like to sympathize with my friends when they are hurt or sick."
      }
    ]
  },
  {
    "id": 128,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to help me when I am in trouble."
      },
      {
        "letter": "B",
        "text": "I like to treat other people with kindness and sympathy."
      }
    ]
  },
  {
    "id": 129,
    "options": [
      {
        "letter": "A",
        "text": "I like to be one of the leaders in the organizations and groups to which I belong."
      },
      {
        "letter": "B",
        "text": "I like to sympathize with my friends when they are hurt or sick."
      }
    ]
  },
  {
    "id": 130,
    "options": [
      {
        "letter": "A",
        "text": "I feel that the pain and misery that I have suffered has done me more good than harm."
      },
      {
        "letter": "B",
        "text": "I like to show a great deal of affection toward my friends."
      }
    ]
  },
  {
    "id": 131,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things with my friends rather than by myself."
      },
      {
        "letter": "B",
        "text": "I like to experiment and to try new things."
      }
    ]
  },
  {
    "id": 132,
    "options": [
      {
        "letter": "A",
        "text": "I like to think about the personalities of my friends and to try to figure out what makes them as they are."
      },
      {
        "letter": "B",
        "text": "I like to try new and different jobs, rather than to continue doing the same old things."
      }
    ]
  },
  {
    "id": 133,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to be sympathetic and understanding when I have problems."
      },
      {
        "letter": "B",
        "text": "I like to meet new people."
      }
    ]
  },
  {
    "id": 134,
    "options": [
      {
        "letter": "A",
        "text": "I like to argue for my point of view when it is attacked by others."
      },
      {
        "letter": "B",
        "text": "I like to experience novelty and change in my daily routine."
      }
    ]
  },
  {
    "id": 135,
    "options": [
      {
        "letter": "A",
        "text": "I feel better when I give in and avoid a fight, than I would if I tried to have my own way."
      },
      {
        "letter": "B",
        "text": "I like to move about the country and to live in different places."
      }
    ]
  },
  {
    "id": 136,
    "options": [
      {
        "letter": "A",
        "text": "I like to do things for my friends."
      },
      {
        "letter": "B",
        "text": "When I have some assignment to do, I like to start in and keep working on it until it is completed."
      }
    ]
  },
  {
    "id": 137,
    "options": [
      {
        "letter": "A",
        "text": "I like to analyze the feelings and motives of others."
      },
      {
        "letter": "B",
        "text": "I like to avoid being interrupted while at my work."
      }
    ]
  },
  {
    "id": 138,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to do many small favors for me cheerfully."
      },
      {
        "letter": "B",
        "text": "I like to stay up late working in order to get a job done."
      }
    ]
  },
  {
    "id": 139,
    "options": [
      {
        "letter": "A",
        "text": "I like to be regarded by others as a leader."
      },
      {
        "letter": "B",
        "text": "I like to put in long hours of work without being distracted."
      }
    ]
  },
  {
    "id": 140,
    "options": [
      {
        "letter": "A",
        "text": "If I do something that is wrong, I feel that I should be punished for it."
      },
      {
        "letter": "B",
        "text": "I like to stick at a job or problem even when it may seem as if I am not getting anywhere with it."
      }
    ]
  },
  {
    "id": 141,
    "options": [
      {
        "letter": "A",
        "text": "I like to be loyal to my friends."
      },
      {
        "letter": "B",
        "text": "I like to go out with attractive persons of the opposite sex."
      }
    ]
  },
  {
    "id": 142,
    "options": [
      {
        "letter": "A",
        "text": "I like to predict how my friends will act in various situations."
      },
      {
        "letter": "B",
        "text": "I like to participate in discussions about sex and sexual activities."
      }
    ]
  },
  {
    "id": 143,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to show a great deal of affection toward me."
      },
      {
        "letter": "B",
        "text": "I like to become sexually excited."
      }
    ]
  },
  {
    "id": 144,
    "options": [
      {
        "letter": "A",
        "text": "When with a group of people, I like to make the decisions about what we are going to do."
      },
      {
        "letter": "B",
        "text": "I like to engage in social activities with persons of the opposite sex."
      }
    ]
  },
  {
    "id": 145,
    "options": [
      {
        "letter": "A",
        "text": "I feel depressed by my own inability to handle various situations."
      },
      {
        "letter": "B",
        "text": "I like to read books and plays in which sex plays a major part."
      }
    ]
  },
  {
    "id": 146,
    "options": [
      {
        "letter": "A",
        "text": "I like to write letters to my friends."
      },
      {
        "letter": "B",
        "text": "I like to read newspaper accounts of murders and other forms of violence."
      }
    ]
  },
  {
    "id": 147,
    "options": [
      {
        "letter": "A",
        "text": "I like to predict how my friends will act in various situations."
      },
      {
        "letter": "B",
        "text": "I like to attack points of view that are contrary to mine."
      }
    ]
  },
  {
    "id": 148,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to make a fuss over me when I am hurt or sick."
      },
      {
        "letter": "B",
        "text": "I feel like blaming others when things go wrong for me."
      }
    ]
  },
  {
    "id": 149,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell other people how to do their jobs."
      },
      {
        "letter": "B",
        "text": "I feel like getting revenge when someone has insulted me."
      }
    ]
  },
  {
    "id": 150,
    "options": [
      {
        "letter": "A",
        "text": "I feel that I am inferior to others in most respects."
      },
      {
        "letter": "B",
        "text": "I feel like telling other people off when I disagree with them."
      }
    ]
  },
  {
    "id": 151,
    "options": [
      {
        "letter": "A",
        "text": "I like to help my friends when they are in trouble."
      },
      {
        "letter": "B",
        "text": "I like to do my very best in whatever I undertake."
      }
    ]
  },
  {
    "id": 152,
    "options": [
      {
        "letter": "A",
        "text": "I like to travel and to see the country."
      },
      {
        "letter": "B",
        "text": "I like to accomplish tasks that others recognize as requiring skill and effort."
      }
    ]
  },
  {
    "id": 153,
    "options": [
      {
        "letter": "A",
        "text": "I like to work hard at any job I undertake."
      },
      {
        "letter": "B",
        "text": "I would like to accomplish something of great significance."
      }
    ]
  },
  {
    "id": 154,
    "options": [
      {
        "letter": "A",
        "text": "I like to go out with attractive persons of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like to be successful in things undertaken."
      }
    ]
  },
  {
    "id": 155,
    "options": [
      {
        "letter": "A",
        "text": "I like to read newspaper accounts of murders and other forms of violence."
      },
      {
        "letter": "B",
        "text": "I would like to write a great novel or play."
      }
    ]
  },
  {
    "id": 156,
    "options": [
      {
        "letter": "A",
        "text": "I like to do small favors for my friends."
      },
      {
        "letter": "B",
        "text": "When planning something, I like to get suggestions from other people whose opinions I respect."
      }
    ]
  },
  {
    "id": 157,
    "options": [
      {
        "letter": "A",
        "text": "I like to experience novelty and change in my daily routine."
      },
      {
        "letter": "B",
        "text": "I like to tell my superiors that they have done a good job on something, when I think they have."
      }
    ]
  },
  {
    "id": 158,
    "options": [
      {
        "letter": "A",
        "text": "I like to stay up late working in order to get a job done."
      },
      {
        "letter": "B",
        "text": "I like to praise someone I admire."
      }
    ]
  },
  {
    "id": 159,
    "options": [
      {
        "letter": "A",
        "text": "I like to become sexually excited."
      },
      {
        "letter": "B",
        "text": "I like to accept the leadership of people I admire."
      }
    ]
  },
  {
    "id": 160,
    "options": [
      {
        "letter": "A",
        "text": "I feel like getting revenge when someone has insulted me."
      },
      {
        "letter": "B",
        "text": "When I am in a group, I like to accept the leadership of someone else in deciding what the group is going to do."
      }
    ]
  },
  {
    "id": 161,
    "options": [
      {
        "letter": "A",
        "text": "I like to be generous with my friends."
      },
      {
        "letter": "B",
        "text": "I like to make a plan before starting in to do something difficult."
      }
    ]
  },
  {
    "id": 162,
    "options": [
      {
        "letter": "A",
        "text": "I like to meet new people."
      },
      {
        "letter": "B",
        "text": "Any written work that I do I like to have precise, neat and well organized."
      }
    ]
  },
  {
    "id": 163,
    "options": [
      {
        "letter": "A",
        "text": "I like to finish any job or task that I begin."
      },
      {
        "letter": "B",
        "text": "I like to keep my things neat and orderly on my desk or workspace."
      }
    ]
  },
  {
    "id": 164,
    "options": [
      {
        "letter": "A",
        "text": "I like to be regarded as physically attractive by those of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like to plan and organize the details of any work that I have to undertake."
      }
    ]
  },
  {
    "id": 165,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell other people what I think of them."
      },
      {
        "letter": "B",
        "text": "I like to have my meals organized and a definite time set aside for eating."
      }
    ]
  },
  {
    "id": 166,
    "options": [
      {
        "letter": "A",
        "text": "I like to show a great deal of affection toward my friends."
      },
      {
        "letter": "B",
        "text": "I like to say things that are regarded as witty and clever by other people."
      }
    ]
  },
  {
    "id": 167,
    "options": [
      {
        "letter": "A",
        "text": "I like to try new and different jobs, rather than to continue doing the same old things."
      },
      {
        "letter": "B",
        "text": "I sometimes like to do things just to see what effect it will have on others."
      }
    ]
  },
  {
    "id": 168,
    "options": [
      {
        "letter": "A",
        "text": "I like to stick at a job or problem even when it may seem as if I am not getting anywhere with it."
      },
      {
        "letter": "B",
        "text": "I like people to notice and to comment upon my appearance when I am out in public."
      }
    ]
  },
  {
    "id": 169,
    "options": [
      {
        "letter": "A",
        "text": "I like to read books and plays in which sex plays a major part."
      },
      {
        "letter": "B",
        "text": "I like to be the center of attention in a group."
      }
    ]
  },
  {
    "id": 170,
    "options": [
      {
        "letter": "A",
        "text": "I feel like blaming others when things go wrong for me."
      },
      {
        "letter": "B",
        "text": "I like to ask questions which I know no one will be able to answer."
      }
    ]
  },
  {
    "id": 171,
    "options": [
      {
        "letter": "A",
        "text": "I like to sympathize with my friends when they are hurt or sick."
      },
      {
        "letter": "B",
        "text": "I like to say what I think about things."
      }
    ]
  },
  {
    "id": 172,
    "options": [
      {
        "letter": "A",
        "text": "I like to eat in new and strange restaurants."
      },
      {
        "letter": "B",
        "text": "I like to do things that other people regard as unconventional."
      }
    ]
  },
  {
    "id": 173,
    "options": [
      {
        "letter": "A",
        "text": "I like to complete a single job or task at a time before taking on others."
      },
      {
        "letter": "B",
        "text": "I like to feel free to do what I want to do."
      }
    ]
  },
  {
    "id": 174,
    "options": [
      {
        "letter": "A",
        "text": "I like to participate in discussions about sex and sexual activities."
      },
      {
        "letter": "B",
        "text": "I like to do things in my own way without regard to what others may think."
      }
    ]
  },
  {
    "id": 175,
    "options": [
      {
        "letter": "A",
        "text": "I get so angry that I feel like throwing and breaking things."
      },
      {
        "letter": "B",
        "text": "I like to avoid responsibilities and obligations."
      }
    ]
  },
  {
    "id": 176,
    "options": [
      {
        "letter": "A",
        "text": "I like to help my friends when they are in trouble."
      },
      {
        "letter": "B",
        "text": "I like to be loyal to my friends."
      }
    ]
  },
  {
    "id": 177,
    "options": [
      {
        "letter": "A",
        "text": "I like to do new and different things."
      },
      {
        "letter": "B",
        "text": "I like to form new friendships."
      }
    ]
  },
  {
    "id": 178,
    "options": [
      {
        "letter": "A",
        "text": "When I have some assignment to do, I like to start in and keep working on it until it is completed."
      },
      {
        "letter": "B",
        "text": "I like to participate in groups in which the members have warm and friendly feelings toward one another."
      }
    ]
  },
  {
    "id": 179,
    "options": [
      {
        "letter": "A",
        "text": "I like to go out with attractive persons of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like to make as many friends as I can."
      }
    ]
  },
  {
    "id": 180,
    "options": [
      {
        "letter": "A",
        "text": "I like to attack points of view that are contrary to mine."
      },
      {
        "letter": "B",
        "text": "I like to write letters to my friends."
      }
    ]
  },
  {
    "id": 181,
    "options": [
      {
        "letter": "A",
        "text": "I like to be generous with my friends."
      },
      {
        "letter": "B",
        "text": "I like to observe how another individual feels in a given situation."
      }
    ]
  },
  {
    "id": 182,
    "options": [
      {
        "letter": "A",
        "text": "I like to eat in new and strange restaurants."
      },
      {
        "letter": "B",
        "text": "I like to put myself in someone else's place and to imagine how I would feel in the same situation."
      }
    ]
  },
  {
    "id": 183,
    "options": [
      {
        "letter": "A",
        "text": "I like to stay up late working in order to get a job done."
      },
      {
        "letter": "B",
        "text": "I like to understand how my friends feel about various problems they have to face."
      }
    ]
  },
  {
    "id": 184,
    "options": [
      {
        "letter": "A",
        "text": "I like to become sexually excited."
      },
      {
        "letter": "B",
        "text": "I like to study and to analyze the behavior of others."
      }
    ]
  },
  {
    "id": 185,
    "options": [
      {
        "letter": "A",
        "text": "I feel like making fun of people who do things that I regard as stupid."
      },
      {
        "letter": "B",
        "text": "I like to predict how my friends will act in various situations."
      }
    ]
  },
  {
    "id": 186,
    "options": [
      {
        "letter": "A",
        "text": "I like to forgive my friends who may sometimes hurt me."
      },
      {
        "letter": "B",
        "text": "I like my friends to encourage me when I meet with failure."
      }
    ]
  },
  {
    "id": 187,
    "options": [
      {
        "letter": "A",
        "text": "I like to experiment and to try new things."
      },
      {
        "letter": "B",
        "text": "I like my friends to be sympathetic and understanding when I have problems."
      }
    ]
  },
  {
    "id": 188,
    "options": [
      {
        "letter": "A",
        "text": "I like to keep working at a puzzle or problem until it is solved."
      },
      {
        "letter": "B",
        "text": "I like my friends to treat me kindly."
      }
    ]
  },
  {
    "id": 189,
    "options": [
      {
        "letter": "A",
        "text": "I like to be regarded as physically attractive by those of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like my friends to show a great deal of affection toward me."
      }
    ]
  },
  {
    "id": 190,
    "options": [
      {
        "letter": "A",
        "text": "I feel like criticizing someone publicly if he or she deserves it."
      },
      {
        "letter": "B",
        "text": "I like my friends to make a fuss over me when I am hurt or sick."
      }
    ]
  },
  {
    "id": 191,
    "options": [
      {
        "letter": "A",
        "text": "I like to show a great deal of affection toward my friends."
      },
      {
        "letter": "B",
        "text": "I like to be regarded by others as a leader."
      }
    ]
  },
  {
    "id": 192,
    "options": [
      {
        "letter": "A",
        "text": "I like to try new and different jobs, rather than to continue doing the same old things."
      },
      {
        "letter": "B",
        "text": "When serving on a committee, I like to be appointed or elected chairperson."
      }
    ]
  },
  {
    "id": 193,
    "options": [
      {
        "letter": "A",
        "text": "I like to finish any job or task that I begin."
      },
      {
        "letter": "B",
        "text": "I like to be able to persuade and influence others to do what I want."
      }
    ]
  },
  {
    "id": 194,
    "options": [
      {
        "letter": "A",
        "text": "I like to participate in discussions about sex and sexual activities."
      },
      {
        "letter": "B",
        "text": "I like to be called upon to settle arguments and disputes between others."
      }
    ]
  },
  {
    "id": 195,
    "options": [
      {
        "letter": "A",
        "text": "I get so angry that I feel like throwing and breaking things."
      },
      {
        "letter": "B",
        "text": "I like to tell other people how to do their jobs."
      }
    ]
  },
  {
    "id": 196,
    "options": [
      {
        "letter": "A",
        "text": "I like to show a great deal of affection toward my friends."
      },
      {
        "letter": "B",
        "text": "When things go wrong for me, I feel that I am more to blame than anyone else."
      }
    ]
  },
  {
    "id": 197,
    "options": [
      {
        "letter": "A",
        "text": "I like to move about the country and to live in different places."
      },
      {
        "letter": "B",
        "text": "If I do something that is wrong, I feel that I should be punished for it."
      }
    ]
  },
  {
    "id": 198,
    "options": [
      {
        "letter": "A",
        "text": "I like to stick at a job or problem even when it may seem as if I am not getting anywhere with it."
      },
      {
        "letter": "B",
        "text": "I feel that the pain and misery that I have suffered has done me more good than harm."
      }
    ]
  },
  {
    "id": 199,
    "options": [
      {
        "letter": "A",
        "text": "I like to read books and plays in which sex plays a major part."
      },
      {
        "letter": "B",
        "text": "I feel that I should confess the things that I have done that I regard as wrong."
      }
    ]
  },
  {
    "id": 200,
    "options": [
      {
        "letter": "A",
        "text": "I feel like blaming others when things go wrong for me."
      },
      {
        "letter": "B",
        "text": "I feel that I am inferior to others in most respects."
      }
    ]
  },
  {
    "id": 201,
    "options": [
      {
        "letter": "A",
        "text": "I like to do my very best in whatever I undertake."
      },
      {
        "letter": "B",
        "text": "I like to help other people who are less fortunate than I am."
      }
    ]
  },
  {
    "id": 202,
    "options": [
      {
        "letter": "A",
        "text": "I like to do new and different things."
      },
      {
        "letter": "B",
        "text": "I like to treat other people with kindness and sympathy."
      }
    ]
  },
  {
    "id": 203,
    "options": [
      {
        "letter": "A",
        "text": "When I have some assignment to do, I like to start in and keep working on it until it is completed."
      },
      {
        "letter": "B",
        "text": "I like to help other people who are less fortunate than I am."
      }
    ]
  },
  {
    "id": 204,
    "options": [
      {
        "letter": "A",
        "text": "I like to engage in social activities with persons of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like to forgive my friends who may sometimes hurt me."
      }
    ]
  },
  {
    "id": 205,
    "options": [
      {
        "letter": "A",
        "text": "I like to attack points of view that are contrary to mine."
      },
      {
        "letter": "B",
        "text": "I like my friends to confide in me and to tell me their troubles."
      }
    ]
  },
  {
    "id": 206,
    "options": [
      {
        "letter": "A",
        "text": "I like to treat other people with kindness and sympathy."
      },
      {
        "letter": "B",
        "text": "I like to travel and to see the country."
      }
    ]
  },
  {
    "id": 207,
    "options": [
      {
        "letter": "A",
        "text": "I like to conform to custom and to avoid doing things that people I respect might consider unconventional."
      },
      {
        "letter": "B",
        "text": "I like to participate in new fads and fashions."
      }
    ]
  },
  {
    "id": 208,
    "options": [
      {
        "letter": "A",
        "text": "I like to work hard at any job I undertake."
      },
      {
        "letter": "B",
        "text": "I like to experience novelty and change in my daily routine."
      }
    ]
  },
  {
    "id": 209,
    "options": [
      {
        "letter": "A",
        "text": "I like to kiss attractive persons of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like to experiment and to try new things."
      }
    ]
  },
  {
    "id": 210,
    "options": [
      {
        "letter": "A",
        "text": "I feel like telling other people off when I disagree with them."
      },
      {
        "letter": "B",
        "text": "I like to participate in new fads and fashions."
      }
    ]
  },
  {
    "id": 211,
    "options": [
      {
        "letter": "A",
        "text": "I like to help other people who are less fortunate than I am."
      },
      {
        "letter": "B",
        "text": "I like to finish any job or task that I begin."
      }
    ]
  },
  {
    "id": 212,
    "options": [
      {
        "letter": "A",
        "text": "I like to move about the country and to live in different places."
      },
      {
        "letter": "B",
        "text": "I like to put in long hours of work without being distracted."
      }
    ]
  },
  {
    "id": 213,
    "options": [
      {
        "letter": "A",
        "text": "If I have to take a trip, I like to have things planned in advance."
      },
      {
        "letter": "B",
        "text": "I like to keep working at a puzzle or problem until it is solved."
      }
    ]
  },
  {
    "id": 214,
    "options": [
      {
        "letter": "A",
        "text": "I like to be in love with someone of the opposite sex."
      },
      {
        "letter": "B",
        "text": "I like to complete a single job or task before taking on others."
      }
    ]
  },
  {
    "id": 215,
    "options": [
      {
        "letter": "A",
        "text": "I like to tell other people what I think of them."
      },
      {
        "letter": "B",
        "text": "I like to avoid being interrupted while at my work."
      }
    ]
  },
  {
    "id": 216,
    "options": [
      {
        "letter": "A",
        "text": "I like to do small favors for my friends."
      },
      {
        "letter": "B",
        "text": "I like to engage in social activities with persons of the opposite sex."
      }
    ]
  },
  {
    "id": 217,
    "options": [
      {
        "letter": "A",
        "text": "I like to meet new people."
      },
      {
        "letter": "B",
        "text": "I like to kiss attractive persons of the opposite sex."
      }
    ]
  },
  {
    "id": 218,
    "options": [
      {
        "letter": "A",
        "text": "I like to keep working at a puzzle or problem until it is solved."
      },
      {
        "letter": "B",
        "text": "I like to be in love with someone of the opposite sex."
      }
    ]
  },
  {
    "id": 219,
    "options": [
      {
        "letter": "A",
        "text": "I like to talk about my achievements."
      },
      {
        "letter": "B",
        "text": "I like to listen to or to tell jokes in which sex plays a major part."
      }
    ]
  },
  {
    "id": 220,
    "options": [
      {
        "letter": "A",
        "text": "I feel like making fun of people who do things that I regard as stupid."
      },
      {
        "letter": "B",
        "text": "I like to listen to or to tell jokes in which sex plays a major part."
      }
    ]
  },
  {
    "id": 221,
    "options": [
      {
        "letter": "A",
        "text": "I like my friends to confide in me and to tell me their troubles."
      },
      {
        "letter": "B",
        "text": "I like to read newspaper accounts of murders and other forms of violence."
      }
    ]
  },
  {
    "id": 222,
    "options": [
      {
        "letter": "A",
        "text": "I like to participate in new fads and fashions."
      },
      {
        "letter": "B",
        "text": "I feel like criticizing someone publicly if he or she deserves it."
      }
    ]
  },
  {
    "id": 223,
    "options": [
      {
        "letter": "A",
        "text": "I like to avoid being interrupted while at my work."
      },
      {
        "letter": "B",
        "text": "I feel like telling other people off when I disagree with them."
      }
    ]
  },
  {
    "id": 224,
    "options": [
      {
        "letter": "A",
        "text": "I like to listen to or to tell jokes in which sex plays a major part."
      },
      {
        "letter": "B",
        "text": "I feel like getting revenge when someone has insulted me."
      }
    ]
  },
  {
    "id": 225,
    "options": [
      {
        "letter": "A",
        "text": "I like to avoid responsibilities and obligations."
      },
      {
        "letter": "B",
        "text": "I feel like making fun of people who do things that I regard as stupid."
      }
    ]
  }
];
export const workValuesQuestions = [
  {
    "id": 1,
    "name": "Achievement",
    "definition": "Being able to meet your goals.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 2,
    "name": "Balance",
    "definition": "Time for family, work and play.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 3,
    "name": "Independence",
    "definition": "Control of your own destiny.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 4,
    "name": "Influence",
    "definition": "Able to have an impact on others.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 5,
    "name": "Integrity",
    "definition": "Stand up for your beliefs.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 6,
    "name": "Honesty",
    "definition": "Telling the truth and knowing that others are telling the truth.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 7,
    "name": "Power",
    "definition": "Control over others.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 8,
    "name": "Respect",
    "definition": "Care and trust of self and others.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 9,
    "name": "Spirituality",
    "definition": "Believing in your core beliefs.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 10,
    "name": "Status",
    "definition": "Having influence and power over others.",
    "section": 1,
    "sectionTitle": "Core Life Values",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 11,
    "name": "Fast Paced",
    "definition": "Work that has many things happening at one time.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 12,
    "name": "Flexible",
    "definition": "Work that is not set to a specific time schedule.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 13,
    "name": "High Earnings",
    "definition": "Work that has the potential to make a lot of money.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 14,
    "name": "Learning",
    "definition": "Work that is intellectually challenging to you.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 15,
    "name": "Location",
    "definition": "Work that is in a convenient place and an easy commute.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 16,
    "name": "Predictable",
    "definition": "Work where you know what is going to happen day after day.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 17,
    "name": "Quiet",
    "definition": "Work where there are few disruptions throughout the day.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 18,
    "name": "Relaxed",
    "definition": "Work where there are few pressures to get things done.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 19,
    "name": "Structured",
    "definition": "Work where it is organized and has a specific set time.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 20,
    "name": "Time Freedom",
    "definition": "Work where you set your own schedule and plan how and when you do your work.",
    "section": 2,
    "sectionTitle": "Work Environments",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 21,
    "name": "Competition",
    "definition": "Work where you compete with others.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 22,
    "name": "Diversity",
    "definition": "Work where there are people with different ethnic backgrounds.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 23,
    "name": "Friendships",
    "definition": "Work where you socialize with your co-workers.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 24,
    "name": "Leadership",
    "definition": "Work where there are good leaders managing the organization.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 25,
    "name": "Management",
    "definition": "Work where there is strong management.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 26,
    "name": "Open Communication",
    "definition": "Work where information is not held back from employees.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 27,
    "name": "Recognition",
    "definition": "Work where you are acknowledged for your work and contribution.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 28,
    "name": "Support",
    "definition": "Work where you help and support each other.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 29,
    "name": "Teamwork",
    "definition": "Work where working together is important.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 30,
    "name": "Trust",
    "definition": "Work where you can count on each other.",
    "section": 3,
    "sectionTitle": "Work Interactions",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 31,
    "name": "Analytical",
    "definition": "Work that requires interpretation of data and information.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 32,
    "name": "Challenging",
    "definition": "Work that is mentally or physically challenging.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 33,
    "name": "Creative",
    "definition": "Work that uses imagination and creative talents to produce results.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 34,
    "name": "Helping",
    "definition": "Work that is helping people.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 35,
    "name": "Leading Edge",
    "definition": "Work on new and innovative products or projects.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 36,
    "name": "Physical",
    "definition": "Work that has a lot of physical activity.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 37,
    "name": "Public Contact",
    "definition": "Work that has daily interaction with the public.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 38,
    "name": "Research",
    "definition": "Work that searches for new information.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 39,
    "name": "Risk Taking",
    "definition": "Work that may be dangerous or risky.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  },
  {
    "id": 40,
    "name": "Variety",
    "definition": "Work where many different tasks are done during the day.",
    "section": 4,
    "sectionTitle": "Work Activities",
    "options": [
      "Always Important",
      "Sort Of Important",
      "Not Important"
    ]
  }
];

export const aptitudeQuestions = {
  verbal: [
  {
    "id": 1,
    "prompt": "...... is to fake as genuine is to ......",
    "options": [
      {
        "letter": "A",
        "text": "phoney \u2014 authentic"
      },
      {
        "letter": "B",
        "text": "real \u2014 true"
      },
      {
        "letter": "C",
        "text": "mask \u2014 real"
      },
      {
        "letter": "D",
        "text": "authentic \u2014 sincere"
      },
      {
        "letter": "E",
        "text": "fraud \u2014 phoney"
      }
    ],
    "answer": "A",
    "explanation": "Phoney means fake, and authentic means genuine (synonyms)."
  },
  {
    "id": 2,
    "prompt": "...... is to often as rarely is to ......",
    "options": [
      {
        "letter": "F",
        "text": "seldom \u2014 hardly"
      },
      {
        "letter": "G",
        "text": "always \u2014 sometimes"
      },
      {
        "letter": "H",
        "text": "frequently \u2014 seldom"
      },
      {
        "letter": "J",
        "text": "frequently \u2014 always"
      },
      {
        "letter": "K",
        "text": "occasionally \u2014 never"
      }
    ],
    "answer": "H",
    "explanation": "Frequently means often, and seldom means rarely."
  },
  {
    "id": 3,
    "prompt": "...... is to begin as close is to ......",
    "options": [
      {
        "letter": "A",
        "text": "finish \u2014 stop"
      },
      {
        "letter": "B",
        "text": "finish \u2014 near"
      },
      {
        "letter": "C",
        "text": "end \u2014 open"
      },
      {
        "letter": "D",
        "text": "stop \u2014 go"
      },
      {
        "letter": "E",
        "text": "start \u2014 open"
      }
    ],
    "answer": "C",
    "explanation": "End is the opposite of begin, as open is the opposite of close."
  },
  {
    "id": 4,
    "prompt": "...... is to stream as deep is to ......",
    "options": [
      {
        "letter": "F",
        "text": "shallow \u2014 ocean"
      },
      {
        "letter": "G",
        "text": "water \u2014 well"
      },
      {
        "letter": "H",
        "text": "winding \u2014 well"
      },
      {
        "letter": "J",
        "text": "brook \u2014 ocean"
      },
      {
        "letter": "K",
        "text": "shallow \u2014 bottomless"
      }
    ],
    "answer": "F",
    "explanation": "A stream is shallow, and an ocean is deep."
  },
  {
    "id": 5,
    "prompt": "...... is to top as roll is to ......",
    "options": [
      {
        "letter": "A",
        "text": "spin \u2014 round"
      },
      {
        "letter": "B",
        "text": "twirl \u2014 spin"
      },
      {
        "letter": "C",
        "text": "spin \u2014 ball"
      },
      {
        "letter": "D",
        "text": "bottom \u2014 round"
      },
      {
        "letter": "E",
        "text": "toy \u2014 ball"
      }
    ],
    "answer": "C",
    "explanation": "A top spins, and a ball rolls."
  },
  {
    "id": 6,
    "prompt": "...... is to magician as joke is to ......",
    "options": [
      {
        "letter": "F",
        "text": "charm \u2014 gag"
      },
      {
        "letter": "G",
        "text": "trick \u2014 humour"
      },
      {
        "letter": "H",
        "text": "wizard \u2014 comedian"
      },
      {
        "letter": "J",
        "text": "charm \u2014 laughter"
      },
      {
        "letter": "K",
        "text": "trick \u2014 comedian"
      }
    ],
    "answer": "K",
    "explanation": "A magician performs a trick, and a comedian tells a joke."
  },
  {
    "id": 7,
    "prompt": "...... is to contract as handshake is to ......",
    "options": [
      {
        "letter": "A",
        "text": "signature \u2014 gesture"
      },
      {
        "letter": "B",
        "text": "business \u2014 greeting"
      },
      {
        "letter": "C",
        "text": "signature \u2014 agreement"
      },
      {
        "letter": "D",
        "text": "business \u2014 gesture"
      },
      {
        "letter": "E",
        "text": "treaty \u2014 friendship"
      }
    ],
    "answer": "C",
    "explanation": "A signature seals a contract, and a handshake seals an agreement."
  },
  {
    "id": 8,
    "prompt": "...... is to four as duet is to ......",
    "options": [
      {
        "letter": "F",
        "text": "quartet \u2014 song"
      },
      {
        "letter": "G",
        "text": "quartet \u2014 two"
      },
      {
        "letter": "H",
        "text": "quarter \u2014 two"
      },
      {
        "letter": "J",
        "text": "two \u2014 one"
      },
      {
        "letter": "K",
        "text": "number \u2014 song"
      }
    ],
    "answer": "G",
    "explanation": "A quartet has four performers, and a duet has two."
  },
  {
    "id": 9,
    "prompt": "...... is to slumber as rouse is to ......",
    "options": [
      {
        "letter": "A",
        "text": "dream \u2014 wake"
      },
      {
        "letter": "B",
        "text": "sleep \u2014 wake"
      },
      {
        "letter": "C",
        "text": "nap \u2014 doze"
      },
      {
        "letter": "D",
        "text": "dream \u2014 sleep"
      },
      {
        "letter": "E",
        "text": "wake \u2014 stir"
      }
    ],
    "answer": "B",
    "explanation": "Sleep means slumber, and wake means rouse (synonyms)."
  },
  {
    "id": 10,
    "prompt": "...... is to retract as forward is to ......",
    "options": [
      {
        "letter": "F",
        "text": "retreat \u2014 backward"
      },
      {
        "letter": "G",
        "text": "reject \u2014 reverse"
      },
      {
        "letter": "H",
        "text": "extend \u2014 advance"
      },
      {
        "letter": "J",
        "text": "extend \u2014 backward"
      },
      {
        "letter": "K",
        "text": "enlarge \u2014 advance"
      }
    ],
    "answer": "J",
    "explanation": "Extend is the opposite of retract, as backward is the opposite of forward."
  },
  {
    "id": 11,
    "prompt": "...... is to party as summon is to ......",
    "options": [
      {
        "letter": "A",
        "text": "invite \u2014 court"
      },
      {
        "letter": "B",
        "text": "attend \u2014 order"
      },
      {
        "letter": "C",
        "text": "gather \u2014 jury"
      },
      {
        "letter": "D",
        "text": "attend \u2014 ticket"
      },
      {
        "letter": "E",
        "text": "celebrate \u2014 trial"
      }
    ],
    "answer": "A",
    "explanation": "You are invited to a party, and summoned to court."
  },
  {
    "id": 12,
    "prompt": "...... is to bite as wasp is to ......",
    "options": [
      {
        "letter": "F",
        "text": "snake \u2014 nest"
      },
      {
        "letter": "G",
        "text": "spider \u2014 sting"
      },
      {
        "letter": "H",
        "text": "dog \u2014 insect"
      },
      {
        "letter": "J",
        "text": "bark \u2014 sting"
      },
      {
        "letter": "K",
        "text": "spider \u2014 insect"
      }
    ],
    "answer": "G",
    "explanation": "A spider bites, and a wasp stings."
  },
  {
    "id": 13,
    "prompt": "...... is to street as corridor is to ......",
    "options": [
      {
        "letter": "A",
        "text": "drive \u2014 lane"
      },
      {
        "letter": "B",
        "text": "car \u2014 passage"
      },
      {
        "letter": "C",
        "text": "corner \u2014 canal"
      },
      {
        "letter": "D",
        "text": "pedestrian \u2014 house"
      },
      {
        "letter": "E",
        "text": "avenue \u2014 hallway"
      }
    ],
    "answer": "E",
    "explanation": "An avenue is a kind of street, and a hallway is a kind of corridor."
  },
  {
    "id": 14,
    "prompt": "...... is to tree as bud is to ......",
    "options": [
      {
        "letter": "F",
        "text": "seed \u2014 rose"
      },
      {
        "letter": "G",
        "text": "sapling \u2014 flower"
      },
      {
        "letter": "H",
        "text": "oak \u2014 petal"
      },
      {
        "letter": "J",
        "text": "seed \u2014 petal"
      },
      {
        "letter": "K",
        "text": "forest \u2014 bouquet"
      }
    ],
    "answer": "G",
    "explanation": "A sapling is a young tree, and a bud is a young flower."
  },
  {
    "id": 15,
    "prompt": "...... is to question as reply is to ......",
    "options": [
      {
        "letter": "A",
        "text": "answer \u2014 respond"
      },
      {
        "letter": "B",
        "text": "challenge \u2014 ask"
      },
      {
        "letter": "C",
        "text": "quiz \u2014 ask"
      },
      {
        "letter": "D",
        "text": "query \u2014 answer"
      },
      {
        "letter": "E",
        "text": "inquire \u2014 challenge"
      }
    ],
    "answer": "D",
    "explanation": "A query is a question, and an answer is a reply."
  },
  {
    "id": 16,
    "prompt": "...... is to dig as spoon is to ......",
    "options": [
      {
        "letter": "F",
        "text": "ditch \u2014 scoop"
      },
      {
        "letter": "G",
        "text": "shovel \u2014 soup"
      },
      {
        "letter": "H",
        "text": "ditch \u2014 knife"
      },
      {
        "letter": "J",
        "text": "shovel \u2014 scoop"
      },
      {
        "letter": "K",
        "text": "dirt \u2014 ladle"
      }
    ],
    "answer": "J",
    "explanation": "A shovel is used to dig, and a spoon to scoop."
  },
  {
    "id": 17,
    "prompt": "...... is to write as mumble is to ......",
    "options": [
      {
        "letter": "A",
        "text": "read \u2014 listen"
      },
      {
        "letter": "B",
        "text": "print \u2014 whisper"
      },
      {
        "letter": "C",
        "text": "print \u2014 hear"
      },
      {
        "letter": "D",
        "text": "scribble \u2014 listen"
      },
      {
        "letter": "E",
        "text": "scribble \u2014 speak"
      }
    ],
    "answer": "E",
    "explanation": "Scribble is careless writing, and mumble is careless speaking."
  },
  {
    "id": 18,
    "prompt": "...... is to late as first is to ......",
    "options": [
      {
        "letter": "F",
        "text": "early \u2014 second"
      },
      {
        "letter": "G",
        "text": "last \u2014 second"
      },
      {
        "letter": "H",
        "text": "slow \u2014 fast"
      },
      {
        "letter": "J",
        "text": "early \u2014 last"
      },
      {
        "letter": "K",
        "text": "behind \u2014 last"
      }
    ],
    "answer": "J",
    "explanation": "Early is the opposite of late, as last is the opposite of first."
  },
  {
    "id": 19,
    "prompt": "...... is to hand as sock is to ......",
    "options": [
      {
        "letter": "A",
        "text": "glove \u2014 shoe"
      },
      {
        "letter": "B",
        "text": "glove \u2014 foot"
      },
      {
        "letter": "C",
        "text": "ring \u2014 toe"
      },
      {
        "letter": "D",
        "text": "finger \u2014 foot"
      },
      {
        "letter": "E",
        "text": "fist \u2014 punch"
      }
    ],
    "answer": "B",
    "explanation": "A glove covers the hand, and a sock covers the foot."
  },
  {
    "id": 20,
    "prompt": "...... is to thin as abundant is to ......",
    "options": [
      {
        "letter": "F",
        "text": "fat \u2014 plentiful"
      },
      {
        "letter": "G",
        "text": "skinny \u2014 scarce"
      },
      {
        "letter": "H",
        "text": "diet \u2014 feast"
      },
      {
        "letter": "J",
        "text": "fat \u2014 skinny"
      },
      {
        "letter": "K",
        "text": "thick \u2014 sparse"
      }
    ],
    "answer": "K",
    "explanation": "Thick is the opposite of thin, as sparse is the opposite of abundant.\n\n## Answer Key\n\n| Q | Ans | Q | Ans | Q | Ans | Q | Ans |\n|---|-----|---|-----|---|-----|---|-----|\n| Ex A | B | 5 | C | 10 | J | 16 | J |\n| Ex B | K | 6 | K | 11 | A | 17 | E |\n| Ex C | D | 7 | C | 12 | G | 18 | J |\n| 1 | A | 8 | G | 13 | E | 19 | B |\n| 2 | H | 9 | B | 14 | G | 20 | K |\n| 3 | C | | | 15 | D | | |\n| 4 | F | | | | | | |"
  }
],
  numerical: [
  {
    "id": 1,
    "prompt": "What number should replace F in this correct division example? (F73 \u00f7 F3 = 11)",
    "options": [
      {
        "letter": "A",
        "text": "9"
      },
      {
        "letter": "B",
        "text": "8"
      },
      {
        "letter": "C",
        "text": "6"
      },
      {
        "letter": "D",
        "text": "4"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "D",
    "explanation": "43 \u00d7 11 = 473."
  },
  {
    "id": 2,
    "prompt": "3x\u00b2 + 7x \u2212 9x + 10 =",
    "options": [
      {
        "letter": "F",
        "text": "\u221260x\u00b2 + 10"
      },
      {
        "letter": "G",
        "text": "3x\u00b2 \u2212 63x + 10"
      },
      {
        "letter": "H",
        "text": "3x\u00b2 \u2212 2x + 10"
      },
      {
        "letter": "J",
        "text": "3x\u00b2 \u2212 16x + 10"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "H",
    "explanation": "7x \u2212 9x = \u22122x."
  },
  {
    "id": 3,
    "prompt": "5 \u2212 12 =",
    "options": [
      {
        "letter": "A",
        "text": "\u221212 + 5"
      },
      {
        "letter": "B",
        "text": "12 \u2212 5"
      },
      {
        "letter": "C",
        "text": "\u2212(5 \u2212 12)"
      },
      {
        "letter": "D",
        "text": "\u2212(12 + 5)"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "A",
    "explanation": "5 \u2212 12 = \u22127 = \u221212 + 5."
  },
  {
    "id": 4,
    "prompt": "What number should replace P in this correct addition example?\n\n```\n  4PPP4\n+  4PP7\n-------\n 47671\n```",
    "options": [
      {
        "letter": "F",
        "text": "9"
      },
      {
        "letter": "G",
        "text": "8"
      },
      {
        "letter": "H",
        "text": "3"
      },
      {
        "letter": "J",
        "text": "2"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "H",
    "explanation": "43334 + 4337 = 47671."
  },
  {
    "id": 5,
    "prompt": "2,480,739 divided by 20 has a remainder of \u2014",
    "options": [
      {
        "letter": "A",
        "text": "1"
      },
      {
        "letter": "B",
        "text": "9"
      },
      {
        "letter": "C",
        "text": "29"
      },
      {
        "letter": "D",
        "text": "39"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "E",
    "explanation": "The remainder is 19."
  },
  {
    "id": 6,
    "prompt": "What number should replace L to make the equation correct? (4/L = L/36)",
    "options": [
      {
        "letter": "F",
        "text": "3"
      },
      {
        "letter": "G",
        "text": "9"
      },
      {
        "letter": "H",
        "text": "12"
      },
      {
        "letter": "J",
        "text": "18"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "H",
    "explanation": "L\u00b2 = 144."
  },
  {
    "id": 7,
    "prompt": "(1/2 + 1/4) / (1/2 + 1/2) =",
    "options": [
      {
        "letter": "A",
        "text": "1/2"
      },
      {
        "letter": "B",
        "text": "3/4"
      },
      {
        "letter": "C",
        "text": "4/3"
      },
      {
        "letter": "D",
        "text": "3/2"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "B",
    "explanation": "(3/4) \u00f7 1."
  },
  {
    "id": 8,
    "prompt": "30% of 50% of 300 =",
    "options": [
      {
        "letter": "F",
        "text": "150"
      },
      {
        "letter": "G",
        "text": "90"
      },
      {
        "letter": "H",
        "text": "50"
      },
      {
        "letter": "J",
        "text": "45"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "J",
    "explanation": "0.3 \u00d7 150 = 45."
  },
  {
    "id": 9,
    "prompt": "What number should replace K in this correct division example? (11K8 \u00f7 K4 = 47)",
    "options": [
      {
        "letter": "A",
        "text": "2"
      },
      {
        "letter": "B",
        "text": "3"
      },
      {
        "letter": "C",
        "text": "5"
      },
      {
        "letter": "D",
        "text": "6"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "A",
    "explanation": "24 \u00d7 47 = 1128."
  },
  {
    "id": 10,
    "prompt": "4 = 10% of \u2014",
    "options": [
      {
        "letter": "F",
        "text": "0.4"
      },
      {
        "letter": "G",
        "text": "4"
      },
      {
        "letter": "H",
        "text": "40"
      },
      {
        "letter": "J",
        "text": "400"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "H",
    "explanation": ""
  },
  {
    "id": 11,
    "prompt": "16x\u00b2 + 4y\u00b2 + 3x\u00b2 =",
    "options": [
      {
        "letter": "A",
        "text": "19x\u00b2 + 4y\u00b2"
      },
      {
        "letter": "B",
        "text": "19x\u2074 + 4y\u00b2"
      },
      {
        "letter": "C",
        "text": "23x\u00b2y\u00b2"
      },
      {
        "letter": "D",
        "text": "23x\u2074y\u00b2"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "A",
    "explanation": "Only the x\u00b2 terms combine."
  },
  {
    "id": 12,
    "prompt": "What number should replace N to make the equation correct? (8/12 = N/6)",
    "options": [
      {
        "letter": "F",
        "text": "16"
      },
      {
        "letter": "G",
        "text": "5"
      },
      {
        "letter": "H",
        "text": "4"
      },
      {
        "letter": "J",
        "text": "2"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "H",
    "explanation": ""
  },
  {
    "id": 13,
    "prompt": "If 2x\u00b2 + 6x = 2x\u00b2 + 3x + 5, then x =",
    "options": [
      {
        "letter": "A",
        "text": "\u22122.5"
      },
      {
        "letter": "B",
        "text": "\u22125/4"
      },
      {
        "letter": "C",
        "text": "\u22121"
      },
      {
        "letter": "D",
        "text": "0.6"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "E",
    "explanation": "3x = 5, so x = 5/3."
  },
  {
    "id": 14,
    "prompt": "Which is GREATER than one?",
    "options": [
      {
        "letter": "F",
        "text": "1/5 + 3/4"
      },
      {
        "letter": "G",
        "text": "2/3 + 3/8"
      },
      {
        "letter": "H",
        "text": "8/12 + 1/3"
      },
      {
        "letter": "J",
        "text": "5/8 + 1/4"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "G",
    "explanation": "2/3 + 3/8 = 25/24. F = 19/20, H = exactly 1, J = 7/8."
  },
  {
    "id": 15,
    "prompt": "What number should replace J in this correct addition example?\n\n```\n  24J4\n+ 2JJ7\n------\n  54J1\n```",
    "options": [
      {
        "letter": "A",
        "text": "0"
      },
      {
        "letter": "B",
        "text": "6"
      },
      {
        "letter": "C",
        "text": "8"
      },
      {
        "letter": "D",
        "text": "9"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "D",
    "explanation": "2494 + 2997 = 5491."
  },
  {
    "id": 16,
    "prompt": "What number continues this number sequence?\n\n`\u221a100   9   \u221a64   7   ?`",
    "options": [
      {
        "letter": "F",
        "text": "5"
      },
      {
        "letter": "G",
        "text": "\u221a36"
      },
      {
        "letter": "H",
        "text": "\u221a49"
      },
      {
        "letter": "J",
        "text": "8"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "G",
    "explanation": "The sequence is 10, 9, 8, 7, 6."
  },
  {
    "id": 17,
    "prompt": "What is the SMALLEST number that is exactly divisible by 2, 4, 7, and 21?",
    "options": [
      {
        "letter": "A",
        "text": "1176"
      },
      {
        "letter": "B",
        "text": "168"
      },
      {
        "letter": "C",
        "text": "84"
      },
      {
        "letter": "D",
        "text": "42"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "C",
    "explanation": ""
  },
  {
    "id": 18,
    "prompt": "What number should replace N in this correct subtraction example?\n\n```\n  3N3N3\n-  3NN3\n-------\n  32700\n```",
    "options": [
      {
        "letter": "F",
        "text": "1"
      },
      {
        "letter": "G",
        "text": "4"
      },
      {
        "letter": "H",
        "text": "5"
      },
      {
        "letter": "J",
        "text": "6"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "J",
    "explanation": "36363 \u2212 3663 = 32700."
  },
  {
    "id": 19,
    "prompt": "(15/21) / (7/3) =",
    "options": [
      {
        "letter": "A",
        "text": "15/49"
      },
      {
        "letter": "B",
        "text": "5/3"
      },
      {
        "letter": "C",
        "text": "15/7"
      },
      {
        "letter": "D",
        "text": "15"
      },
      {
        "letter": "E",
        "text": "None of these"
      }
    ],
    "answer": "A",
    "explanation": ""
  },
  {
    "id": 20,
    "prompt": "What is (84.189 \u00d7 1.99) / 6.889 rounded to the nearest whole number?",
    "options": [
      {
        "letter": "F",
        "text": "28"
      },
      {
        "letter": "G",
        "text": "24"
      },
      {
        "letter": "H",
        "text": "20"
      },
      {
        "letter": "J",
        "text": "16"
      },
      {
        "letter": "K",
        "text": "None of these"
      }
    ],
    "answer": "G",
    "explanation": "About 167.54 \u00f7 6.889 \u2248 24.3.\n\n## Answer Key\n\n| Q | Ans | Q | Ans | Q | Ans | Q | Ans |\n|---|-----|---|-----|---|-----|---|-----|\n| Ex A | B | 5 | E | 10 | H | 16 | G |\n| Ex B | K | 6 | H | 11 | A | 17 | C |\n| 1 | D | 7 | B | 12 | H | 18 | J |\n| 2 | H | 8 | J | 13 | E | 19 | A |\n| 3 | A | 9 | A | 14 | G | 20 | G |\n| 4 | H | | | 15 | D | | |"
  }
],
  abstract: [
  {
    "id": 1,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_01/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_01/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_01/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_01/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_01/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_01/ans_E.png"
      }
    ],
    "answer": "D"
  },
  {
    "id": 2,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_02/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_02/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_02/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_02/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_02/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_02/ans_E.png"
      }
    ],
    "answer": "K"
  },
  {
    "id": 3,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_03/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_03/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_03/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_03/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_03/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_03/ans_E.png"
      }
    ],
    "answer": "B"
  },
  {
    "id": 4,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_04/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_04/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_04/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_04/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_04/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_04/ans_E.png"
      }
    ],
    "answer": "G"
  },
  {
    "id": 5,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_05/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_05/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_05/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_05/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_05/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_05/ans_E.png"
      }
    ],
    "answer": "C"
  },
  {
    "id": 6,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_06/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_06/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_06/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_06/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_06/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_06/ans_E.png"
      }
    ],
    "answer": "F"
  },
  {
    "id": 7,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_07/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_07/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_07/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_07/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_07/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_07/ans_E.png"
      }
    ],
    "answer": "B"
  },
  {
    "id": 8,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_08/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_08/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_08/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_08/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_08/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_08/ans_E.png"
      }
    ],
    "answer": "G"
  },
  {
    "id": 9,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_09/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_09/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_09/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_09/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_09/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_09/ans_E.png"
      }
    ],
    "answer": "B"
  },
  {
    "id": 10,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_10/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_10/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_10/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_10/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_10/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_10/ans_E.png"
      }
    ],
    "answer": "H"
  },
  {
    "id": 11,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_11/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_11/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_11/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_11/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_11/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_11/ans_E.png"
      }
    ],
    "answer": "E"
  },
  {
    "id": 12,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_12/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_12/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_12/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_12/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_12/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_12/ans_E.png"
      }
    ],
    "answer": "F"
  },
  {
    "id": 13,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_13/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_13/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_13/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_13/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_13/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_13/ans_E.png"
      }
    ],
    "answer": "B"
  },
  {
    "id": 14,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_14/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_14/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_14/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_14/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_14/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_14/ans_E.png"
      }
    ],
    "answer": "H"
  },
  {
    "id": 15,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_15/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_15/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_15/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_15/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_15/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_15/ans_E.png"
      }
    ],
    "answer": "D"
  },
  {
    "id": 16,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_16/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_16/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_16/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_16/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_16/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_16/ans_E.png"
      }
    ],
    "answer": "K"
  },
  {
    "id": 17,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_17/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_17/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_17/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_17/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_17/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_17/ans_E.png"
      }
    ],
    "answer": "C"
  },
  {
    "id": 18,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_18/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_18/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_18/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_18/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_18/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_18/ans_E.png"
      }
    ],
    "answer": "K"
  },
  {
    "id": 19,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_19/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_19/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_19/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_19/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_19/ans_D.png"
      },
      {
        "letter": "E",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_19/ans_E.png"
      }
    ],
    "answer": "C"
  },
  {
    "id": 20,
    "prompt": "Which of the answer figures comes next in the problem figures series?",
    "questionImage": "/question_bank/drawing_tests/abstract_reasoning/question_20/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_20/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_20/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_20/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_20/ans_D.png"
      },
      {
        "letter": "K",
        "image": "/question_bank/drawing_tests/abstract_reasoning/question_20/ans_E.png"
      }
    ],
    "answer": "H"
  }
],
  spatial: [
  {
    "id": 1,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_01/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_01/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_01/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_01/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_01/ans_D.png"
      }
    ],
    "answer": "D"
  },
  {
    "id": 2,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_02/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_02/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_02/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_02/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_02/ans_D.png"
      }
    ],
    "answer": "H"
  },
  {
    "id": 3,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_03/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_03/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_03/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_03/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_03/ans_D.png"
      }
    ],
    "answer": "C"
  },
  {
    "id": 4,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_04/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_04/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_04/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_04/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_04/ans_D.png"
      }
    ],
    "answer": "G"
  },
  {
    "id": 5,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_05/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_05/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_05/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_05/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_05/ans_D.png"
      }
    ],
    "answer": "A"
  },
  {
    "id": 6,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_06/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_06/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_06/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_06/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_06/ans_D.png"
      }
    ],
    "answer": "F"
  },
  {
    "id": 7,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_07/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_07/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_07/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_07/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_07/ans_D.png"
      }
    ],
    "answer": "D"
  },
  {
    "id": 8,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_08/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_08/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_08/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_08/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_08/ans_D.png"
      }
    ],
    "answer": "G"
  },
  {
    "id": 9,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_09/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_09/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_09/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_09/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_09/ans_D.png"
      }
    ],
    "answer": "D"
  },
  {
    "id": 10,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_10/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_10/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_10/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_10/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_10/ans_D.png"
      }
    ],
    "answer": "J"
  },
  {
    "id": 11,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_11/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_11/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_11/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_11/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_11/ans_D.png"
      }
    ],
    "answer": "A"
  },
  {
    "id": 12,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_12/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_12/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_12/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_12/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_12/ans_D.png"
      }
    ],
    "answer": "H"
  },
  {
    "id": 13,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_13/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_13/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_13/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_13/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_13/ans_D.png"
      }
    ],
    "answer": "B"
  },
  {
    "id": 14,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_14/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_14/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_14/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_14/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_14/ans_D.png"
      }
    ],
    "answer": "J"
  },
  {
    "id": 15,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_15/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_15/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_15/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_15/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_15/ans_D.png"
      }
    ],
    "answer": "A"
  },
  {
    "id": 16,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_16/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_16/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_16/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_16/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_16/ans_D.png"
      }
    ],
    "answer": "F"
  },
  {
    "id": 17,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_17/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_17/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_17/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_17/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_17/ans_D.png"
      }
    ],
    "answer": "A"
  },
  {
    "id": 18,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_18/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_18/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_18/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_18/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_18/ans_D.png"
      }
    ],
    "answer": "H"
  },
  {
    "id": 19,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_19/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_19/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_19/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_19/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_19/ans_D.png"
      }
    ],
    "answer": "D"
  },
  {
    "id": 20,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_20/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_20/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_20/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_20/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_20/ans_D.png"
      }
    ],
    "answer": "F"
  },
  {
    "id": 21,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_21/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_21/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_21/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_21/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_21/ans_D.png"
      }
    ],
    "answer": "C"
  },
  {
    "id": 22,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_22/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_22/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_22/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_22/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_22/ans_D.png"
      }
    ],
    "answer": "J"
  },
  {
    "id": 23,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_23/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_23/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_23/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_23/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_23/ans_D.png"
      }
    ],
    "answer": "B"
  },
  {
    "id": 24,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_24/question.png",
    "options": [
      {
        "letter": "F",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_24/ans_A.png"
      },
      {
        "letter": "G",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_24/ans_B.png"
      },
      {
        "letter": "H",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_24/ans_C.png"
      },
      {
        "letter": "J",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_24/ans_D.png"
      }
    ],
    "answer": "J"
  },
  {
    "id": 25,
    "prompt": "Which of these 3D folded figures can be made from the unfolded pattern?",
    "questionImage": "/question_bank/drawing_tests/spatial_reasoning/question_25/question.png",
    "options": [
      {
        "letter": "A",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_25/ans_A.png"
      },
      {
        "letter": "B",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_25/ans_B.png"
      },
      {
        "letter": "C",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_25/ans_C.png"
      },
      {
        "letter": "D",
        "image": "/question_bank/drawing_tests/spatial_reasoning/question_25/ans_D.png"
      }
    ],
    "answer": "B"
  }
],
  mechanical: [
  {
    "id": 1,
    "prompt": "Which hammock can hold more weight? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_01/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Hammock A"
      },
      {
        "letter": "B",
        "text": "Hammock B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 2,
    "prompt": "Which doorstop is more likely to slip? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_02/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Doorstop A"
      },
      {
        "letter": "B",
        "text": "Doorstop B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 3,
    "prompt": "Which weight will be lifted more easily? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_03/question.png",
    "options": [
      {
        "letter": "A",
        "text": "System A"
      },
      {
        "letter": "B",
        "text": "System B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 4,
    "prompt": "Which person can see the other person in the mirror? (If both, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_04/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Person A"
      },
      {
        "letter": "B",
        "text": "Person B"
      },
      {
        "letter": "C",
        "text": "If both, mark C"
      }
    ],
    "answer": "C"
  },
  {
    "id": 5,
    "prompt": "If shaft \"Y\" is turning in the direction shown, in which direction will gear \"X\" turn? (If either, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_05/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If either, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 6,
    "prompt": "Which picture shows how the bulb should be connected to the battery for the bulb to light?",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_06/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Connection A"
      },
      {
        "letter": "B",
        "text": "Connection B"
      },
      {
        "letter": "C",
        "text": "Connection C"
      }
    ],
    "answer": "C"
  },
  {
    "id": 7,
    "prompt": "Which box can be pushed further without hitting the floor? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_07/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Box A"
      },
      {
        "letter": "B",
        "text": "Box B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 8,
    "prompt": "To unwind the ropes, in which direction should the board be turned? (If either, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_08/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If either, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 9,
    "prompt": "When struck, which drum will make a higher-pitched sound? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_09/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Drum A"
      },
      {
        "letter": "B",
        "text": "Drum B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 10,
    "prompt": "When the handle is moved in the direction shown, in which direction will gear \"X\" turn? (If back and forth in both directions, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_10/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If back and forth in both directions, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 11,
    "prompt": "With which nutcracker can a nut be cracked more easily? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_11/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Nutcracker A"
      },
      {
        "letter": "B",
        "text": "Nutcracker B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 12,
    "prompt": "The trolley has just been moving in which direction? (If either, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_12/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If either, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 13,
    "prompt": "When shaft \"X\" turns in the direction shown, which way will the fan blades turn? (If either, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_13/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If either, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 14,
    "prompt": "If only the right oar of the boat is pulled, in which direction will the boat move?",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_14/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "Direction C"
      }
    ],
    "answer": "C"
  },
  {
    "id": 15,
    "prompt": "If the person does not grip the sander firmly, in which direction will it move? (If back and forth in both directions, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_15/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If back and forth in both directions, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 16,
    "prompt": "The trains are moving in the same direction that the wind is blowing. Which picture shows that the wind is blowing faster than the train is moving? (If neither, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_16/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Train A"
      },
      {
        "letter": "B",
        "text": "Train B"
      },
      {
        "letter": "C",
        "text": "If neither, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 17,
    "prompt": "Which pulley system allows the crossbar to slide in the direction of the arrow? (If neither, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_17/question.png",
    "options": [
      {
        "letter": "A",
        "text": "System A"
      },
      {
        "letter": "B",
        "text": "System B"
      },
      {
        "letter": "C",
        "text": "If neither, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 18,
    "prompt": "If gear \"X\" makes only one complete turn, gear \"Y\" will make \u2014",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_18/question.png",
    "options": [
      {
        "letter": "A",
        "text": "two complete turns"
      },
      {
        "letter": "B",
        "text": "one-half turn"
      },
      {
        "letter": "C",
        "text": "one complete turn"
      }
    ],
    "answer": "C"
  },
  {
    "id": 19,
    "prompt": "Which drain is less likely to leak? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_19/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Drain A"
      },
      {
        "letter": "B",
        "text": "Drain B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 20,
    "prompt": "When the car moves at a constant speed, which pair of wheels will spin faster? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_20/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Wheels A"
      },
      {
        "letter": "B",
        "text": "Wheels B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "C"
  },
  {
    "id": 21,
    "prompt": "When the ball is dropped, at which point will it be moving faster? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_21/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Point A"
      },
      {
        "letter": "B",
        "text": "Point B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 22,
    "prompt": "In which group will all three magnets pull together?",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_22/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Group A"
      },
      {
        "letter": "B",
        "text": "Group B"
      },
      {
        "letter": "C",
        "text": "Group C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 23,
    "prompt": "Which tug boat will get its barge through the canal more easily? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_23/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Tug A"
      },
      {
        "letter": "B",
        "text": "Tug B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 24,
    "prompt": "Which bulb can continue to glow when the switch is opened? (If neither, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_24/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Bulb A"
      },
      {
        "letter": "B",
        "text": "Bulb B"
      },
      {
        "letter": "C",
        "text": "If neither, mark C"
      }
    ],
    "answer": "C"
  },
  {
    "id": 25,
    "prompt": "If the belt is moving, which shaft will turn faster? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_25/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Shaft A"
      },
      {
        "letter": "B",
        "text": "Shaft B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 26,
    "prompt": "As the person approaches the wall, in which direction will the top of her shadow move? (If neither, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_26/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A (Up)"
      },
      {
        "letter": "B",
        "text": "Direction B (Down)"
      },
      {
        "letter": "C",
        "text": "If neither, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 27,
    "prompt": "If both objects are pushed, which one will roll in circles? (If both, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_27/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Object A"
      },
      {
        "letter": "B",
        "text": "Object B"
      },
      {
        "letter": "C",
        "text": "If both, mark C"
      }
    ],
    "answer": "C"
  },
  {
    "id": 28,
    "prompt": "Which wooden joint will be harder to pull apart? (If no difference, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_28/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Joint A"
      },
      {
        "letter": "B",
        "text": "Joint B"
      },
      {
        "letter": "C",
        "text": "If no difference, mark C"
      }
    ],
    "answer": "B"
  },
  {
    "id": 29,
    "prompt": "When the handle is pushed down, in which direction will the wheel turn? (If up and down in both directions, mark C.)",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_29/question.png",
    "options": [
      {
        "letter": "A",
        "text": "Direction A"
      },
      {
        "letter": "B",
        "text": "Direction B"
      },
      {
        "letter": "C",
        "text": "If up and down in both directions, mark C"
      }
    ],
    "answer": "A"
  },
  {
    "id": 30,
    "prompt": "What will happen to the balloon as it rises to the surface?",
    "image": "/question_bank/drawing_tests/mechanical_reasoning/question_30/question.png",
    "options": [
      {
        "letter": "A",
        "text": "It will become larger."
      },
      {
        "letter": "B",
        "text": "It will become smaller."
      },
      {
        "letter": "C",
        "text": "It will stay the same size."
      }
    ],
    "answer": "A"
  }
]
};

export const assessmentCatalog = [
  {
    id: 'interest',
    partNum: '1',
    category: 'interest',
    title: 'Interest Inventory',
    subtitle: 'Raghuraj Pal Singh Interest Record',
    badge: '168 Forced Pairs',
    duration: '20 min',
    description: 'Discovers your intrinsic vocational attractions across 7 key career domains without any right or wrong answers.',
    totalQuestions: interestQuestions.length,
    instructions: 'For each pair, select the activity (A or B) that appeals to you more. If you like both, pick the one you prefer. If you dislike both, choose the one you dislike less.'
  },
  {
    id: 'personality',
    partNum: '2',
    category: 'personality',
    title: 'Personality Preferences',
    subtitle: 'Edwards Personal Preference Schedule (EPPS)',
    badge: '225 Pairs',
    duration: '25 min',
    description: 'Profiles your personal motivations, interpersonal tendencies, and preferred workplace culture based on Murray’s psychogenic needs.',
    totalQuestions: personalityQuestions.length,
    instructions: 'Choose the statement (A or B) that is more characteristic of your actual preferences and feelings right now.'
  },
  {
    id: 'values',
    partNum: '3',
    category: 'values',
    title: 'Work Values Inventory',
    subtitle: 'Core Values & Ideal Environment',
    badge: '40 Values',
    duration: '10 min',
    description: 'Evaluates what matters most to you in life, workspace dynamics, peer relations, and day-to-day work tasks.',
    totalQuestions: workValuesQuestions.length,
    instructions: 'Rate each work value as Always Important, Sort Of Important, or Not Important. Your top choices define your core values profile.'
  },
  {
    id: 'aptitude_verbal',
    partNum: '4A',
    category: 'aptitude',
    subtest: 'verbal',
    title: 'Verbal Reasoning',
    subtitle: 'DAT - Word Analogies',
    badge: '20 Questions',
    duration: '15 min',
    description: 'Measures your ability to abstract relationships, conceptualize linguistic connections, and evaluate word analogies.',
    totalQuestions: aptitudeQuestions.verbal.length,
    instructions: 'Select the pair of words that best completes the sentence analogy: ...... is to X as Y is to ......'
  },
  {
    id: 'aptitude_numerical',
    partNum: '4B',
    category: 'aptitude',
    subtest: 'numerical',
    title: 'Numerical Reasoning',
    subtitle: 'DAT - Mathematical Problem Solving',
    badge: '20 Questions',
    duration: '20 min',
    description: 'Tests algebraic logic, arithmetic relationships, sequences, fractions, and percentage estimation without a calculator.',
    totalQuestions: aptitudeQuestions.numerical.length,
    instructions: 'Solve each problem using scratch paper. Select the best answer among the options, or None of these if not listed.'
  },
  {
    id: 'aptitude_abstract',
    partNum: '4C',
    category: 'aptitude',
    subtest: 'abstract',
    title: 'Abstract Reasoning',
    subtitle: 'DAT - Visual Diagrammatic Series',
    badge: '20 Questions (Images)',
    duration: '15 min',
    description: 'Evaluates fluid non-verbal reasoning and logical induction using geometric and rotating figure patterns.',
    totalQuestions: aptitudeQuestions.abstract.length,
    instructions: 'Examine the 4 problem figures in sequence. Select which answer figure (A, B, C, D, or E) logically comes next.'
  },
  {
    id: 'aptitude_spatial',
    partNum: '4D',
    category: 'aptitude',
    subtest: 'spatial',
    title: 'Spatial Relations',
    subtitle: 'DAT - 2D Unfolded to 3D Folded Shapes',
    badge: '25 Questions (Images)',
    duration: '15 min',
    description: 'Measures spatial visualization and mental manipulation of geometric planes from unfolded patterns to 3D shapes.',
    totalQuestions: aptitudeQuestions.spatial.length,
    instructions: 'Look at the unfolded 2D pattern on the left. Determine which folded 3D figure can be made from it.'
  },
  {
    id: 'aptitude_mechanical',
    partNum: '4E',
    category: 'aptitude',
    subtest: 'mechanical',
    title: 'Mechanical Reasoning',
    subtitle: 'DAT - Physics & Mechanics in Practice',
    badge: '30 Questions (Drawings)',
    duration: '20 min',
    description: 'Tests comprehension of practical physical forces, gears, pulleys, levers, fluid pressure, and balance.',
    totalQuestions: aptitudeQuestions.mechanical.length,
    instructions: 'Read each question and study the technical drawing. Choose the best answer (A, B, or C).'
  }
];
