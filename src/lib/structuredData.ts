import type { CaseStudy } from "@/data/caseStudies";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";
import { site } from "@/lib/site";

const url = (path: string) => `${site.url}${path}`;

const personId = `${site.url}/#person`;

const person = { "@type": "Person", "@id": personId, name: site.name, url: site.url };

/** "Home › Projects › Nexora" in search results */
function breadcrumbs(...pages: [name: string, path: string][]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ...pages].map(([name, path], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: url(path),
        })),
    };
}

export function homeData() {
    return [
        {
            ...person,
            jobTitle: site.role,
            email: `mailto:${site.email}`,
            address: { "@type": "PostalAddress", addressLocality: "Doha", addressCountry: "QA" },
            worksFor: { "@type": "Organization", name: "Badr Technology LLC", url: "https://badrgo.com/qa/" },
            knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "Python", "Web Development"],
            sameAs: [site.socials.github, site.socials.linkedin],
        },
        {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: site.url,
            name: `${site.name} — ${site.role}`,
            description: site.description,
            publisher: { "@id": personId },
            inLanguage: "en",
        },
    ];
}

export function projectData(project: Project) {
    const path = `/projects/${project.slug}`;

    return [
        {
            "@type": "CreativeWork",
            "@id": `${url(path)}#project`,
            name: project.title,
            description: project.description,
            url: url(path),
            image: url(project.image),
            genre: project.category,
            keywords: project.tech.join(", "),
            contributor: person,
            sameAs: [project.liveUrl, project.githubUrl].filter(Boolean),
        },
        breadcrumbs(["Projects", "/projects"], [project.title, path]),
    ];
}

export function serviceData(service: Service) {
    const path = `/services/${service.slug}`;

    return [
        {
            "@type": "Service",
            "@id": `${url(path)}#service`,
            name: service.title,
            serviceType: service.title,
            description: service.desc,
            url: url(path),
            provider: person,
        },
        breadcrumbs(["Services", "/services"], [service.title, path]),
    ];
}

export function caseStudyData(study: CaseStudy) {
    return [breadcrumbs(["Projects", "/projects"], [`${study.title} — Case Study`, `/case-studies/${study.slug}`])];
}
