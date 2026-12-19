import React from "react";
import {Composition} from "remotion";
import {TheLastVote, THE_LAST_VOTE_FRAMES} from "./videos/the-last-vote/TheLastVote";
import {InThisTown, InThisTownReview, IN_THIS_TOWN_FRAMES} from "./videos/in-this-town/InThisTown";
import {HeroModelReview} from "./videos/in-this-town-havenwood/HeroCharacter";
import {MrsWrenReview} from "./videos/in-this-town-havenwood/MrsWrenCharacter";
import {HavenwoodFilmPreview} from "./videos/in-this-town-havenwood/HavenwoodFilm";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TheLastVote" component={TheLastVote} durationInFrames={THE_LAST_VOTE_FRAMES} fps={30} width={1080} height={1920}/>
    <Composition id="InThisTown" component={InThisTown} durationInFrames={IN_THIS_TOWN_FRAMES} fps={30} width={1080} height={1920}/>
    <Composition id="InThisTownReview" component={InThisTownReview} durationInFrames={240} fps={30} width={1080} height={1920}/>
    <Composition id="HavenwoodHeroReview" component={HeroModelReview} durationInFrames={180} fps={30} width={1920} height={1080}/>
    <Composition id="MrsWrenReview" component={MrsWrenReview} durationInFrames={180} fps={30} width={1920} height={1080}/>
    <Composition id="HavenwoodFilmPreview" component={HavenwoodFilmPreview} durationInFrames={360} fps={60} width={1080} height={1920}/>
  </>
);
