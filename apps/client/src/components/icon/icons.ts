import Globe from "./icons/globe.svg";
import Home from "./icons/home.svg";

import GitHub from "./icons/github.svg";
import LinkedIn from "./icons/linkedin.svg";

import Arm from "./icons/arm.svg";
import Connio from "./icons/connio.svg";
import EFResearch from "./icons/ef-research.svg";
import FundraiseUp from "./icons/fundraise-up.svg";
import PostcardAndTag from "./icons/postcard-and-tag.svg";

export const ESocialIcon = {
	github: GitHub,
	linkedIn: LinkedIn,
} as const;

export const EIcon = {
	home: Home,
	globe: Globe,
	...ESocialIcon,

	arm: Arm,
	connio: Connio,
	efResearch: EFResearch,
	fundraiseUp: FundraiseUp,
	postcardAndTag: PostcardAndTag,
} as const;
