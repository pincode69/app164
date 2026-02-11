import { Article } from "./types";

export const articleLittleImg: Record<number, any> = {
    1: require('@/assets/images/articles/120/1.png'),
    2: require('@/assets/images/articles/120/2.png'),
    3: require('@/assets/images/articles/120/3.png'),
    4: require('@/assets/images/articles/120/4.png'),
    5: require('@/assets/images/articles/120/5.png'),
    6: require('@/assets/images/articles/120/6.png'),
};

export const articleImg: Record<number, any> = {
    1: require('@/assets/images/articles/450/1.png'),
    2: require('@/assets/images/articles/450/2.png'),
    3: require('@/assets/images/articles/450/3.png'),
    4: require('@/assets/images/articles/450/4.png'),
    5: require('@/assets/images/articles/450/5.png'),
    6: require('@/assets/images/articles/450/6.png'),
};

export const articles: Article[] = [
  {
    id: 1,
    title: "How to Stay Motivated Every Day",
    img: 1,
    shortdesc: "Motivation isn’t constant, but it can be nurtured. Learn how to stay focused and energized daily.",
    descID: 1,
    date: '16 Jun, 2025'
  },
  {
    id: 2,
    title: "Setting Goals That Actually Work",
    img: 2,
    shortdesc: "Vague goals often lead to vague results. Here's how to set goals that truly push you forward.",
    descID: 2,
    date: '25 Aug, 2025'
  },
  {
    id: 3,
    title: "The Power of a To-Do List",
    img: 3,
    shortdesc: "A simple list can dramatically boost your productivity. It keeps your day clear, structured, and stress-free.",
    descID: 3,
    date: '22 Aug, 2025'
  },
  {
    id: 4,
    title: "Write It Down: The Benefits of Note-Taking",
    img: 4,
    shortdesc: "Taking notes isn’t just for students. It helps you remember, focus, and organize your thoughts effectively.",
    descID: 4,
    date: '12 Aug, 2025'
  },
  {
    id: 5,
    title: "Your Goals, Broken Into Action",
    img: 5,
    shortdesc: "Big dreams need small steps. Here's how to break down your goals into daily, doable actions.",
    descID: 5,
    date: '28 Aug, 2025'
  },
  {
    id: 6,
    title: "Why You Should Review Your Lists",
    img: 6,
    shortdesc: "Reviewing your lists helps you learn from the past and prepare better for the future. It's a powerful habit.",
    descID: 6,
    date: '4 Sep, 2025'
  },
];

export const descArticles = [
  {
    id: 1,
    content: [
      {
        subtitle: "",
        text: "Staying motivated isn’t about waiting for inspiration — it’s about creating systems that keep you going. Start by identifying why your goal matters to you personally. Surround yourself with visual reminders and encouraging environments. Progress, even small, reinforces motivation. Don’t forget to rest and recharge — burnout kills consistency. Motivation is built, not found.",
      },
      {
        subtitle: "Make motivation a habit",
        text: "Instead of relying on bursts of energy, build small routines that support your goals. Something as simple as a morning checklist or journaling your intentions can make a big difference. These habits keep you grounded even on days when your drive is low. You don’t have to feel motivated to act — sometimes, action comes first.",
      },
    ],
  },
  {
    id: 2,
    content: [
      {
        subtitle: "Clarity is key",
        text: "Effective goals are specific, measurable, and realistic. Instead of saying 'I want to be healthy,' define what that means — like 'exercise 3 times a week' or 'drink 2 liters of water daily.' The more detailed your goal, the more likely you are to act on it. Writing it down makes it real. Revisit and adjust your goals regularly as you grow.",
      },
      {
        subtitle: "",
        text: "Goals should be inspiring, but not overwhelming. If a goal feels too big, break it into smaller milestones. Each step achieved builds confidence and brings you closer to your larger vision. And don’t forget to reflect on your progress — it helps you stay aligned and motivated. Growth happens one step at a time.",
      },
    ],
  },
  {
    id: 3,
    content: [
      {
        subtitle: "",
        text: "To-do lists are more than task trackers — they are brain declutterers. When everything’s written down, you can focus on action rather than memory. Prioritize your list so the most important tasks come first. Keep it simple and realistic; a long, overwhelming list does more harm than good. Checking things off gives you a real sense of progress and accomplishment.",
      },
      {
        subtitle: "Use lists to guide your day",
        text: "A list helps create structure and keeps you from drifting. It gives you a clear plan of attack, especially when things get chaotic. Try reviewing your list each morning or evening, and adjust as needed. You’ll feel more in control, more focused, and less stressed. It’s a small habit that brings big results.",
      },
    ],
  },
  {
    id: 4,
    content: [
      {
        subtitle: "A habit worth building",
        text: "Note-taking is a powerful way to clarify thoughts and retain information. Whether you’re jotting ideas, tracking habits, or writing reflections — you’re creating a personal knowledge base. Notes help you focus, remember, and revisit ideas later. They're especially useful when working toward goals or learning new skills. Over time, you’ll be surprised how much you’ve captured.",
      },
      {
        subtitle: "",
        text: "You don’t need a perfect system — just start. Use bullet points, voice memos, sketches — whatever works for you. The goal is to get ideas out of your head and into a place where they can grow. Your notes can become the seeds of your next project, decision, or insight. It’s not about writing more — it’s about thinking better.",
      },
    ],
  },
  {
    id: 5,
    content: [
      {
        subtitle: "",
        text: "Breaking down big goals into actionable steps makes them less intimidating. Think of each small task as a building block. Instead of planning to 'launch a business', start with 'research the market', 'choose a name', and 'create a simple website'. Daily action builds long-term success. Small wins build confidence and keep your momentum going.",
      },
      {
        subtitle: "Action creates clarity",
        text: "Sometimes you don’t know the exact path forward — and that’s okay. The key is to take the next step, even if it's small. Progress reveals what needs to happen next. Don’t wait for perfect conditions — they rarely come. Start where you are, with what you have.",
      },
    ],
  },
  {
    id: 6,
    content: [
      {
        subtitle: "Reflection leads to growth",
        text: "Regularly reviewing your lists helps you understand what’s working — and what’s not. If a task keeps getting postponed, ask yourself why. Maybe it’s not important, or maybe it needs to be broken into smaller steps. Looking back also helps you see how far you’ve come. Celebrate progress, learn from delays, and plan better moving forward.",
      },
      {
        subtitle: "",
        text: "Reviewing your to-dos isn’t about perfection — it’s about awareness. It reminds you of your priorities and clears out tasks that no longer serve you. Set a time weekly to check in on your list. It’s a quick, powerful practice to stay focused and flexible. You’ll make better choices with clearer direction.",
      },
    ],
  },
];

