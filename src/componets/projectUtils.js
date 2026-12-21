import { MediaUrl } from "..";

export function resolveProjectImg(src) {
  if (!src) return "";
  return src.startsWith("http://") || src.startsWith("https://")
    ? src
    : MediaUrl + src;
}

export function parseSkills(skills) {
  if (!skills) return [];
  if (Array.isArray(skills)) {
    return skills.map((s) => String(s).trim()).filter(Boolean);
  }
  return String(skills)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function extractYear(doneOn) {
  if (!doneOn) return "";
  const match = String(doneOn).match(/\b(20\d{2}|19\d{2})\b/);
  return match ? match[1] : String(doneOn).trim();
}

const BUCKET_RULES = [
  {
    label: "AI / LLM",
    pattern: /\b(ai|llm|rag|gpt|openai|langchain|agent|ml|machine learning|chatbot|nlp|gemini)\b/i,
  },
  {
    label: "Mobile",
    pattern: /\b(mobile|flutter|dart|android|ios|react native|apk)\b/i,
  },
  {
    label: "Backend / API",
    pattern: /\b(backend|api|rest|fastapi|django|flask|drf|microservice|socket|bot|cli|script|automation)\b/i,
  },
  {
    label: "Web / Full Stack",
    pattern: /\b(web|full[\s-]?stack|frontend|react|next|portal|dashboard|saas|website|landing|portfolio|ecommerce|cms)\b/i,
  },
];

export function getProjectBuckets(project) {
  const haystack = [project.projectType, project.skills, project.name, project.summary]
    .filter(Boolean)
    .join(" ");

  const matched = BUCKET_RULES.filter((rule) => rule.pattern.test(haystack)).map(
    (rule) => rule.label
  );

  return matched.length > 0 ? matched : ["Other"];
}

export function getProjectCategories(projects) {
  const counts = new Map();
  let caseStudyCount = 0;

  projects.forEach((project) => {
    if (project.has_case_study) caseStudyCount += 1;
    getProjectBuckets(project).forEach((bucket) => {
      counts.set(bucket, (counts.get(bucket) || 0) + 1);
    });
  });

  const categories = [{ label: "All", count: projects.length }];
  if (caseStudyCount > 0) {
    categories.push({ label: "Case Studies", count: caseStudyCount });
  }

  BUCKET_RULES.forEach((rule) => {
    const count = counts.get(rule.label);
    if (count > 0) categories.push({ label: rule.label, count });
  });

  const otherCount = counts.get("Other");
  if (otherCount > 0) {
    categories.push({ label: "Other", count: otherCount });
  }

  return categories;
}

export function filterProjects(projects, query, category, sortBy = "default") {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    if (category === "Case Studies" && !project.has_case_study) return false;
    if (
      category !== "All" &&
      category !== "Case Studies" &&
      !getProjectBuckets(project).includes(category)
    ) {
      return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      project.name,
      project.summary,
      project.skills,
      project.projectType,
      project.doneOn,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  if (sortBy === "newest") {
    return [...filtered].sort((a, b) => {
      const ya = Number(extractYear(a.doneOn)) || 0;
      const yb = Number(extractYear(b.doneOn)) || 0;
      return yb - ya;
    });
  }

  if (sortBy === "az") {
    return [...filtered].sort((a, b) =>
      String(a.name || "").localeCompare(String(b.name || ""))
    );
  }

  if (sortBy === "case-study") {
    return [...filtered].sort(
      (a, b) => Number(Boolean(b.has_case_study)) - Number(Boolean(a.has_case_study))
    );
  }

  return filtered;
}

export function pickRelatedProjects(projects, currentProject, limit = 2) {
  if (!currentProject) return [];
  const currentSkills = new Set(
    parseSkills(currentProject.skills).map((s) => s.toLowerCase())
  );
  const currentType = String(currentProject.projectType || "").toLowerCase();

  return projects
    .filter((p) => p.slug !== currentProject.slug)
    .map((candidate) => {
      let score = 0;
      if (
        currentType &&
        String(candidate.projectType || "").toLowerCase() === currentType
      ) {
        score += 3;
      }
      parseSkills(candidate.skills).forEach((skill) => {
        if (currentSkills.has(skill.toLowerCase())) score += 1;
      });
      if (candidate.has_case_study) score += 0.5;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}
