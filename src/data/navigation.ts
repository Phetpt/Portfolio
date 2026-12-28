import { features } from "@/config/features";

export const navigation = [
  { id: "hero", label: "Home", enabled: features.hero },
  { id: "about", label: "About", enabled: features.about },
  { id: "projects", label: "Projects", enabled: features.projects },
  { id: "skills", label: "Skills", enabled: features.techStack },
  { id: "experience", label: "Experience", enabled: features.experience },
  { id: "adrs", label: "ADRs", enabled: features.architectureDecisionRecords },
].filter((item) => item.enabled);
