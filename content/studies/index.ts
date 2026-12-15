import type { ComponentType } from "react";
import { AgentInterface } from "./agent-interface";
import { CardCollectionApp } from "./card-collection-app";
import { DerbyCreek } from "./derby-creek";
import { Keystone } from "./keystone";
import { AgentInterfaceLong } from "./long/agent-interface";
import { CardCollectionAppLong } from "./long/card-collection-app";
import { DerbyCreekLong } from "./long/derby-creek";
import { KeystoneLong } from "./long/keystone";

/** Each case study's body, by project slug. */
export const STUDIES: Record<string, ComponentType> = {
  keystone: Keystone,
  "agent-interface": AgentInterface,
  "derby-creek": DerbyCreek,
  "card-collection-app": CardCollectionApp,
};

/** The long version of each case study, by project slug. */
export const STUDIES_LONG: Record<string, ComponentType> = {
  keystone: KeystoneLong,
  "agent-interface": AgentInterfaceLong,
  "derby-creek": DerbyCreekLong,
  "card-collection-app": CardCollectionAppLong,
};
