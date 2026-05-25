// Extended prose passage library for typing practice
// Spans 100-1000+ characters across multiple categories

export interface ProsePassage {
  id: string;
  title: string;
  author: string;
  text: string;
  category: string;
  charCount: number;
}

// === SHORT PASSAGES (100-200 chars) ===
const SHORT_PASSAGES: ProsePassage[] = [
  {
    id: "short-keyboard-history",
    title: "Keyboard Evolution",
    author: "Tech History",
    category: "history",
    text: "The QWERTY layout was designed in the eighteen seventies to prevent mechanical typewriter jams by separating commonly paired letters.",
    charCount: 0,
  },
  {
    id: "short-typing-speed",
    title: "Speed Records",
    author: "Performance Metrics",
    category: "reference",
    text: "Professional typists can exceed two hundred words per minute on specialized keyboards. The world record for typing speed is over two hundred thirty words per minute.",
    charCount: 0,
  },
  {
    id: "short-ergonomics",
    title: "Ergonomic Typing",
    author: "Health Guide",
    category: "wellness",
    text: "Proper typing posture includes keeping wrists straight, elbows at ninety degrees, and feet flat on the floor. Regular breaks prevent repetitive strain.",
    charCount: 0,
  },
  {
    id: "short-mechanical",
    title: "Mechanical Switches",
    author: "Hardware Review",
    category: "technology",
    text: "Mechanical keyboard switches use physical mechanisms to register keypresses, providing tactile feedback and longer lifespan than membrane keyboards.",
    charCount: 0,
  },
  {
    id: "short-touch-typing",
    title: "Touch Typing",
    author: "Skill Development",
    category: "education",
    text: "Touch typing involves using muscle memory to locate keys without visual confirmation, significantly increasing typing speed and accuracy.",
    charCount: 0,
  },
  {
    id: "short-binary",
    title: "Binary Numbers",
    author: "Computer Basics",
    category: "computer-science",
    text: "Binary is a base-two number system using only zeros and ones. Each digit represents a power of two, enabling efficient data representation.",
    charCount: 0,
  },
  {
    id: "short-photosynthesis",
    title: "Photosynthesis",
    author: "Biology Brief",
    category: "biology",
    text: "Plants convert sunlight into chemical energy through photosynthesis, producing oxygen as a byproduct and forming the base of most food chains.",
    charCount: 0,
  },
  {
    id: "short-gravity",
    title: "Gravitational Force",
    author: "Physics Primer",
    category: "physics",
    text: "Gravity attracts objects with mass toward each other. Its strength depends on mass and distance, following an inverse square relationship.",
    charCount: 0,
  },
];

// === MEDIUM PASSAGES (200-400 chars) ===
const MEDIUM_PASSAGES: ProsePassage[] = [
  {
    id: "orwell-1984",
    title: "Nineteen Eighty-Four",
    author: "George Orwell",
    category: "dystopian",
    text: "It was a bright cold day in April, and the clocks were striking thirteen. Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him.",
    charCount: 0,
  },
  {
    id: "hemingway-sun",
    title: "The Sun Also Rises",
    author: "Ernest Hemingway",
    category: "literary",
    text: "Robert Cohn was once middleweight boxing champion of Princeton. Do not think that I am very much impressed by that as a boxing title, but it meant a lot to Cohn. He cared nothing for boxing, in fact he disliked it, but he learned it painfully and thoroughly to counteract the feeling of inferiority and shyness he had felt on being treated as a Jew at Princeton.",
    charCount: 0,
  },
  {
    id: "kafka-metamorphosis",
    title: "The Metamorphosis",
    author: "Franz Kafka",
    category: "existential",
    text: "One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment.",
    charCount: 0,
  },
  {
    id: "algo-complexity",
    title: "Algorithm Complexity",
    author: "Computer Science",
    category: "technical",
    text: "The time complexity of an algorithm quantifies the amount of time taken by an algorithm to run as a function of the length of the input. Big O notation is used to classify algorithms according to how their running time or space requirements grow as the input size grows. Understanding complexity helps developers choose appropriate algorithms for different scenarios.",
    charCount: 0,
  },
  {
    id: "quantum-basics",
    title: "Quantum Mechanics",
    author: "Physics Foundation",
    category: "science",
    text: "In quantum mechanics, a physical system exists partly in all its particular theoretically possible states simultaneously. The measurement of properties determines the actual state. Before measurement, the particle exists in a superposition of all possible states described by its wave function. This phenomenon has been experimentally verified countless times.",
    charCount: 0,
  },
  {
    id: "melville-moby",
    title: "Moby-Dick",
    author: "Herman Melville",
    category: "classic-literature",
    text: "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.",
    charCount: 0,
  },
  {
    id: "austen-pride",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "romance",
    text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
    charCount: 0,
  },
];

