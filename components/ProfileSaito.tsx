import "@/styles/profile.css";

export default function ProfileSaito({ embedded = false }: { embedded?: boolean }) {
  return (
    <aside className={`c-profile${embedded ? " c-profile--embedded" : ""}`} aria-labelledby="profile-saito-title">
      <div className="c-profile__image">
        <img src="/images/profile/saito.jpg" alt="齊藤加奈子" loading="lazy" />
      </div>

      <div className="c-profile__body">
        <p className="c-profile__label">PROFILE</p>

        <h2 id="profile-saito-title" className="c-profile__name">
          齊藤 加奈子
        </h2>

        <p className="c-profile__role">
          株式会社PwS 代表取締役・Mamasan&amp;Company 株式会社 取締役
        </p>

        <p className="c-profile__text">
          組織設計・業務設計を担当。 Mamasan&amp;Companyで培った業務可視化や
          分散型組織運営の知見をもとに、
          人とAIが協働できる仕組みづくりを支援しています。
        </p>
      </div>
    </aside>
  );
}
