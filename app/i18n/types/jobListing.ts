export type JobRegion = 'US' | 'UAE' | 'JP';

export interface JobListing {
  regions: Record<JobRegion, string>;
  jobList: Job[];
  title: {
    before: string;
    highlight: string;
    after: string;
  };
  tag: string;
  subtitle: string;
  positiontitle: string;
  positionsubtitle: string;
  titlebuttonText: string;
  modal: JobModal;
  applyButtonText: string;
  jobDetailSectionTitles: JobDetailSectionTitles;
  Banner: Banner;
  placeholder: string;
}

export interface Job {
  category: string;

  positions: JobPosition[];
}

export interface JobModal {
  closeLabel: string;
  text: string;
  yes: string;
  no: string;
}

interface JobPosition {
  title: string;
  remote: string;
  id: string | number;
  region: JobRegion;
}

interface JobDetailSectionTitles {
  responsibilities: string;
  desiredSkills: string;
  minQualifications: string;
  hours: string;
  questions: string;
  applyButtonText: string;
}
interface Banner {
  title: string;
  text: string;
  buttonText: string;
  contactTitle: string;
  emailText: string;
  closeText: string;
  url: string;
}
