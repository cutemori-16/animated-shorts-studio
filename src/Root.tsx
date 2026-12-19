import React from "react";
import { Composition, useCurrentFrame } from "remotion";
import { AbsoluteFill } from "remotion";
import { TheLastVote, THE_LAST_VOTE_FRAMES, Opening30s } from "./videos/the-last-vote/TheLastVote";

const TheLastVoteOpening30s: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Opening30s frame={frame} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="TheLastVote"
      component={TheLastVote}
      durationInFrames={THE_LAST_VOTE_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="TheLastVoteOpening30s"
      component={TheLastVoteOpening30s}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
