import {
  skincareHeroSuggestions,
  skincareContent,
} from "./skincareContent";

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
};

export default skincareData;