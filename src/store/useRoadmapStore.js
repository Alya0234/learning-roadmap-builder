import { create } from 'zustand';

const initialMilestones = {
  'html-css': { id: 'html-css', title: 'HTML & CSS Foundations', category: 'Core', status: 'completed', x: 60, y: 220 },
  'javascript': { id: 'javascript', title: 'Advanced JavaScript Essentials', category: 'Language', status: 'unlocked', x: 380, y: 120 },
  'git': { id: 'git', title: 'Git & Version Control', category: 'Tools', status: 'unlocked', x: 380, y: 320 },
  'react': { id: 'react', title: 'React Ecosystem Application', category: 'Frameworks', status: 'locked', x: 720, y: 220 },
};

const initialDependencies = [
  { from: 'html-css', to: 'javascript' },
  { from: 'html-css', to: 'git' },
  { from: 'javascript', to: 'react' },
  { from: 'git', to: 'react' },
];

export const useRoadmapStore = create((set) => ({
  milestones: initialMilestones,
  dependencies: initialDependencies,
  activeFilter: 'All',

  setFilter: (category) => set({ activeFilter: category }),

  addMilestone: (title, category, prerequisiteId) => set((state) => {
    const id = title.toLowerCase().trim().replace(/\s+/g, '-');
    if (state.milestones[id]) return state;

    const parent = state.milestones[prerequisiteId];
    const x = parent ? parent.x + 280 : 100;
    const y = parent ? parent.y + 100 : 150;

    const newMilestone = {
      id,
      title,
      category,
      status: prerequisiteId ? 'locked' : 'unlocked',
      x,
      y
    };

    const updatedMilestones = { ...state.milestones, [id]: newMilestone };
    const updatedDeps = [...state.dependencies];

    if (prerequisiteId) {
      updatedDeps.push({ from: prerequisiteId, to: id });
    }

    return { milestones: updatedMilestones, dependencies: updatedDeps };
  }),

  completeMilestone: (id) => set((state) => {
    const updatedMilestones = { ...state.milestones };
    if (updatedMilestones[id].status === 'locked') return state;
    
    updatedMilestones[id].status = 'completed';

    state.dependencies.forEach((dep) => {
      if (dep.from === id) {
        const targetId = dep.to;
        const prereqs = state.dependencies.filter(d => d.to === targetId).map(d => d.from);
        const allPrereqsMet = prereqs.every(pId => updatedMilestones[pId].status === 'completed');
        
        if (allPrereqsMet && updatedMilestones[targetId].status === 'locked') {
          updatedMilestones[targetId].status = 'unlocked';
        }
      }
    });

    return { milestones: updatedMilestones };
  }),
}));