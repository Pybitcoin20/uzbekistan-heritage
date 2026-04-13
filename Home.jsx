import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../services/api";
import StatCard from "../components/StatCard";

const stats = [
  { label: "Featured Cities", value: "3", detail: "Tashkent, Samarkand, Bukhara" },
  { label: "Curated Tips", value: "12+", detail: "Culture, etiquette, travel" },
  { label: "Plov Spots", value: "25", detail: "Best times ranked" }
];

export default function Home() {
  const { t } = useTranslation();
  const [tips, setTips] = useState([]);

  useEffect(() => {
    api.get("/tips").then((res) => setTips(res.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-10">
      <section className="silk-card rounded-3xl px-8 py-12">
        <p className="text-sm uppercase tracking-[0.3em] text-silk">Modern Silk Road</p>
        <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">{t("hero.title")}</h1>
        <p className="mt-4 max-w-2xl text-base text-mist/80">{t("hero.subtitle")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-full bg-azure px-6 py-2 text-sm font-semibold text-white">
            Plan a Journey
          </button>
          <button className="rounded-full border border-silk/40 px-6 py-2 text-sm text-silk">
            Explore Heritage Map
          </button>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Cultural Tips</h2>
          <span className="text-xs text-silk">Live from local guides</span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {tips.map((tip) => (
            <div key={tip.id} className="silk-card rounded-2xl p-4">
              <p className="text-xs uppercase text-silk">{tip.category}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{tip.title}</h3>
              <p className="mt-2 text-sm text-mist/80">{tip.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
