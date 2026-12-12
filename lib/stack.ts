export const stack = {
  nextjs: { name: "Next.js" },
  react: { name: "React" },
  typescript: { name: "TypeScript" },
  laravel: { name: "Laravel" },
  php: { name: "PHP" },
  postgresql: { name: "PostgreSQL" },
  tailwind: { name: "Tailwind CSS" },
  inertia: { name: "Inertia.js" },
  hosting: { name: "Hosting" },
} as const

export type StackId = keyof typeof stack
