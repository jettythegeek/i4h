import { postType } from "./post";
import { addressType, linkType, richTextType, seoType } from "./shared";
import { siteSettingsType } from "./siteSettings";
import { homePageType } from "./homePage";
import { standardPageType } from "./standardPage";
import { programType } from "./program";
import { givingPageType } from "./givingPage";

export const schemaTypes = [seoType, linkType, richTextType, addressType, siteSettingsType, homePageType, standardPageType, programType, givingPageType, postType];
