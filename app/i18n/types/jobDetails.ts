import type { JobRegion } from './jobListing';

export type JobDetails = { [key: string]: JobDetail };

export interface JobDetail {
  region: JobRegion;
  title: string;
  description: string;
  responsibilities: string[];
  minQualifications: string[];
  desiredSkills: string[];
  hours: string[];
  questions: string[];
}
