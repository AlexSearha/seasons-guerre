import { site } from "@/lib/site";

export default function Intro() {
  return (
    <header className="intro">
      <div className="kick2">{site.author} présente</div>
      <h1>1871</h1>
      <h2>Les cendres et le sang</h2>
      <p className="pitch">{site.pitch}</p>
      <div className="stamp">BIENTÔT</div>
      <a className="down" href="#parcours">
        Suivre son parcours ↓
      </a>
    </header>
  );
}
