"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import "./live-chat.css";

export type Conversation = {
  title: string;
  messages: { speaker: string; to: string[]; cc?: string[]; text: string }[];
};

const characterDelay = 38;
const messageDelay = 1200;
const conversationDelay = 3600;
const segmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });
const mentionClass = "p-fin-live-chat__mention";
type Participant = {
  name: string;
  type: string;
  image: string | StaticImageData;
  badge: string;
  kind: string;
};

export function Portrait({ person, directory }: { person: Participant; directory: string }) {
  return (
    <div
      className={`p-fin-chat-window__portrait p-fin-chat-window__portrait--${person.kind}`}
    >
      {typeof person.image === "string" ? (
        <img
          src={`${directory}/${person.image}.webp`}
          alt=""
          width="64"
          height="64"
          loading="lazy"
        />
      ) : (
        <Image src={person.image} alt="" width={128} height={128} />
      )}
      <img
        className="p-fin-chat-window__badge"
        src={`${directory}/${person.badge}-icon.webp`}
        alt={person.type}
        width="24"
        height="24"
        loading="lazy"
      />
    </div>
  );
}

export default function LiveChat({ conversations, participants, teamName, directory }: {
  conversations: Conversation[];
  participants: Record<string, Participant>;
  teamName: string;
  directory: string;
}) {
  const mentionLabels = new Set(Object.values(participants).map(({ name }) => `@${name}`));
  const mentionPattern = new RegExp(`(${Array.from(mentionLabels).join("|")})`, "g");

  function getParticipant(id: string) {
    return Object.hasOwn(participants, id)
      ? participants[id]
      : undefined;
  }

  function expandMentions(text: string) {
    return text.replace(/@\{(\w+)\}/g, (token, id: string) => {
      const person = getParticipant(id);
      return person ? `@${person.name}` : token;
    });
  }

  function renderMentionLine(ids: string[], cc = false) {
    return (
      <div className="p-fin-live-chat__mention-line">
        {cc && "CC："}
        {ids.map((id) => {
          const person = getParticipant(id);
          return person && <span className={mentionClass} key={id}>@{person.name}</span>;
        })}
      </div>
    );
  }

  function renderParagraph(paragraph: string, visibleLength: number) {
    let remaining = visibleLength;
    return paragraph.split(mentionPattern).map((part, index) => {
      const visible = part.slice(0, remaining);
      remaining -= visible.length;
      return visible && mentionLabels.has(part)
        ? <span className={mentionClass} key={index}>{visible}</span>
        : visible;
    });
  }

  const [cursor, setCursor] = useState({ conversation: 0, message: 0, character: 0 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const windowRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLOListElement>(null);
  const conversation = conversations[cursor.conversation];
  const message = conversation?.messages[cursor.message];
  const messageText = expandMentions(message?.text ?? "");
  const characters = useMemo(
    () => Array.from(segmenter.segment(messageText), ({ segment }) => segment),
    [messageText],
  );
  const characterCount = characters.length;
  const messageCount = conversation?.messages.length ?? 0;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
    const chatWindow = windowRef.current;
    if (!chatWindow || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting));
    observer.observe(chatWindow);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !isInView || !messageCount) return;
    const isTyping = cursor.character < characterCount;
    const hasNextMessage = cursor.message + 1 < messageCount;
    const delay = isTyping ? characterDelay : hasNextMessage ? messageDelay : conversationDelay;

    const timer = window.setTimeout(() => {
      if (isTyping) {
        setCursor({ ...cursor, character: cursor.character + 1 });
      } else if (hasNextMessage) {
        setCursor({ ...cursor, message: cursor.message + 1, character: 0 });
      } else {
        setCursor({
          conversation: (cursor.conversation + 1) % conversations.length,
          message: 0,
          character: 0,
        });
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [characterCount, conversations.length, cursor, isInView, isPlaying, messageCount]);

  useEffect(() => {
    const list = messagesRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [cursor]);

  if (!conversation) return null;

  return (
    <div ref={windowRef} className="p-fin-chat-window p-fin-live-chat" aria-label={teamName + "のライブチャット"}>
      <aside className="p-fin-chat-window__sidebar">
        <div className="p-fin-chat-window__lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="p-fin-chat-window__team">{teamName}</p>
        <p className="p-fin-chat-window__label">チャンネル</p>
        <ul className="p-fin-chat-window__channels">
          <li className="is-active"># 業務連携</li>
        </ul>
      </aside>
      <div className="p-fin-chat-window__main">
        <div className="p-fin-chat-window__bar">
          <div>
            <span>ライブチャット</span>
            <p className="p-fin-live-chat__topic">{conversation.title}</p>
          </div>
          <button type="button" onClick={() => setIsPlaying((playing) => !playing)}>
            {isPlaying ? "一時停止" : "再生"}
          </button>
        </div>
        <ol ref={messagesRef} className="p-fin-chat-window__messages" tabIndex={0} aria-label="発言履歴">
          {conversation.messages.slice(0, cursor.message + 1).map(({ speaker, to, cc, text }, index) => {
            const person = getParticipant(speaker);
            const fullText = expandMentions(text);
            const visibleText = index === cursor.message
              ? characters.slice(0, cursor.character).join("")
              : fullText;
            const paragraphs = fullText.split("\n\n");
            return (
              <li
                className={person
                  ? `p-fin-chat-window__message p-fin-chat-window__message--${person.kind}`
                  : "p-fin-live-chat__note"}
                key={`${cursor.conversation}-${index}`}
              >
                {person && <Portrait person={person} directory={directory} />}
                <div className="p-fin-chat-window__body">
                  {person && (
                    <div className="p-fin-chat-window__byline">
                      {person.name}（{person.badge.toUpperCase()}）
                    </div>
                  )}
                  <div className="p-fin-live-chat__address">
                    {renderMentionLine(to)}
                    {!!cc?.length && renderMentionLine(cc, true)}
                  </div>
                  {visibleText.split("\n\n").map((paragraph, paragraphIndex) => (
                    <p className="p-fin-chat-window__text" key={paragraphIndex}>
                      {renderParagraph(paragraphs[paragraphIndex], paragraph.length)}
                    </p>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
