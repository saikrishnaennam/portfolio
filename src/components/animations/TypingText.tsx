"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface TypingTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
  cursorClassName?: string;
}

export function TypingText({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1800,
  className,
  cursorClassName,
}: TypingTextProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const fullWord = words[currentWordIndex];

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing forward
          setCurrentText(fullWord.slice(0, currentText.length + 1));
          if (currentText.length + 1 === fullWord.length) {
            // Finished word, pause before delete
            setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          // Deleting backward
          setCurrentText(fullWord.slice(0, currentText.length - 1));
          if (currentText.length - 1 === 0) {
            setIsDeleting(false);
            setCurrentWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={cn("inline-flex items-center font-mono", className)}>
      <span>{currentText}</span>
      <span
        className={cn(
          "inline-block w-[2px] h-[1em] ml-1 bg-[#C4FF4D] animate-[pulse_1s_infinite]",
          cursorClassName
        )}
      />
    </span>
  );
}
