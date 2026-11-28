import type { Locale } from "@/lib/locale";
import React from 'react';
import Image from 'next/image';
import { order } from '@/components/site/chrome';

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  alt: string;
  funFact: string;
  factMs: string;
  roleMs: string;
}

const members: TeamMember[] = [
  {
    name: "Imran Ariff",
    role: "Co-Founder & Tech Lead",
    // TODO: add a real photo at /images/imran-ariff.jpg — falls back to an
    // initials avatar while empty (never ship a random stock face for a founder)
    image: "",
    alt: "Imran Ariff",
    roleMs: "Founder & ketua teknikal",
    factMs: "Konon tengah tidur pun boleh debug race condition. Asalkan ada iced Americano.",
    funFact: "Can debug complex race conditions while sleepwalking. Fueled entirely by iced americanos."
  },
  {
    name: "Isyraf Afifi",
    role: "Co-Founder & Product",
    image: "/images/isyraf-afifi.jpg",
    alt: "Isyraf Afifi",
    roleMs: "Founder & produk",
    factMs: "Suka kumpul keyboard mekanikal vintaj. Katanya boleh beza switch 62g dengan 67g dengar bunyi je.",
    funFact: "Collects vintage mechanical keyboards and claims he can hear the difference between 62g and 67g switches."
  },
];

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const Team = ({ locale = "ms" }: { locale?: Locale }) => {
  const ms = locale === "ms";
  return (
    <section id="team" className="wrap cols part">
      <div className="part-head">
        <h2 className="display is-small" data-reveal>
          {ms ? "Kami berdua yang buat kerja ni." : "Just two dedicated developers."}<br />
          <span className="muted">{ms ? "Boleh terus cari kami." : "No middlemen. No surprises."}</span>
        </h2>
        <p data-reveal style={order(1)}>
          {ms ? "Orang yang anda sembang dengan tu juga yang bina sistem anda." : "Direct access to the founders shipping your code."}
        </p>
      </div>

      <div className="part-body people">
        {members.map((member, index) => (
          <TeamCard key={member.name} member={member} index={index} locale={locale} />
        ))}
      </div>
    </section>
  );
};

// Everything is visible without hovering, so it reads the same on a phone.
const TeamCard: React.FC<{ member: TeamMember; index: number; locale: Locale }> = ({ member, index, locale }) => {
  return (
    <article className="person" data-reveal style={order(index)}>
      <div className="person-photo">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 559px) 100vw, 30vw"
          />
        ) : (
          <span className="display person-initials" aria-hidden="true">
            {getInitials(member.name)}
          </span>
        )}
      </div>

      <h3 className="display">{member.name}</h3>
      <p className="person-role">{locale === "ms" ? member.roleMs : member.role}</p>
      <dl>
        <dt>{locale === "ms" ? "Cerita sikit" : "Fun fact"}</dt>
        <dd>{locale === "ms" ? member.factMs : member.funFact}</dd>
      </dl>
    </article>
  );
};

export default Team;
