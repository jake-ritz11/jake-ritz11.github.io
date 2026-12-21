import type { ComponentType } from "react";
import { AgentInterface } from "./agent-interface";
import { CardCollectionApp } from "./card-collection-app";
import { DerbyCreek } from "./derby-creek";
import { FastLongTranscript } from "./fast-long-transcript";
import { InterfaceStudies } from "./interface-studies";
import { Keystone } from "./keystone";
import { QuestionCard } from "./question-card";
import { ReleaseNotesCms } from "./release-notes-cms";
import { StreamingMarkdown } from "./streaming-markdown";

/** Each project page's body, by project slug. */
export const STUDIES: Record<string, ComponentType> = {
  "interface-studies": InterfaceStudies,
  "question-card": QuestionCard,
  "release-notes-cms": ReleaseNotesCms,
  "fast-long-transcript": FastLongTranscript,
  "streaming-markdown": StreamingMarkdown,
  keystone: Keystone,
  "agent-interface": AgentInterface,
  "derby-creek": DerbyCreek,
  "card-collection-app": CardCollectionApp,
};

