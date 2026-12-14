import { Portfolio } from '@/components/palette/Portfolio';

export default function Home() {
  return <Portfolio year={new Date().getFullYear()} />;
}
