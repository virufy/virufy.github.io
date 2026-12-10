import { type I18nData } from '../types';
import ai from './ai';
import amilsStory from './amilsStory';
import cookieModal from './cookiemodal';
import faq from './faq';
import footer from './footer';
import fukuoka from '../ja/fukuoka';
import home from './home';
import jobDetails from './jobDetails';
import jobListing from './jobListing';
import leadership from './leadership';
import navbar from './navbar';
import oneYoungWorld from './oneYoungWorld';
import paper from '../en/paper';
import people from './people';
import publications from './publications';
import shareYourCough from './shareYourCough';
import story from './story';
import supporters from './supporters';
import teamLeads from './teamLeads';
import donate from './donate';
import blogPosts, { blogPageContent } from './blogPosts';
import sevenNews from './news';
import press from './press';

const arMetadata: I18nData = {
  ai,
  amilsStory,
  cookieModal,
  faq,
  footer,
  fukuoka,
  home,
  jobDetails,
  jobListing,
  leadership,
  navbar,
  oneYoungWorld,
  paper,
  people,
  story,
  publications,
  shareYourCough,
  supporters,
  teamLeads,
  donate,
  blogPosts: {
    blogPosts,
    blogPageContent,
  },
  sevenNews,
  press,
};

export default arMetadata;
