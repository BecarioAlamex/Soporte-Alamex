import {
  Monitor,
  Printer,
  Camera,
  Wifi,
  Smartphone,
  MousePointer2,
  Droplet,
} from 'lucide-react';

export const CATEGORIES = [
  { id: 'equipos', label: 'Equipos/PC', icon: Monitor, color: 'text-blue-500' },
  {
    id: 'impresoras',
    label: 'Impresoras',
    icon: Printer,
    color: 'text-green-500',
  },
  { id: 'camaras', label: 'Cámaras', icon: Camera, color: 'text-purple-500' },
  {
    id: 'internet',
    label: 'Internet/Red',
    icon: Wifi,
    color: 'text-orange-500',
  },
  {
    id: 'celulares',
    label: 'Celulares',
    icon: Smartphone,
    color: 'text-pink-500',
  },
  {
    id: 'perifericos',
    label: 'Periféricos',
    icon: MousePointer2,
    color: 'text-indigo-500',
  },
  {
    id: 'consumibles',
    label: 'Consumibles',
    icon: Droplet,
    color: 'text-cyan-500',
  },
];
