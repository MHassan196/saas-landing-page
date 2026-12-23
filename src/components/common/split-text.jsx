import React from "react";

/**
 * Text split into masked words, so each word can rise into view from behind
 * its mask. Animate the `.split-word` elements. Real spaces stay in the DOM so
 * the text reads naturally to assistive tech.
 */
export const SplitWords = ({ text, accent, accentClassName = "" }) => {
  const words = text.split(" ");
  return words.map((word, i) => (
    <React.Fragment key={`${word}-${i}`}>
      <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] pr-[0.06em] align-top">
        <span className="split-word inline-block">
          {word === accent ? <em className={accentClassName}>{word}</em> : word}
        </span>
      </span>
      {i < words.length - 1 ? " " : null}
    </React.Fragment>
  ));
};

/**
 * Text split into single characters (animate `.split-char`). Words stay
 * unbroken across lines. Screen readers get the plain text instead.
 */
export const SplitChars = ({ text, accent, accentClassName = "" }) => {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const chars = [...word].map((char, j) => (
            <span key={j} className="split-char inline-block">
              {char}
            </span>
          ));
          return (
            <React.Fragment key={`${word}-${i}`}>
              <span className="inline-block whitespace-nowrap">
                {word === accent ? <em className={accentClassName}>{chars}</em> : chars}
              </span>
              {i < words.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </span>
    </>
  );
};
