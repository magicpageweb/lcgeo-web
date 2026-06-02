/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  title: string;
  services: string[];
  highlight?: string;
  description: string;
  badge?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  iconName: string;
  description: string;
  details: ServiceDetail;
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  address: string;
  emails: string[];
  phone: string;
  whatsappLink: string;
}
