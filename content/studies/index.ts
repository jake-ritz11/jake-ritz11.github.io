import type { ComponentType } from "react";
import { AgentInterface } from "./agent-interface";
import { CardCollectionApp } from "./card-collection-app";
import { DerbyCreek } from "./derby-creek";
import { Keystone } from "./keystone";

/** Each project page's body, by project slug. */
export const STUDIES: Record<string, ComponentType> = {
  keystone: Keystone,
  "agent-interface": AgentInterface,
  "derby-creek": DerbyCreek,
  "card-collection-app": CardCollectionApp,
};

