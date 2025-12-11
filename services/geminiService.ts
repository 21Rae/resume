import { GoogleGenAI, Type } from "@google/genai";
import { PortfolioData, Certificate } from "../types";

const REAL_CERTIFICATES: Certificate[] = [
  {
    id: "hubspot-marketing",
    title: "HubSpot Marketing Hub Software",
    issuer: "HubSpot Academy",
    date: "Oct 2025",
    credentialUrl: "https://app-eu1.hubspot.com/academy/achievements/2sd3c36v/en/1/emmanuel-solomom/hubspot-marketing-hub-software",
    imageUrl: "https://logo.clearbit.com/hubspot.com"
  },
  {
    id: "forage-deloitte",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia (via Forage)",
    date: "Mar 2025",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_XajL4okzoW5xNdd8J_1741353109370_completion_certificate.pdf",
    imageUrl: "https://logo.clearbit.com/deloitte.com"
  },
  {
    id: "udemy-algo-trading",
    title: "Algorithmic Trading A-Z with Python, Machine Learning & AWS",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-a1d6fdbd-b3b8-4dd3-b17c-bff2b5703a1c/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-mysql-dev",
    title: "MySQL 5.6 Developer",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-54a3f8fa-c2fd-4665-8c8c-a0567c5a738d/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-python-automation",
    title: "Python Automation Course",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-ab49736d-280f-4ca9-b469-3412608280ad/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-python-ds-pandas",
    title: "Python Data Science with Pandas: Master 12 Advanced Projects",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-9b80d6a0-9ac0-4de3-bee1-4b1954b82ec2/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-browser-automation",
    title: "Elegant Browser Automation with Python and Selenium",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-5b0e976a-af21-45ac-85d0-81aef6afc698/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-tableau-analyst",
    title: "2025 Tableau Certified Data Analyst Training",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-c38e228e-5063-45cd-acc7-4977e8df7f43/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-sql-mysql",
    title: "SQL - MySQL for Data Analytics and Business Intelligence",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-097c7441-0ae9-4211-8309-b12705a282ce/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-deep-learning-az",
    title: "Deep Learning A-Z 2025: Neural Networks, AI & ChatGPT Prize",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-c00a25c9-f4dd-4b61-aac1-e4b16149b287/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-google-analytics",
    title: "Google Analytics for Beginners",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-b53bf841-4ca5-433a-8069-6c496b17a61f/",
    imageUrl: "https://logo.clearbit.com/google.com"
  },
  {
    id: "udemy-ml-az",
    title: "Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-a1dc60fc-7256-44c3-819e-4a30ec300144/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-100-days-python",
    title: "100 Days of Code: The Complete Python Pro Bootcamp",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-4771ad67-4253-4f9b-b2d6-b46a657b5db6/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-tableau-datascience",
    title: "Tableau A-Z: Hands-On Tableau Training for Data Science",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-e3e3afd2-f1b8-4d98-9e65-6987a259b43b/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-web-scraping",
    title: "Web Scraping in Python With BeautifulSoup and Selenium",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-e322bf58-cdd1-47b3-b934-b7414b4f4c6a/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-crypto-bot",
    title: "Cryptocurrency Trading Bot with a User Interface in Python",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-6e4bd033-b618-4e8c-bb04-5222e23c7c14/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-deep-learning-cv",
    title: "Deep Learning and Computer Vision A-Z",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-876d3bb7-e952-4cc1-bbda-9c8ccd8c92f0/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  },
  {
    id: "udemy-financial-analysis",
    title: "Python for Financial Analysis and Algorithmic Trading",
    issuer: "Udemy",
    date: "Mar 2025",
    credentialUrl: "https://www.udemy.com/certificate/UC-398dd4d9-29d6-4258-8389-391586a9e33b/",
    imageUrl: "https://logo.clearbit.com/udemy.com"
  }
];

export { REAL_CERTIFICATES };

// Helper to generate images using Gemini
async function generateGeminiImage(ai: GoogleGenAI, prompt: string, aspectRatio: "1:1" | "16:9" = "1:1"): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No inline image data received");
  } catch (error) {
    console.warn(`Gemini image generation failed for prompt "${prompt.substring(0, 20)}...". Falling back to Pollinations.`, error);
    // Fallback to Pollinations if Gemini fails or rate limits
    const width = 800;
    const height = aspectRatio === "16:9" ? 450 : 800;
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&nologo=true`;
  }
}

export const generatePortfolioContent = async (): Promise<PortfolioData> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Generate a professional portfolio JSON object for a Senior Software Engineer named Emmanuel Solomon.
    Context: Use this LinkedIn profile for inspiration on skills and history: https://www.linkedin.com/in/emmanuel-solomon-71ba01259/details/certifications/
    
    The tone should be sophisticated, dark-themed, modern, and editorial (inspired by Linear.app or Pixelmatters).
    
    Include:
    1. A punchy tagline (max 10 words).
    2. A professional role title.
    3. A persuasive, high-impact 'about' paragraph (max 50 words) that highlights technical authority and business value.
    4. 6 distinct 'Insights' or 'Projects'. Use varying categories: "Engineering", "Design", "Strategy", "AI".
    5. Social links (LinkedIn, GitHub, Twitter).
    
    CRITICAL - IMAGE PROMPTS:
    1. DO NOT generate a visual description for the profile picture. It will be provided manually.
    2. For each project, generate a 'visualDescription': A detailed prompt for a high-tech, abstract, isometric or data-viz style image representing the project. Style: Dark mode, neon accents, photorealistic 8k, glassmorphism.
    
    NOTE: Do not generate certificates. We will inject real verified certificates programmatically.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          role: { type: Type.STRING },
          tagline: { type: Type.STRING },
          about: { type: Type.STRING },
          // Removed profileVisualDescription
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                category: { type: Type.STRING },
                description: { type: Type.STRING },
                visualDescription: { type: Type.STRING }, // Prompt for the project image
                readTime: { type: Type.STRING },
                date: { type: Type.STRING },
              },
              required: ["id", "title", "category", "description", "visualDescription", "readTime", "date"]
            }
          },
          socials: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                platform: { type: Type.STRING },
                url: { type: Type.STRING },
              }
            }
          }
        },
        required: ["name", "role", "tagline", "about", "projects", "socials"],
      },
    },
  });

  if (!response.text) {
    throw new Error("Failed to generate content");
  }

  const data = JSON.parse(response.text) as any;
  
  // Parallel Image Generation
  // Start Project Images Generation
  const projectPromises = (data.projects || []).map(async (p: any) => {
    const imageUrl = await generateGeminiImage(
      ai, 
      p.visualDescription || `High tech abstract representation of ${p.title}, neon nodes, dark background`, 
      "16:9" // Landscape for cards
    );
    return {
      id: p.id,
      title: p.title,
      category: p.category,
      description: p.description,
      readTime: p.readTime,
      date: p.date,
      imageUrl: imageUrl
    };
  });

  const projectsWithImages = await Promise.all(projectPromises);

  const enrichedData: PortfolioData = {
    name: data.name || "Emmanuel Solomon",
    role: data.role || "Software Engineer",
    tagline: data.tagline || "Building the Future.",
    about: data.about || "",
    profileImage: "", // Will be filled by fallback or static constant in App.tsx
    projects: projectsWithImages,
    certificates: REAL_CERTIFICATES,
    socials: data.socials || []
  };

  return enrichedData;
};