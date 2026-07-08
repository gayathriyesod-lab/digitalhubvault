import React from 'react';

/**
 * Custom outlined icon set for DigitalHub category cards.
 * ---------------------------------------------------------
 * Design system:
 *   - viewBox: 24x24 (standard)
 *   - strokeWidth: 1.75
 *   - stroke-linecap / linejoin: round
 *   - fill: none (pure outline)
 *   - Each icon centered inside its 24x24 grid
 *   - Same optical visual weight across the entire set
 * Rendered inside a fixed 48x48 card slot with a 24x24 SVG,
 * giving each icon identical padding, alignment and prominence.
 */

const wrap = (children) => (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

// Canva Templates — "Ca" letter mark inside a rounded card
export const CanvaIcon = wrap(
  <>
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M9.5 10a2.5 2.5 0 1 0 0 4" />
    <path d="M17 10a2.5 2.5 0 1 0 0 4M17 12v2" />
  </>
);

// Graphic Design Assets — layered shapes (circle + triangle)
export const GraphicIcon = wrap(
  <>
    <circle cx="9" cy="9" r="4.5" />
    <path d="M14 14l6 6M20 14l-6 6h6z" />
  </>
);

// Reels Bundle — phone with play triangle
export const ReelsIcon = wrap(
  <>
    <rect x="6" y="3" width="12" height="18" rx="2.5" />
    <path d="M10.5 9.5v5l4-2.5z" />
  </>
);

// T-Shirt Designs — classic tee outline
export const ShirtIcon = wrap(
  <>
    <path d="M8 4l-4 3 2 3 2-1v11h12V9l2 1 2-3-4-3-4 1c0 1.5-1 2.5-2 2.5S10 6.5 10 5z" />
  </>
);

// Stock Videos — film strip with play
export const VideoIcon = wrap(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 9h4M3 15h4M17 9h4M17 15h4" />
    <path d="M10 9.5v5l4-2.5z" />
  </>
);

// Video Editing Assets — scissors + timeline
export const EditIcon = wrap(
  <>
    <circle cx="6" cy="7" r="2.2" />
    <circle cx="6" cy="17" r="2.2" />
    <path d="M8 8.5 20 16M8 15.5 20 8" />
  </>
);

// Motion Graphics — animated curve with anchor points
export const MotionIcon = wrap(
  <>
    <path d="M3 17c3-8 6-8 9 0s6 8 9 0" />
    <circle cx="3" cy="17" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="21" cy="17" r="1.5" />
  </>
);

// Lightroom Presets — three horizontal sliders
export const LightroomIcon = wrap(
  <>
    <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" />
    <circle cx="15" cy="7" r="1.6" />
    <circle cx="10" cy="12" r="1.6" />
    <circle cx="17" cy="17" r="1.6" />
  </>
);

// SVG Files & Icons — vector node (pen tool)
export const SvgIcon = wrap(
  <>
    <path d="M4 20 10 10" />
    <path d="M10 10l5-5 4 4-5 5z" />
    <circle cx="4" cy="20" r="1.2" />
    <path d="M15 5l4 4" />
  </>
);

// Mockups — laptop + phone stack
export const MockupIcon = wrap(
  <>
    <rect x="3" y="5" width="14" height="10" rx="1.5" />
    <path d="M2 17h16" />
    <rect x="15" y="9" width="7" height="12" rx="1.5" />
    <path d="M17 19h3" />
  </>
);

// PowerPoint Templates — slide with bar chart
export const PowerPointIcon = wrap(
  <>
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M12 22v-4M9 22h6" />
    <path d="M8 14v-3M12 14V9M16 14v-5" />
  </>
);

// Font Collection — serif "Aa"
export const FontIcon = wrap(
  <>
    <path d="M4 19 8 6l4 13" />
    <path d="M5.5 14h5" />
    <path d="M20 12v6a1.5 1.5 0 1 1-3 0" />
    <path d="M14 15a3 3 0 1 1 6 0" />
  </>
);

// Royalty-Free Images — picture frame with mountain + sun
export const ImageIcon = wrap(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="8.5" cy="10" r="1.4" />
    <path d="m4 17 5-5 4 4 3-3 4 4" />
  </>
);

// WordPress Themes — browser window with "W"
export const WordPressIcon = wrap(
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18" />
    <circle cx="6" cy="6.5" r="0.5" />
    <circle cx="8" cy="6.5" r="0.5" />
    <path d="m8 13 1.5 5 2.5-4.5L14.5 18 16 13" />
  </>
);

// Plugins Bundle — power plug
export const PluginIcon = wrap(
  <>
    <path d="M9 3v4M15 3v4" />
    <path d="M6 7h12v4a6 6 0 1 1-12 0z" />
    <path d="M12 17v4" />
  </>
);

// Business Templates — briefcase + document
export const BusinessIcon = wrap(
  <>
    <rect x="3" y="7" width="18" height="12" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M3 12h18" />
    <path d="M11 12v2" />
  </>
);

// Adobe Templates — triangular "A" mark in a diamond
export const AdobeIcon = wrap(
  <>
    <path d="M12 3 3 20h6l3-7 3 7h6z" />
    <path d="M10 15h4" />
  </>
);

// Premiere Pro — "Pr" mark
export const PremiereIcon = wrap(
  <>
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M8 17V8h3a2.5 2.5 0 1 1 0 5H8" />
    <path d="M14 17v-5c0-1 1-1.5 2-1.5s1.5.5 1.5.5" />
  </>
);

// After Effects — "Ae" motion mark
export const AfterEffectsIcon = wrap(
  <>
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M7 17 10 9l3 8" />
    <path d="M8 14.5h4" />
    <path d="M14 14.5c0-2 1.4-3 2.5-3s2.5 1 2.5 3h-5c0 1.5 1 2.5 2.5 2.5 1 0 1.7-.4 2.2-1" />
  </>
);

// Final Cut Pro — filmstrip with cut marker
export const FinalCutIcon = wrap(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 9.5h18M3 14.5h18" />
    <path d="M9 5v14M15 5v14" />
  </>
);

// Premium Courses — graduation cap
export const CoursesIcon = wrap(
  <>
    <path d="M2 9l10-5 10 5-10 5z" />
    <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    <path d="M22 9v5" />
  </>
);

// Social Media — chat / share bubble with arrow
export const SocialIcon = wrap(
  <>
    <path d="M3 12a9 9 0 1 0 3.4 7l4.5 1.1-1.1-4.4" />
    <path d="M15 8l3 3-3 3" />
    <path d="M9 11h9" />
  </>
);

// AI Prompts (bonus / spare) — spark / stars
export const AIPromptIcon = wrap(
  <>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    <path d="M12 7c1.5 3 2 3.5 5 5-3 1.5-3.5 2-5 5-1.5-3-2-3.5-5-5 3-1.5 3.5-2 5-5z" />
  </>
);

// Resume Templates — document with lines + avatar bar
export const ResumeIcon = wrap(
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <circle cx="12" cy="9" r="2" />
    <path d="M8 14h8M8 17h5" />
  </>
);

// Map used by WhatsIncluded to resolve icon names -> component
export const CATEGORY_ICONS = {
  Canva: CanvaIcon,
  Graphic: GraphicIcon,
  Reels: ReelsIcon,
  Shirt: ShirtIcon,
  Video: VideoIcon,
  Edit: EditIcon,
  Motion: MotionIcon,
  Lightroom: LightroomIcon,
  Svg: SvgIcon,
  Mockup: MockupIcon,
  PowerPoint: PowerPointIcon,
  Font: FontIcon,
  Image: ImageIcon,
  WordPress: WordPressIcon,
  Plugin: PluginIcon,
  Business: BusinessIcon,
  Adobe: AdobeIcon,
  Premiere: PremiereIcon,
  AfterEffects: AfterEffectsIcon,
  FinalCut: FinalCutIcon,
  Courses: CoursesIcon,
  Social: SocialIcon,
  AIPrompt: AIPromptIcon,
  Resume: ResumeIcon,
};

export default CATEGORY_ICONS;
