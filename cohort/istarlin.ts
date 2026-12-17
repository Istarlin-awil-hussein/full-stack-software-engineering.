
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Istarlin Hussein",
  location: "Dadaab, Kenya",
  goals: [
    "Learn TypeScript",
    "Become a full-stack developer",
    "Build useful software projects"
  ],
  githubUrl: "https://github.com/YOUR-USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
