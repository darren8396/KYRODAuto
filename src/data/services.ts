export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  detail: string;
}

export const services: Service[] = [
  {
    id: 1,
    icon: 'FaCar',
    title: 'Auto Body Repair',
    description: 'Collision repair and structural restoration to factory standards.',
    detail: 'From minor fender-benders to major collision damage, our certified technicians restore your vehicle\'s body to its original form using advanced frame measuring systems and OEM parts.',
  },
  {
    id: 2,
    icon: 'FaPaintBrush',
    title: 'Paint & Refinishing',
    description: 'Color-matched precision paint with lasting UV protection.',
    detail: 'Our downdraft spray booth and computerized color-matching technology ensure a flawless, factory-quality finish. We use premium waterborne paints for vibrant, durable results.',
  },
  {
    id: 3,
    icon: 'FaTools',
    title: 'Dent Removal / PDR',
    description: 'Paintless dent repair that preserves your original finish.',
    detail: 'PDR techniques remove dents, dings, and hail damage without damaging your paint. Faster and more affordable than traditional repair—most jobs completed same-day.',
  },
  {
    id: 4,
    icon: 'FaMagic',
    title: 'Custom Wraps & Graphics',
    description: 'Full-body wraps, partial wraps, and custom vinyl graphics.',
    detail: 'Transform your ride with premium cast vinyl films. Choose from thousands of colors and finishes—matte, gloss, satin, chrome, or custom printed designs.',
  },
  {
    id: 5,
    icon: 'FaCogs',
    title: 'Accessories Installation',
    description: 'Professional fitment of aftermarket parts and upgrades.',
    detail: 'From running boards and roof racks to tow hitches, LED light bars, and performance exhausts—our technicians ensure clean, reliable installations every time.',
  },
  {
    id: 6,
    icon: 'FaStar',
    title: 'Detailing',
    description: 'Full interior and exterior detailing and paint correction.',
    detail: 'Multi-stage paint correction, ceramic coating application, interior deep clean, and engine bay detailing. Protect your investment and keep it showroom-fresh.',
  },
];
