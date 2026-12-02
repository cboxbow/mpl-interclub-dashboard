import {
  Building2, Clock, Flag, Handshake, MapPin, Scale, ShieldCheck, Trophy, Users, Video, BadgeCheck,
  type LucideProps,
} from 'lucide-react'

const map: Record<string, React.ComponentType<LucideProps>> = {
  clock: Clock,
  map: MapPin,
  users: Users,
  trophy: Trophy,
  shield: ShieldCheck,
  flag: Flag,
  id: BadgeCheck,
  scale: Scale,
  building: Building2,
  video: Video,
  handshake: Handshake,
}

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name] ?? Trophy
  return <C {...props} />
}
