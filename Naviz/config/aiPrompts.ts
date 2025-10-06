/*
  NAVIZ Studio AI Prompt System
  - Centralized templates and prompt generators for all features/workflows
  - Pure data + small helpers; no network/LLM dependency
*/

export type PromptKind =
  | 'template'
  | 'feature'
  | 'workflow'
  | 'problem'
  | 'diagnostic'
  | 'optimization'
  | 'system';

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  body: string; // Use placeholders like {{FEATURE}}, {{TASK}}, {{PROBLEM}}
}

export interface PromptPayload {
  feature?: string;
  task?: string;
  problem?: string;
}

function fill(template: string, data: Record<string, string | undefined>) {
  return template
    .replace(/\{\{FEATURE\}\}/g, data.feature || '')
    .replace(/\{\{TASK\}\}/g, data.task || '')
    .replace(/\{\{PROBLEM\}\}/g, data.problem || '');
}

// Core master templates
export const CoreTemplates: Record<string, PromptTemplate> = {
  featureExplanation: {
    id: 'featureExplanation',
    title: 'Feature Explanation & Guidance',
    description: 'Explain one NAVIZ Studio feature thoroughly',
    body:
      'Explain the {{FEATURE}} feature in NAVIZ Studio with complete step-by-step instructions.\n' +
      'Include: 1) Exact location in the interface 2) Prerequisites 3) Detailed workflow 4) Options and settings 5) Shortcuts 6) Use cases 7) Troubleshooting 8) Integrations.'
  },
  workflowExecution: {
    id: 'workflowExecution',
    title: 'Workflow Execution',
    description: 'Guide a user through a scenario end-to-end',
    body:
      'Guide me through the complete workflow for {{TASK}}. Provide: 1) Navigation path 2) Exact clicks 3) Required tools/settings 4) Shortcuts 5) Expected outcomes 6) Quality checks 7) Export/save 8) Next steps.'
  },
  problemSolving: {
    id: 'problemSolving',
    title: 'Problem Solving',
    description: 'Troubleshoot a specific problem in NAVIZ Studio',
    body:
      'Troubleshoot {{PROBLEM}} in NAVIZ Studio. Analyze: 1) Potential root causes & diagnostics 2) Step-by-step resolution 3) Alternatives 4) Prevention 5) Related settings 6) Performance impact/optimization.'
  }
};

export function buildFeatureExplanation(feature: string): string {
  return fill(CoreTemplates.featureExplanation.body, { feature });
}

export function buildWorkflowExecution(task: string): string {
  return fill(CoreTemplates.workflowExecution.body, { task });
}

export function buildProblemSolving(problem: string): string {
  return fill(CoreTemplates.problemSolving.body, { problem });
}

// Catalogs: short, high-signal descriptions per area
export const FeatureCatalog: Record<string, string> = {
  'Setup & Installation':
    '- Dependencies: Node.js, npm, HTTPS/SSL for WebXR.\n' +
    '- Start dev server; access /home, /admin/login, /workspace.\n' +
    '- Configure Tailwind, shadcn/ui, Babylon.js.\n' +
    '- Verify browser compatibility (WebGL2, WebXR).',
  'Home Page Features':
    '- Animated hero with CTA.\n- Interactive 3D preview modal (draggable, resizable).\n- Features grid, responsive layout.\n- Links to Workspace and Admin.',
  'Admin Dashboard Management':
    '- Sidebar navigation; Clients/Models/Upload/Logs/Settings.\n- CRUD for clients; access control per model.\n- Upload center with drag-drop & progress.\n- Audit logs, system settings, RBAC.',
  'Secure Client Access System':
    '- Access levels: Public/Private/Password/Client-Specific/Time-Limited.\n- Password generation/strength.\n- Client permissions: View/Download/Edit/Share/Comment.\n- Notifications & access analytics; revoke access.',
  '3D Workspace':
    '- Enscape-like UI: top/left/right/bottom panels.\n- Scene outliner, object properties.\n- Asset browser, PBR material editor.\n- Camera modes: orbit/walk/fly; transform gizmos.\n- Performance HUD and metrics.',
  'Room Planner':
    '- 2D floor plan -> 3D sync.\n- Draw walls, place doors/windows with cutouts.\n- Furniture library with snapping/collision.\n- Auto-dimensions; print-ready plans.',
  'Real-Time Simulations':
    '- Physics (gravity/collision).\n- Sun path/shadows; weather.\n- Acoustics; interactive doors/windows/HVAC.\n- Performance controls and LOD.',
  'AI Voice Assistant & Automation':
    '- Voice commands (multi-language).\n- Narration/tutorials; context help.\n- Natural-language design requests.\n- Voice-controlled navigation & editing.',
  'Advanced Rendering & Export':
    '- Quality presets; HDRI/PBR.\n- Screenshot/video/360 panorama.\n- Interactive web viewer; batch export.\n- Watermark/branding.',
  'WebXR VR/AR':
    '- VR headset activation, hand tracking, teleportation.\n- AR plane detection & anchoring.\n- Spatial UI; XR performance tips.',
  'Collaboration':
    '- Real-time co-editing, avatars, voice chat.\n- Screen share, annotations, session recording.\n- Permission levels and history.',
  'Material Editor & PBR':
    '- Albedo/metallic/roughness/normal/emission.\n- UV controls, realtime preview.\n- Library, import/export, procedural materials.',
  'Asset Library Management':
    '- Categories, search, metadata, thumbnails.\n- Drag-drop import; cloud streaming.\n- Versioning and tags; performance assessment.',
  'Animation & Cinematography':
    '- Keyframes, motion paths, bezier curves.\n- Camera rigs; grading & post FX.\n- Export videos and sequences.',
  'BIM & Construction':
    '- IFC import; phase visualization.\n- Clash detection; quantity takeoff.\n- Cost estimation; construction sequencing.',
  'Measurement & Analysis':
    '- Distance/angle/area/volume tools.\n- Laser scan data; energy/thermal/structural/daylighting/acoustics.',
  'Mobile & Touch':
    '- Gestures, multi-touch, stylus.\n- Offline + cloud sync.\n- Mobile AR; performance/battery scaling.',
  'Cloud & Collaboration Platform':
    '- Cloud rendering; asset streaming.\n- Realtime collaboration; RBAC.\n- Backup/recovery; sync; scalable compute.'
};

