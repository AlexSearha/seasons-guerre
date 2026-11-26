import Intro from "@/components/Intro";
import Parcours from "@/components/Parcours";
import Rapports from "@/components/Rapports";
import TopBar from "@/components/TopBar";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Intro />
        <Parcours />
        <Rapports />
      </main>
      <footer className="ft">
        {site.author} · {site.title} · seasonsnovel.com
      </footer>
    </>
  );
}
