import type React from 'react';

export interface InfoPageData {
  title: string;
  subtitle?: React.ReactNode;
  layout?: 'default' | 'grid';
  sections: {
    heading?: string;
    icon?: React.ElementType;
    content: React.ReactNode;
  }[];
}

export interface ServiceInfoData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  gallery?: string[];
  actionText: string;
  onAction: () => void;
}
