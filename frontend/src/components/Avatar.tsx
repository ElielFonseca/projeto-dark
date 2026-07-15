const COLORS = [
  'bg-primary/20 text-primary border-primary/30',
  'bg-accent/20 text-accent border-accent/30',
  'bg-success/20 text-success border-success/30',
  'bg-warning/20 text-warning border-warning/30',
  'bg-danger/20 text-danger border-danger/30',
];

function getColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
};

export default function Avatar({ name, size = 'md', className = '' }: AvatarProps) {
  return (
    <div
      className={`${sizes[size]} ${getColor(name)} rounded-full border flex items-center justify-center font-bold shrink-0 ${className}`}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}
