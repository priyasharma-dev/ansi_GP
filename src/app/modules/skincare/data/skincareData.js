import {
  skincareHeroSuggestions,
  skincareContent,
} from "./skincareContent";

import SkincareSearchExperience from "../components/SkincareSearchExperience";
import SkincareResponse from "../components/SkincareResponse";

export function getSkincareHeroSuggestions() {
  return skincareHeroSuggestions;
}

export function getSkincareSearchExperienceContent() {
  return skincareContent;
}

const skincareData = {
  getHeroSuggestions: getSkincareHeroSuggestions,

  getSearchExperienceContent:
    getSkincareSearchExperienceContent,

  ContentComponent: SkincareSearchExperience,

  ResponseComponent: SkincareResponse,
};

export default skincareData;