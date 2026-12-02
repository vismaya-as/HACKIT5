
import React from 'react';

export interface ProblemStatement {
  id: string;
  title: string;
  domain: string;
  difficulty: string;
  description: string;
}

const problemStatements: ProblemStatement[] = [
  {
    id: 'PS01',
    title: 'Smart Campus Navigation',
    domain: 'Web Development',
    difficulty: 'Beginner',
    description:
      'Build a platform that helps students navigate campus buildings, find classrooms and locate important facilities.',
  },
  {
    id: 'PS02',
    title: 'Digital Health Assistant',
    domain: 'AI / App Development',
    difficulty: 'Intermediate',
    description:
      'Create a system that helps users organise appointments, access verified health information and manage reminders.',
  },
  {
    id: 'PS03',
    title: 'Waste Management Tracker',
    domain: 'IoT / Web Development',
    difficulty: 'Intermediate',
    description:
      'Develop a solution to report waste collection issues, track requests and encourage responsible waste disposal.',
  },
  {
    id: 'PS04',
    title: 'Personalised Learning Platform',
    domain: 'AI / EdTech',
    difficulty: 'Advanced',
    description:
      'Design a learning platform that recommends resources based on a student’s progress and interests.',
  },
  {
    id: 'PS05',
    title: 'Phishing Awareness Simulator',
    domain: 'Cybersecurity',
    difficulty: 'Advanced',
    description:
      'Build an educational tool that teaches users to recognise suspicious messages and understand online security risks.',
  },
  {
    id: 'PS06',
    title: 'Build for Tomorrow',
    domain: 'Open Innovation',
    difficulty: 'Open',
    description:
      'Identify a real-world problem and develop an innovative technology-based solution.',
  },
];

interface ProblemStatementsArenaProps {
  selectedProblem: ProblemStatement | null;
  onSelect: (problem: ProblemStatement) => void;
  onContinue: () => void;
}

export const ProblemStatementsArena: React.FC<
  ProblemStatementsArenaProps
> = ({ selectedProblem, onSelect, onContinue }) => {
  return (
    <section
      id="problem-statements"
      className="relative bg-[#080605] text-[#F2ECE1] px-5 sm:px-8 py-20 sm:py-28 border-b-2 border-[#E5A93C]/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
            HACKIT 5.0 · THE CHALLENGE BEGINS
          </p>

          <h2 className="font-cinema-serif text-4xl sm:text-6xl uppercase tracking-wide">
            Problem Statements Arena
          </h2>

          <p className="font-typewriter text-xs sm:text-sm text-[#F2ECE1]/60 mt-5">
            EXPLORE. SELECT. INNOVATE.
          </p>

          <p className="text-sm sm:text-base text-[#F2ECE1]/70 mt-4 max-w-2xl mx-auto">
            Choose a challenge that inspires you. Select one problem statement
            to continue to registration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problemStatements.map((problem) => {
            const isSelected = selectedProblem?.id === problem.id;

            return (
              <article
                key={problem.id}
                className={`border p-6 flex flex-col transition-all duration-300 ${
                  isSelected
                    ? 'border-[#E5A93C] bg-[#E5A93C]/10 shadow-[0_0_25px_rgba(229,169,60,0.12)]'
                    : 'border-[#E5A93C]/25 bg-[#110D09] hover:border-[#E5A93C]/70'
                }`}
              >
                <div className="flex justify-between items-center gap-3 mb-5">
                  <span className="font-typewriter text-xs tracking-widest text-[#E5A93C]">
                    {problem.id}
                  </span>

                  <span className="font-typewriter text-[10px] uppercase tracking-wider text-[#F2ECE1]/60 border border-[#F2ECE1]/20 px-2 py-1">
                    {problem.difficulty}
                  </span>
                </div>

                <h3 className="font-cinema-serif text-xl sm:text-2xl uppercase mb-3">
                  {problem.title}
                </h3>

                <p className="font-typewriter text-[10px] uppercase tracking-widest text-[#E5A93C] mb-4">
                  {problem.domain}
                </p>

                <p className="text-sm leading-relaxed text-[#F2ECE1]/65 flex-grow">
                  {problem.description}
                </p>

                <button
                  type="button"
                  onClick={() => onSelect(problem)}
                  className={`mt-7 w-full border px-4 py-3 font-typewriter text-xs tracking-widest uppercase transition-all ${
                    isSelected
                      ? 'border-[#E5A93C] bg-[#E5A93C] text-[#080605]'
                      : 'border-[#E5A93C]/50 text-[#E5A93C] hover:bg-[#E5A93C]/10'
                  }`}
                >
                  {isSelected ? 'Selected ✓' : 'Select Challenge'}
                </button>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-14">
          {selectedProblem && (
            <p className="font-typewriter text-xs text-[#E5A93C] mb-5">
              SELECTED: {selectedProblem.id} · {selectedProblem.title}
            </p>
          )}

          <button
            type="button"
            disabled={!selectedProblem}
            onClick={onContinue}
            className="border-2 border-[#E5A93C] px-8 py-4 font-typewriter text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E5A93C] transition-all hover:bg-[#E5A93C] hover:text-[#080605] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Proceed to Registration →
          </button>
        </div>

        <p className="text-center font-typewriter text-[10px] text-[#F2ECE1]/35 mt-8">
          DEMONSTRATION PROBLEM STATEMENTS · SUBJECT TO OFFICIAL UPDATES
        </p>
      </div>
    </section>
  );
};
