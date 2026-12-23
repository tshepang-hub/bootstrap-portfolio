import { projects } from "./projects";
import { skills } from "./skills";

export const profile = {
  name: "Tshepang Baloyi",
  firstName: "Tshepang",
  initials: "TB",
  role: "Full Stack Developer",
  roles: [
    "Full Stack Developer",
    "UI/UX Enthusiast",
    "Problem Solver",
    "Creative Thinker",
  ],
  location: "South Africa",
  email: "Tshepangbaloyi26@gmail.com",
  phone: "+27 81 454 9483",
  phoneHref: "tel:+27814549483",
  github: "https://github.com/tshepang-hub",
  linkedin: "https://www.linkedin.com/in/tshepang-baloyi-95487b324/",
  availability: "Available for new opportunities",
  yearsExperience: "2+",
  projectsCompleted: "19+",
  tagline:
    "Full Stack Developer passionate about creating innovative digital experiences with modern web technologies and clean, efficient code.",
  about: [
    "Driven by a deep curiosity for technology, I am passionate about leveraging code to solve real-world problems and create innovative digital experiences. I enjoy exploring new programming languages, developing dynamic web applications, and continuously refining my skills.",
    "With a focus on clean, efficient code and user-centric design, I am committed to turning complex ideas into functional, impactful solutions that make a difference.",
  ],
  connectBlurb:
    "I'm always open to discussing new opportunities, creative ideas, or potential collaborations. Whether you have a project in mind or just want to say hello, feel free to reach out!",
} as const;

export const suggestedQuestions = [
  "What does Tshepang build?",
  "Tell me about HealthSpace",
  "Is he available?",
  "How can I contact him?",
] as const;

export function buildAssistantKnowledge(): string {
  const skillList = skills.map((skill) => skill.name).join(", ");
  const projectBlocks = projects
    .map((project) => {
      const links = [
        project.liveUrl ? `Live: ${project.liveUrl}` : null,
        project.githubUrl ? `GitHub: ${project.githubUrl}` : null,
        project.secondaryGithubUrl
          ? `${project.secondaryGithubUrl.label}: ${project.secondaryGithubUrl.url}`
          : null,
        !project.liveUrl && !project.githubUrl ? "Private / client project" : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return [
        `Project: ${project.title}`,
        `Summary: ${project.description}`,
        `Problem it solves: ${project.problem}`,
        `How it solves it: ${project.solution}`,
        `More detail: ${project.details}`,
        `Technologies: ${project.technologies.join(", ")}`,
        `Links: ${links}`,
        project.priority ? "Status: Latest project" : project.featured ? "Status: Featured" : "Status: Additional project",
      ].join("\n");
    })
    .join("\n\n");

  return [
    `Name: ${profile.name}`,
    `Role: ${profile.role}`,
    `Also describes himself as: ${profile.roles.join(", ")}`,
    `Location: ${profile.location}`,
    `Availability: ${profile.availability}`,
    `Experience: ${profile.yearsExperience} years`,
    `Projects completed: ${profile.projectsCompleted}`,
    `Email: ${profile.email}`,
    `Phone: ${profile.phone}`,
    `GitHub: ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
    `Tagline: ${profile.tagline}`,
    `About:\n${profile.about.join("\n")}`,
    `Skills: ${skillList}`,
    `Projects:\n${projectBlocks}`,
  ].join("\n\n");
}
