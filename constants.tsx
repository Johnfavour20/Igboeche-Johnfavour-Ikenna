
import React from 'react';
import { Project } from './types';

export const contact = {
  name: "Igboeche Johnfavour Ikenna",
  email: "igboechejohn@gmail.com",
  phone: "+234 816 984 9839",
  github: "https://github.com/Johnfavour20",
  linkedin: "https://www.linkedin.com/in/igboeche-john-940b28286",
};

export const projects: Project[] = [
  {
    title: "Next-Generation AI Resume Optimizer",
    description: "AI-driven resume improvement with industry-specific suggestions to help you stand out.",
    url: "https://next-generation-ai-resume-optimizer.vercel.app/",
    tags: ["AI", "Web App", "SaaS"],
  },
  {
    title: "Brain Stroke Detection (Neuroimaging)",
    description: "Interpretable AI for stroke detection from CT/MRI images, aiding in faster diagnostics.",
    url: "https://brain-stroke-detection-using-neuroimaging-26lxhpkhm.vercel.app/",
    tags: ["AI", "HealthTech", "Deep Learning"],
  },
  {
    title: "Uniport CSC Alumni System",
    description: "An alumni directory and engagement platform designed to connect student club members.",
    url: "https://uniport-csc-alumni-management-syste.vercel.app/",
    tags: ["Web App", "Community"],
  },
  {
    title: "Revolutionary Farm-to-Table Marketplace",
    description: "Connects farmers directly to buyers with features like order tracking and dashboards.",
    url: "https://revolutionary-farm-to-table-marketp.vercel.app/",
    tags: ["E-commerce", "Web App", "AgriTech"],
  },
  {
    title: "VaxTrack-NG",
    description: "A mobile vaccination tracker with intelligent reminders and clinic analytics for Nigeria.",
    url: "https://vaxtrack-ng.vercel.app/",
    tags: ["Mobile", "HealthTech", "PWA"],
  },
  {
    title: "Agricultural Monitoring System",
    description: "An IoT-based system to track crucial farm data like soil, temperature, and humidity.",
    url: "https://agricultural-monitoring-system.onrender.com/",
    tags: ["IoT", "Web App", "AgriTech"],
  },
  {
    title: "Hybrid Text Compression System",
    description: "A web app combining LZW + Huffman coding for highly efficient text compression.",
    url: "https://hybrid-text-compression-system.onrender.com",
    tags: ["Algorithms", "Web Tool"],
  },
  {
    title: "CampusShare",
    description: "A file and resource sharing platform built for university communities.",
    url: "https://campusshare-fawn.vercel.app/",
    tags: ["Web App", "EdTech", "Community"],
  },
  {
    title: "Parrot Nigerian Sign Language Translator",
    description: "Web app that translates Nigerian sign language gestures to text using computer vision.",
    url: "https://parrot-nigerian-sign-language-translator.onrender.com/#features",
    tags: ["AI", "Accessibility", "Computer Vision"],
  },
  {
    title: "DLCF Choba e-Library",
    description: "A comprehensive church library management system for digital and physical assets.",
    url: "https://dlcfchobaelibrary.free.nf",
    tags: ["Web App", "Management"],
  },
  {
    title: "Faevu",
    description: "A web app helping Post-UTME students at Uniport to practice and prepare for exams.",
    url: "https://faevu.netlify.app",
    tags: ["EdTech", "Web App"],
  },
];

// SVG Icons
export const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);

export const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
  </svg>
);

export const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" {...props}>
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
);

export const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);
