import React from "react";
import { useTranslation } from "react-i18next";
import { assetIcons } from "../../constants/assets";
import Reveal from "../common/reveal";
import StatsCard from "./stats-card";

const VISUALS = [
  { icon: assetIcons.video, tint: "#F1E6FD" },
  { icon: assetIcons.users, tint: "#FDF0CC" },
  { icon: assetIcons.clock, tint: "#DDEBFD" },
];

const Stats = () => {
  const { t } = useTranslation();
  const items = t("stats.items", { returnObjects: true });

  return (
    <section id="stats" className="px-5 sm:px-8">
      <div className="mx-auto grid max-w-[76rem] divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.1}>
            <StatsCard stat={{ ...item, ...VISUALS[index] }} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Stats;