// === LONG PASSAGES (400-700 chars) ===
const LONG_PASSAGES: ProsePassage[] = [
  {
    id: "lovecraft-call",
    title: "The Call of Cthulhu",
    author: "H.P. Lovecraft",
    category: "horror",
    text: "The most merciful thing in the world, I think, is the inability of the human mind to correlate all its contents. We live on a placid island of ignorance in the midst of black seas of infinity, and it was not meant that we should voyage far. The sciences, each straining in its own direction, have hitherto harmed us little; but some day the piecing together of dissociated knowledge will open up such terrifying vistas of reality, and of our frightful position therein, that we shall either go mad from the revelation or flee from the deadly light into the peace and safety of a new dark age.",
    charCount: 0,
  },
  {
    id: "wilde-dorian",
    title: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    category: "philosophical",
    text: "The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn. From the corner of the divan of Persian saddle-bags on which he was lying, smoking, as was his custom, innumerable cigarettes, Lord Henry Wotton could just catch the gleam of the honey-sweet and honey-coloured blossoms of a laburnum, whose tremulous branches seemed hardly able to bear the burden of a beauty so flamelike as theirs.",
    charCount: 0,
  },
  {
    id: "dickens-tale",
    title: "A Tale of Two Cities",
    author: "Charles Dickens",
    category: "classic-literature",
    text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us, we were all going direct to Heaven, we were all going direct the other way—in short, the period was so far like the present period, that some of its noisiest authorities insisted on its being received, for good or for evil, in the superlative degree of comparison only.",
    charCount: 0,
  },
  {
    id: "neural-networks",
    title: "Neural Network Architecture",
    author: "Machine Learning",
    category: "technical",
    text: "Artificial neural networks consist of interconnected nodes organized in layers. Each connection between nodes has an associated weight that adjusts as learning proceeds. The network learns by adjusting these weights through backpropagation, minimizing the difference between predicted and actual outputs through gradient descent optimization. Hidden layers between input and output layers allow the network to learn complex patterns. Deep learning uses many hidden layers to capture hierarchical features. Activation functions introduce non-linearity, enabling networks to learn complex relationships. Common architectures include convolutional networks for image processing and recurrent networks for sequential data.",
    charCount: 0,
  },
  {
    id: "thoreau-walden",
    title: "Walden",
    author: "Henry David Thoreau",
    category: "philosophy",
    text: "I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practice resignation, unless it was quite necessary. I wanted to live deep and suck out all the marrow of life, to live so sturdily and Spartan-like as to put to rout all that was not life, to cut a broad swath and shave close, to drive life into a corner, and reduce it to its lowest terms.",
    charCount: 0,
  },
  {
    id: "internet-history",
    title: "The Early Internet",
    author: "Digital History",
    category: "technology",
    text: "The internet began as ARPANET in nineteen sixty-nine, connecting four university computers. The invention of TCP IP protocols in the nineteen seventies enabled different networks to communicate. The World Wide Web, created by Tim Berners-Lee in nineteen eighty-nine, transformed the internet from a research tool into a global information system. The introduction of web browsers in the nineteen nineties made the internet accessible to the general public, revolutionizing communication, commerce, and information sharing. Social media platforms emerged in the two thousands, fundamentally changing how people interact and share information globally.",
    charCount: 0,
  },
];

