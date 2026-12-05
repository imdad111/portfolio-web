/* Site content. Add, remove or reorder items here: the page updates itself. */
window.App = window.App || { modules: [], ready: false };

App.data = {
  profile: { name: 'Alex Rivera' },

  social: [
    { label: 'GitHub',   href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Dribbble', href: '#' }
  ],

  stats: [
    { value: 6,  suffix: '+', label: 'years on the web' },
    { value: 40, suffix: '+', label: 'projects shipped' },
    { value: 99, suffix: '',  label: 'avg. Lighthouse score' }
  ],

  /* art: any image path (SVG, PNG, JPG). Recommended ratio 5:3 */
  projects: [
    { title: 'Fieldnotes', meta: 'Web app · 2025', art: 'assets/art/fieldnotes.svg',
      description: 'A note-taking app for researchers that links ideas together automatically. I designed the interface and built the front end, cutting the time to find a note by half.',
      tags: ['React', 'TypeScript', 'Node.js'], link: { label: 'View case study', href: '#' } },
    { title: 'Harbor Coffee', meta: 'Online shop · 2024', art: 'assets/art/harbor-coffee.svg',
      description: 'A fast online store for a local roaster. Subscriptions and a simpler checkout lifted repeat orders by 35% in three months.',
      tags: ['Shopify', 'Liquid', 'JavaScript'], link: { label: 'Visit site', href: '#' } },
    { title: 'Pulse', meta: 'Dashboard · 2024', art: 'assets/art/pulse.svg',
      description: 'An analytics dashboard that turns thousands of daily events into clear charts, with keyboard navigation and screen reader summaries.',
      tags: ['Vue', 'D3', 'PostgreSQL'], link: { label: 'View case study', href: '#' } },
    { title: 'Trailhead', meta: 'Mobile website · 2023', art: 'assets/art/trailhead.svg',
      description: 'A hiking guide that works offline. Trail maps, elevation profiles and saved routes load instantly, even deep in the mountains.',
      tags: ['PWA', 'Mapbox', 'Service workers'], link: { label: 'Visit site', href: '#' } }
  ],

  /* icon: design | code | server | bolt  (add more in js/render.js) */
  skills: [
    { title: 'Design',      icon: 'design', text: 'Interfaces, prototypes, design systems and brand identity in Figma.' },
    { title: 'Front end',   icon: 'code',   text: 'Responsive, accessible and quick to load, in HTML, CSS, React and Vue.' },
    { title: 'Back end',    icon: 'server', text: 'Node.js, REST and GraphQL APIs, PostgreSQL and cloud hosting.' },
    { title: 'Performance', icon: 'bolt',   text: 'Core Web Vitals fixes and SEO improvements you can measure.' }
  ],

  chips: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Node.js', 'Figma', 'Accessibility', 'SEO', 'Git'],
  ticker: ['Web design', 'Front end', 'Brand', 'UI/UX', 'Performance', 'Accessibility', 'Motion']
};
