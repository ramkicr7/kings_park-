import { Fragment } from "react";

export function Lettering({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <i className="motion-word" aria-hidden="true">
            {Array.from(word).map((letter, j) => (
              <em key={j}>{letter}</em>
            ))}
          </i>
        </Fragment>
      ))}
    </>
  );
}