// === EXTRA LONG PASSAGES (700-1000+ chars) ===
const EXTRA_LONG_PASSAGES: ProsePassage[] = [
  {
    id: "tolstoy-anna",
    title: "Anna Karenina",
    author: "Leo Tolstoy",
    category: "classic-literature",
    text: "Happy families are all alike; every unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl, who had been a governess in their family, and she had announced to her husband that she could not go on living in the same house with him. This position of affairs had now lasted three days, and not only the husband and wife themselves, but all the members of their family and household, were painfully conscious of it. Every person in the house felt that there was no sense in their living together, and that the stray people brought together by chance in any inn had more in common with one another than they, the members of the family and household of the Oblonskys. The wife did not leave her own room, the husband had not been at home for three days. The children ran wild all over the house; the English governess quarreled with the housekeeper, and wrote to a friend asking her to look out for a new situation for her; the man-cook had walked off the day before just at dinner time; the kitchen-maid, and the coachman had given warning.",
    charCount: 0,
  },
  {
    id: "climate-systems",
    title: "Earth's Climate Dynamics",
    author: "Climate Science",
    category: "environmental",
    text: "Earth's climate system is an incredibly complex interplay of atmosphere, oceans, land surfaces, ice masses, and living organisms. Solar radiation is the primary energy source driving climate. The atmosphere absorbs some of this radiation and reflects some back to space. Greenhouse gases like carbon dioxide and water vapor trap heat in the atmosphere through the greenhouse effect, which is essential for maintaining Earth's temperature at levels suitable for life. Ocean currents redistribute heat around the globe, moderating temperatures and influencing weather patterns. The thermohaline circulation, driven by differences in water temperature and salinity, moves water through the world's oceans over centuries. Ice and snow reflect sunlight back to space, creating a cooling effect. As ice melts due to warming, less sunlight is reflected, leading to further warming in a feedback loop. The biosphere affects climate through photosynthesis, which removes carbon dioxide from the atmosphere, and through changes in land surface properties. Human activities have significantly altered the climate system by adding greenhouse gases to the atmosphere through fossil fuel combustion and land use changes.",
    charCount: 0,
  },
  {
    id: "cryptography-deep",
    title: "Modern Cryptographic Systems",
    author: "Security Foundations",
    category: "technical",
    text: "Modern cryptography relies on mathematical problems that are computationally difficult to solve. Public key cryptography uses asymmetric key pairs where the public key encrypts messages that only the corresponding private key can decrypt. This enables secure communication without sharing secret keys beforehand. The RSA algorithm bases its security on the difficulty of factoring large prime numbers. Elliptic curve cryptography offers equivalent security with smaller key sizes by exploiting the difficulty of solving the discrete logarithm problem on elliptic curves. Hash functions produce fixed-size outputs from arbitrary inputs and are designed to be collision-resistant and one-way, making them useful for digital signatures and data integrity verification. Symmetric encryption algorithms like AES use the same key for encryption and decryption, providing efficient bulk data encryption. Block ciphers encrypt fixed-size blocks of data, while stream ciphers encrypt data bit-by-bit. Modern protocols combine these primitives to provide confidentiality, integrity, and authentication. Perfect forward secrecy ensures that compromising long-term keys does not compromise past session keys. Zero-knowledge proofs allow verification of statements without revealing the underlying information.",
    charCount: 0,
  },
  {
    id: "evolution-theory",
    title: "Natural Selection Explained",
    author: "Biology Foundation",
    category: "science",
    text: "Natural selection is the fundamental mechanism of evolution, first comprehensively described by Charles Darwin in eighteen fifty-nine. The theory rests on several key observations: organisms produce more offspring than can survive, individuals within a species show variation in their traits, some variations are heritable and passed to offspring, and individuals with advantageous traits are more likely to survive and reproduce. Over many generations, advantageous traits become more common in the population while disadvantageous traits become less common. This process does not have a goal or direction; it simply reflects the differential survival and reproduction of individuals based on their inherited characteristics. Natural selection acts on existing variation and cannot create entirely new traits from nothing. Random mutations introduce new genetic variations, and natural selection then acts on these variations. The environment determines which traits are advantageous; a trait beneficial in one environment might be harmful in another. This is why organisms are adapted to their specific environments. Natural selection is not the only mechanism of evolution, but it is the only mechanism that consistently produces adaptations.",
    charCount: 0,
  },
  {
    id: "memory-cognition",
    title: "Memory and Learning",
    author: "Cognitive Neuroscience",
    category: "psychology",
    text: "Memory formation involves three stages: encoding, storage, and retrieval. During encoding, sensory information is converted into a form that can be stored in the brain. The hippocampus plays a crucial role in consolidating short-term memories into long-term storage. Memories are not stored in a single location but distributed across neural networks throughout the brain. Each time we recall a memory, we reconstruct it from these distributed components, which is why memories can change over time and why eyewitness testimony can be unreliable. Sleep is essential for memory consolidation, as the brain replays and strengthens neural connections during rest. Different types of memory involve different brain regions. Episodic memory for personal experiences relies heavily on the hippocampus and prefrontal cortex. Semantic memory for facts and concepts involves the temporal lobes. Procedural memory for skills and habits depends on the basal ganglia and cerebellum. Working memory, which holds information temporarily for manipulation, engages the prefrontal cortex. Emotional memories are particularly strong because the amygdala enhances consolidation of emotionally significant experiences. Understanding these mechanisms has practical implications for education, therapy, and treating memory disorders.",
    charCount: 0,
  },
  {
    id: "renaissance-revolution",
    title: "Renaissance Artistic Revolution",
    author: "Art History",
    category: "history",
    text: "The Renaissance marked a profound transformation in European art between the fourteenth and seventeenth centuries. Artists began to study anatomy, perspective, and light systematically, moving away from the flat, symbolic style of medieval art toward naturalistic representation. The development of linear perspective by Filippo Brunelleschi in the early fifteen hundreds revolutionized how artists depicted three-dimensional space on two-dimensional surfaces. Artists like Leonardo da Vinci combined scientific observation with artistic skill, producing works that were both technically masterful and emotionally powerful. The use of oil paint, which spread from Northern Europe, allowed for greater detail, richer colors, and more subtle gradations of light and shadow than the tempera paints previously used. Patronage from wealthy families and the Church provided artists with resources and freedom to experiment. The invention of the printing press facilitated the spread of artistic ideas and techniques across Europe. Renaissance artists elevated the status of their profession from mere craftsmen to intellectuals and creative geniuses. The period saw the emergence of the concept of individual artistic genius, with masters like Michelangelo and Raphael achieving celebrity status.",
    charCount: 0,
  },
];

// Combine all passages and calculate character counts
export const PROSE_PASSAGES: ProsePassage[] = [
  ...SHORT_PASSAGES,
  ...MEDIUM_PASSAGES,
  ...LONG_PASSAGES,
  ...EXTRA_LONG_PASSAGES,
].map((p) => ({ ...p, charCount: p.text.length }));

// Utility functions
export function getPassagesByLength(minChars: number, maxChars: number): ProsePassage[] {
  return PROSE_PASSAGES.filter((p) => p.charCount >= minChars && p.charCount <= maxChars);
}

export function getPassagesByCategory(category: string): ProsePassage[] {
  return PROSE_PASSAGES.filter((p) => p.category === category);
}

// Backward compatibility
export const PASSAGES = PROSE_PASSAGES;
