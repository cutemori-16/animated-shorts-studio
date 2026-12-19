import React from "react";
import { Composition } from "remotion";
import { TheLastVote, THE_LAST_VOTE_FRAMES } from "./videos/the-last-vote/TheLastVote2D";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TheLastVote"
    component={TheLastVote}
    durationInFrames={THE_LAST_VOTE_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
);
