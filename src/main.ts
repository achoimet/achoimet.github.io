import './style.css'
import {
  siGooglecloud,
  siKubernetes,
  siIstio,
  siTerraform,
  siGo,
  siClaude,
  siHelm,
  siDocker,
  siDatadog
} from 'simple-icons/icons';

// Chaos engineering has no brand icon: a lightning bolt, as in the logo
const siChaos = { path: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" };

// Manual AWS Icon (missing from simple-icons export)
const siAmazonwebservices = {
  path: "M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z"
};

const services = [
  "AI-Native Engineering with Claude Code",
  "Cloud Architecture Audit (AWS)",
  "Landing Zone Design",
  "Kubernetes Setup & Audit (EKS / GKE)",
  "Self-Service Platforms & GitOps Workflows",
  "Observability Stack Implementation",
  "Reliability & SRE Assessment",
  "Parallel AI Agents for Delivery Teams",
  "Chaos Engineering Practice Implementation (Steadybit)",
  "Cloud & Kubernetes Security Audit",
  "Cloud & Kubernetes Cost Optimization (FinOps)",
  "Cloud Cost Analysis & Waste Detection"
];

// Skills Data
const skills = [
  { name: "AWS", icon: siAmazonwebservices, color: "#FF9900", detail: "Certified Architect Associate" },
  { name: "GCP", icon: siGooglecloud, color: "#4285F4" },
  { name: "Kubernetes", icon: siKubernetes, color: "#326CE5", detail: "EKS, GKE" },
  { name: "Helm", icon: siHelm, color: "#60A5FA" },
  { name: "Istio", icon: siIstio, color: "#466BB0" },
  { name: "Terraform", icon: siTerraform, color: "#7B42BC", detail: "Terraform / Terragrunt" },
  { name: "Docker", icon: siDocker, color: "#2496ED" },
  { name: "Golang", icon: siGo, color: "#00ADD8" },
  { name: "Datadog", icon: siDatadog, color: "#8A4FD8", detail: "Monitors, observability" },
  { name: "Chaos Eng.", icon: siChaos, color: "#22D3EE", detail: "Steadybit, GameDays" },
  { name: "Claude Code", icon: siClaude, color: "#D97757", detail: "Daily, parallel agents" },
];

const skillsTrack = document.getElementById('skills-track');
const typingElement = document.getElementById('typing-text');
let serviceIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
  if (!typingElement) return;

  const currentService = services[serviceIndex];

  if (isDeleting) {
    typingElement.textContent = currentService.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingElement.textContent = currentService.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === currentService.length) {
    isDeleting = true;
    typingSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    serviceIndex = (serviceIndex + 1) % services.length;
    typingSpeed = 500; // Pause before typing next
  }

  setTimeout(type, typingSpeed);
}

function renderSkills() {
  if (!skillsTrack) return;

  // Duplicate skills to create a seamless loop
  // We render the list twice so the animation can scroll through the first set
  // and smoothly transition to the start of the second set (which looks like the start of the first)
  const infiniteSkills = [...skills, ...skills];

  infiniteSkills.forEach(skill => {
    const div = document.createElement('div');
    // Removed snap-center and flex-shrink-0 as we want natural flow in the track
    // Added flex-shrink-0 explicitly to allow w-max to calculate correctly
    div.className = "flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-cyan-500/30 transition-all duration-300 min-w-[8rem] flex-shrink-0 group hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]";
    // Dynamic style for hover color
    div.style.setProperty('--skill-color', skill.color);

    div.innerHTML = `
            <div class="w-10 h-10 fill-slate-400 group-hover:fill-[var(--skill-color)] transition-colors duration-300">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="${skill.icon.path}" />
                </svg>
            </div>
            <span class="text-sm font-medium text-slate-300 group-hover:text-[var(--skill-color)] transition-colors">${skill.name}</span>
            ${skill.detail ? `<span class="text-[0.6rem] text-slate-500 text-center leading-tight">${skill.detail}</span>` : ''}
        `;
    skillsTrack.appendChild(div);
  });

  // Add animation class after populating
  skillsTrack.classList.add('animate-scroll');
}

document.addEventListener('DOMContentLoaded', () => {
  if (typingElement) {
    setTimeout(type, 1000);
  }
  renderSkills();
});
