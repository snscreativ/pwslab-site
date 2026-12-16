"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function OverviewCard({id, children}: {id:string; children:ReactNode}) {
  const card = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = card.current!;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("running", entry.intersectionRatio >= .45);
    }, {threshold: .45});
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <a ref={card} href={"#"+id} className="card" data-mode={id}>{children}</a>;
}
