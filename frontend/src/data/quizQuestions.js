export const quizQuestions = [
  {
    id: 1,
    question: 'Which organelle undergoes translation by binding mRNA and aminoacyl-tRNAs during protein synthesis?',
    choices: ['Nucleus', 'Ribosome', 'Golgi complex', 'Lysosome'],
    correctAnswer: 'Ribosome',
    explanation: 'Ribosomes read mRNA codons and assemble amino acids supplied by aminoacyl-tRNAs during translation.'
  },
  {
    id: 2,
    question: 'Which light-dependent photosynthetic complex initiates water photolysis to release protons and oxygen?',
    choices: ['Photosystem II (P680)', 'Photosystem I (P700)', 'ATP Synthase', 'RuBisCO'],
    correctAnswer: 'Photosystem II (P680)',
    explanation: 'Photosystem II oxidizes water via photolysis, generating electrons to replenish P680 and releasing oxygen.'
  },
  {
    id: 3,
    question: 'What is the molecular geometry and hybridization of the oxygen atom in water (H2O)?',
    choices: ['Linear, sp', 'Trigonal planar, sp2', 'Bent / V-shaped, sp3', 'Tetrahedral, dsp2'],
    correctAnswer: 'Bent / V-shaped, sp3',
    explanation: 'Oxygen in H2O is sp3 hybridized with two bonding pairs and two lone pairs, resulting in a bent shape (~104.5°).'
  },
  {
    id: 4,
    question: 'Which inner mitochondrial membrane enzyme harvests the proton motive force to synthesize ATP?',
    choices: ['NADH dehydrogenase', 'Cytochrome c oxidase', 'F1F0 ATP Synthase', 'Succinate dehydrogenase'],
    correctAnswer: 'F1F0 ATP Synthase',
    explanation: 'Protons flow down their electrochemical gradient through the F0 rotor subunit, driving ATP synthesis at the F1 headpiece.'
  },
  {
    id: 5,
    question: 'What iron-containing tetrameric protein exhibits positive cooperativity when binding oxygen in erythrocytes?',
    choices: ['Myoglobin', 'Hemoglobin', 'Hemocyanin', 'Cytochrome p450'],
    correctAnswer: 'Hemoglobin',
    explanation: 'Hemoglobin is a tetramer whose four subunits display allosteric cooperativity, shifting from T to R state as oxygen binds.'
  },
  {
    id: 6,
    question: 'In competitive enzyme inhibition, how are Vmax and Km affected by increasing inhibitor concentrations?',
    choices: [
      'Vmax remains unchanged; Km increases',
      'Vmax decreases; Km remains unchanged',
      'Both Vmax and Km decrease proportionally',
      'Both Vmax and Km increase'
    ],
    correctAnswer: 'Vmax remains unchanged; Km increases',
    explanation: 'Competitive inhibitors compete for the active site; high substrate concentrations can overcome inhibition (Vmax intact), but apparent Km increases.'
  },
  {
    id: 7,
    question: 'What process converts glucose into pyruvate while producing a net gain of 2 ATP and 2 NADH in the cytoplasm?',
    choices: ['Gluconeogenesis', 'Glycolysis', 'Beta-oxidation', 'Pentose Phosphate Pathway'],
    correctAnswer: 'Glycolysis',
    explanation: 'Glycolysis breaks down 1 glucose molecule into 2 pyruvate molecules yielding net 2 ATP and 2 NADH.'
  },
  {
    id: 8,
    question: 'Which law of thermodynamics states that the total entropy of an isolated system can never decrease over time?',
    choices: ['Zeroth Law', 'First Law', 'Second Law', 'Third Law'],
    correctAnswer: 'Second Law',
    explanation: 'The Second Law dictates that natural processes increase the overall entropy (disorder) of the universe.'
  },
  {
    id: 9,
    question: 'What type of chemical bond connects adjacent nucleotides along a single strand of DNA or RNA?',
    choices: ['Hydrogen bond', '3\'-5\' Phosphodiester bond', 'Glycosidic linkage', 'Peptide bond'],
    correctAnswer: '3\'-5\' Phosphodiester bond',
    explanation: 'Phosphodiester bonds link the 3\' hydroxyl group of one sugar to the 5\' phosphate group of the next.'
  },
  {
    id: 10,
    question: 'In computer science, what is the tightest upper bound time complexity for searching a balanced Binary Search Tree?',
    choices: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctAnswer: 'O(log n)',
    explanation: 'A balanced BST halves the search space at each comparison step, giving logarithmic O(log n) performance.'
  },
  {
    id: 11,
    question: 'Which phase of mitosis involves sister chromatids separating and moving toward opposite spindle poles?',
    choices: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    correctAnswer: 'Anaphase',
    explanation: 'During anaphase, cohesin cleavage allows kinetochore microtubules to pull sister chromatids apart.'
  },
  {
    id: 12,
    question: 'What central dogma process transcribes single-stranded mRNA from a DNA template strand using RNA Polymerase?',
    choices: ['Replication', 'Transcription', 'Translation', 'Reverse Transcription'],
    correctAnswer: 'Transcription',
    explanation: 'RNA Polymerase reads the 3\' to 5\' DNA template to synthesize mRNA in the 5\' to 3\' direction.'
  },
  {
    id: 13,
    question: 'Which signal transduction second messenger is generated from PIP2 by Phospholipase C (PLC)?',
    choices: ['cAMP', 'IP3 and DAG', 'cGMP', 'Nitric Oxide'],
    correctAnswer: 'IP3 and DAG',
    explanation: 'PLC cleaves membrane PIP2 into Inositol trisphosphate (IP3), which releases ER calcium, and Diacylglycerol (DAG), which activates PKC.'
  },
  {
    id: 14,
    question: 'What is the dominant intermolecular force responsible for the high boiling point and surface tension of water?',
    choices: ['London dispersion forces', 'Dipole-induced dipole forces', 'Hydrogen bonding', 'Covalent lattice force'],
    correctAnswer: 'Hydrogen bonding',
    explanation: 'Strong hydrogen bonds between highly polar O-H bonds create strong cohesive forces and elevated boiling points.'
  },
  {
    id: 15,
    question: 'What is the primary role of tRNA during translation in the ribosome?',
    choices: ['Carrying genetic codes from nucleus', 'Delivering specific amino acids to codon sites', 'Splicing pre-mRNA introns', 'Catalyzing peptide bond degradation'],
    correctAnswer: 'Delivering specific amino acids to codon sites',
    explanation: 'tRNA molecules contain anticodons that match mRNA codons to deliver corresponding amino acids.'
  },
  {
    id: 16,
    question: 'Which cell junction type forms an impermeable barrier preventing fluid leakage between adjacent epithelial cells?',
    choices: ['Desmosomes', 'Gap junctions', 'Tight junctions (zonula occludens)', 'Plasmodesmata'],
    correctAnswer: 'Tight junctions (zonula occludens)',
    explanation: 'Tight junctions seal intercellular space to prevent paracellular solute and fluid transport.'
  },
  {
    id: 17,
    question: 'What functional group is characteristic of carboxylic acids?',
    choices: ['-OH', '-CHO', '-COOH', '-CO-'],
    correctAnswer: '-COOH',
    explanation: 'Carboxylic acids contain a carbonyl group (-C=O) bound to a hydroxyl group (-OH), written as -COOH.'
  },
  {
    id: 18,
    question: 'In genetics, what term describes a single gene influencing multiple seemingly unrelated phenotypic traits?',
    choices: ['Epistasis', 'Pleiotropy', 'Codominance', 'Incomplete dominance'],
    correctAnswer: 'Pleiotropy',
    explanation: 'Pleiotropy occurs when a single genetic mutation alters multiple physiological systems simultaneously.'
  },
  {
    id: 19,
    question: 'Which thermodynamic state function represents heat content absorbed or released at constant pressure?',
    choices: ['Entropy (S)', 'Enthalpy (H)', 'Gibbs Free Energy (G)', 'Internal Energy (U)'],
    correctAnswer: 'Enthalpy (H)',
    explanation: 'Enthalpy (H = U + PV) measures total heat energy exchanged under constant pressure conditions.'
  },
  {
    id: 20,
    question: 'What evolutionary mechanism changes allele frequencies in small populations due purely to random chance?',
    choices: ['Natural Selection', 'Genetic Drift', 'Gene Flow', 'Adaptive Radiation'],
    correctAnswer: 'Genetic Drift',
    explanation: 'Genetic drift causes random fluctuations in allele frequencies, having pronounced effects in small isolated populations.'
  }
]
