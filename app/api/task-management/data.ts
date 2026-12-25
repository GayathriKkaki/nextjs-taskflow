export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export const tasks: Task[] = [
  {
    id: 1,
    title: "Learn React",
    completed: true,
  },
  {
    id: 2,
    title: "Learn Next.js",
    completed: false,
  },
  {
    id: 3,
    title: "Build TaskFlow",
    completed: false,
  },
];
