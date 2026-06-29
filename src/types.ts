export interface Service {
  id: string;
  name: string;
  description: string;
  iconName: string; // Will map to a Lucide Icon
  imagePlaceholder?: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface WorkStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  location: string;
  serviceNeeded: string;
  description: string;
  imageUrl?: string; // Data URL for mockup upload
  preferredDate: string;
  status: 'Pending' | 'Confirmed' | 'Assigned' | 'Completed';
  groupLeaderName?: string;
  createdAt: string;
}
