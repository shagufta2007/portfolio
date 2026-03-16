export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech_stack: string;
  live_demo: string;
  github_link: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}
