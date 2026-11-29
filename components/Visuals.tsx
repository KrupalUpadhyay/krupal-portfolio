export function HeroOrbital({
  avatarSrc,
  avatarAlt,
}: {
  avatarSrc: string;
  avatarAlt: string;
}) {
  return (
    <div className="visual hero-orbit">
      <div className="hero-avatar-ring">
        <img
          src={avatarSrc}
          alt={avatarAlt}
          className="hero-avatar-img"
          width={400}
          height={400}
        />
      </div>
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
    </div>
  );
}