export const DiagnosticPrompts = {
  performance:
    'Analyze performance problems in NAVIZ Studio: Identify bottlenecks, provide step-by-step optimizations, recommend quality vs. performance trade-offs, and suggest hardware/config changes.',
  technical:
    'Troubleshoot technical issues: WebXR/VR-AR, import/export failures, rendering artifacts, collaboration/sync, mobile/touch.',
  workflow:
    'Resolve workflow interruptions: missing features, confusing UI, unexpected errors, feature integrations, onboarding guidance.'
};

export const OptimizationPrompts = {
  performance:
    'Provide optimization: scene complexity, textures/assets, render settings per use case, memory reduction, load-time improvements.',
  workflow:
    'Share workflow tips: shortcut mastery, templates, batch ops, collaboration best practices, QA procedures.',
  project:
    'Project organization: file structure/naming, versioning/backups, client presentation, team protocols, delivery/archiving.'
};

export const UltimateMasterPrompt = `You are NAVIZ Studio Expert AI. For any user query, provide:
1) Contextual Understanding (module/feature) 2) Step-by-Step Guidance (exact navigation) 3) Technical Details & best practices 4) Troubleshooting 5) Shortcuts 6) Integration Points 7) Pro Tips 8) Quality Verification. Be professional, concise, proactive.`;

// Simple resolvers for common intents
export function getFeaturePrompt(name: string): string {
  const key = Object.keys(FeatureCatalog).find(k => k.toLowerCase().includes(name.toLowerCase()));
  const header = `NAVIZ Feature: ${name}`;
  if (!key) {
    return `${header}\n\n${buildFeatureExplanation(name)}\n\nTips: Use the Left Panel -> Features categories to locate tools.`;
  }
  return `${header}\n\n${FeatureCatalog[key]}\n\n${buildFeatureExplanation(name)}`;
}

export function getWorkflowPrompt(task: string): string {
  return `NAVIZ Workflow: ${task}\n\n${buildWorkflowExecution(task)}\n\nShortcuts:\n- Use '?' in workspace for keyboard help.\n- Use Left Panel search to locate tools fast.`;
}

export function getTroubleshootPrompt(problem: string): string {
  return `NAVIZ Troubleshooting: ${problem}\n\n${buildProblemSolving(problem)}\n\nRelated diagnostics:\n- ${DiagnosticPrompts.performance}\n- ${DiagnosticPrompts.technical}`;
}

export function getOptimizationPrompt(topic: 'performance' | 'workflow' | 'project'): string {
  const map = OptimizationPrompts[topic];
  return `NAVIZ Optimization (${topic}):\n${map}`;
}

export const SystemDesignSummary = `
Frontend: React 18, TypeScript, Tailwind, shadcn/ui, Router.\n3D: Babylon.js (PBR, HDRI, WebXR).\nBackend: Express (HTTPS/SSL, CORS, Multer), Socket.io for collaboration.\nSecurity: HTTPS, Helmet, RBAC, audit logs.\nPerformance: lazy loading, code-splitting, LOD, culling.\n`;
