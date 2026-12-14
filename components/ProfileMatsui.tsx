import type { ReactNode } from "react";
import "@/styles/profile.css";

export default function ProfileMatsui({ embedded = false, descriptionSuffix }: {
  embedded?: boolean;
  descriptionSuffix?: ReactNode;
}) {
  return (
    <aside
      className={`c-profile${embedded ? " c-profile--embedded" : ""}`}
      aria-labelledby="profile-matsui-title"
    >
      <div className="c-profile__image">
        <img src="/images/profile/matsui.png" alt="松井先生" loading="lazy" />
      </div>

      <div className="c-profile__body">
        <p className="c-profile__label">PROFILE</p>

        <h2 id="profile-matsui-title" className="c-profile__name">
          松井 勇策
        </h2>

        <p className="c-profile__role">
          雇用系シンクタンク iU組織研究機構代表理事・社労士
        </p>

        <p className="c-profile__text">
          雇用関係の政策や法令を、企業の人材戦略と融合して推進する領域の専門家。AI関連の支援にも注力。ほか、社労士の価値の向上に繋がる新しい業務モデルや知見の発信も多く手掛けている。
          {descriptionSuffix}
        </p>
      </div>
    </aside>
  );
}
