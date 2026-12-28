import Project from "@/types/project";

const Projects: Project[] = [
  {
    name: "Croissant iOS App",
    description: "Track and claim Guaranteed Buybacks with the Croissant iOS App.",
    url: "https://apps.apple.com/us/app/croissant/id1662287582",
    image: {
      src: "/croissant-ios-app.png",
      width: 1080,
      height: 567,
    },
  },
  {
    name: "Croissant Chrome Extension",
    description: "Get Guaranteed Buybacks for 1 year when you shop at favorite brands.",
    url: "https://chromewebstore.google.com/detail/croissant/gjfmgjljebjajpclcnoioflckcdejgld?pli=1",
    image: {
      src: "/croissant-share.png",
      width: 1080,
      height: 567,
    },
  },
  {
    name: "Croissant Pay",
    description: "Pay with Croissant credit, online and in stores.",
    url: "https://croissant.com/partners",
    image: {
      src: "/croissant-pay.png",
      width: 1200,
      height: 630,
    },
  },
  {
    name: "Remy by Croissant",
    description: "An AI shopping agent that learns your taste.",
    url: "https://croissant.com/remy",
    image: {
      src: "/croissant-remy.png",
      width: 1200,
      height: 630,
    },
  },
  {
    name: "HelloNature",
    url: "https://hellonature.app",
    description: "See nature through a new lens. Discover and share wildlife with fellow naturalists.",
    image: {
      src: "/hellonature.png",
      width: 1080,
      height: 567,
    },
  },

  {
    name: "Hashnode Next",
    description: "The fastest way to go headless with Hashnode.",
    url: "https://hashnode-next.dev",
    image: {
      src: "/hashnode-next.png",
      width: 1080,
      height: 567,
    },
  },
  {
    name: "DynamoDB Extended",
    description: "Query history, favorites, and better defaults for AWS DynamoDB Console.",
    url: "https://dynamodb-extended.app",
    image: {
      src: "/dynamodb-extended.png",
      width: 1200,
      height: 630,
    },
  },
  {
    name: "OG Tester",
    description: "Trust your Open Graph tags. OG Tester helps you preview your site's meta tags.",
    url: "https://ogtester.app",
    image: {
      src: "/ogtester.png",
      width: 1080,
      height: 567,
    },
  },
  {
    name: "React Email Tester",
    description: "Create and test React Email templates with live preview.",
    url: "https://www.react-email-tester.app",
    image: {
      src: "/react-email-tester.png",
      width: 1200,
      height: 630,
    },
  },
  {
    name: "FitGPT",
    description: "FitGPT generates custom workout and meal plans with AI power.",
    url: "https://fitgpt.xyz",
    image: {
      src: "/fitgpt.png",
      width: 1080,
      height: 567,
    },
  },
];

/** The two shown on the homepage. */
export const featuredProjects = Projects.slice(0, 2);

export default Projects;
