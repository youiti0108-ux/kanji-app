import { useState } from "react";
import KanjiPractice from "./components/KanjiPractice";

export default function App() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <KanjiPractice onBack={() => setStarted(false)} />;
  }

  return (
    <main className="page-shell">
      <section className="hero-band">
        <div>
          <p className="eyebrow">小学校1〜3年生</p>
          <h1>漢字の書き取り練習</h1>
          <p>読みを見て漢字を思い出し、選ぶ・入力する・文の中で使う練習をします。</p>
          <button onClick={() => setStarted(true)} type="button">
            練習をはじめる
          </button>
        </div>
        <div className="hero-medal">漢</div>
      </section>
    </main>
  );
}
