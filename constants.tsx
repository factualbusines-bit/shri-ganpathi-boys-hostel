
import { Shield, Zap, Wifi, Utensils, Droplet, Thermometer } from 'lucide-react';
import React from 'react';

export const FACILITIES = [
  { id: '1', title: '24x7 Power Backup', icon: <Zap className="w-8 h-8 text-blue-600" /> },
  { id: '2', title: 'CCTV Protection', icon: <Shield className="w-8 h-8 text-blue-600" /> },
  { id: '3', title: 'Water Cooler', icon: <Thermometer className="w-8 h-8 text-blue-600" /> },
  { id: '4', title: 'RO Water', icon: <Droplet className="w-8 h-8 text-blue-600" /> },
  { id: '5', title: 'Free Wi-Fi', icon: <Wifi className="w-8 h-8 text-blue-600" /> },
  { id: '6', title: 'Hygienic & Home-Made Food', icon: <Utensils className="w-8 h-8 text-blue-600" /> },
];

export const REVIEWS = [
  {
    name: "SONU KUMAR",
    text: "Awesome environment for student. Truly felt like a home away from home.",
    rating: 5
  },
  {
    name: "Shubham Saurav",
    text: "Everyone is supportive especially the owner Sumit Kumar. Best management in Patna.",
    rating: 5
  },
  {
    name: "Digvijay Prabhakar",
    text: "Very good accommodation. The food quality is excellent and hygienic.",
    rating: 4
  }
];

export const GALLERY = [
  { id: '1', url: 'https://octoclean.com/wp-content/uploads/2023/08/Dorm-Cleaning-OctoClean-Checklist.jpeg', alt: 'Clean Hostel Dorm Room' },
  { id: '2', url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800', alt: 'Comfortable Beds' },
  { id: '3', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', alt: 'Peaceful Study Area' },
  { id: '4', url: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80&w=800', alt: 'Dining Area' },
  { id: '5', url: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800', alt: 'Modern Security Systems' },
  { id: '6', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800', alt: 'Shared Space' },
  { id: '7', url: 'https://lh3.googleusercontent.com/p/AF1QipOnbw-juoEWJE9zCejt63EY4J1EwuEatpVCQaKo=s1360-w1360-h1020-rw', alt: 'Our Hostel' },
  { id: '8', url: 'https://lh3.googleusercontent.com/p/AF1QipNBzqZQG0VViyD3EUb_gVEwPlPRiS-U2aRllxS8=s1360-w1360-h1020-rw', alt: 'Our Hostel' },
  { id: '9', url: 'https://lh3.googleusercontent.com/p/AF1QipME3upd251Jq9YH8vuffQOvPhWHPuyT82PtcwmA=s1360-w1360-h1020-rw', alt: 'Our Hostel' },
  { id: '10', url: 'https://lh3.googleusercontent.com/p/AF1QipPmg-vd0Az8V7rM1N8phQdLC3dpkeYUebpmJtqk=s1360-w1360-h1020-rw', alt: 'Our Hostel' },
  { id: '11', url: 'https://lh3.googleusercontent.com/p/AF1QipNsYssY1DBy3-SIK0JKGnaC8bcDXZyLyl3LlJT0=s1360-w1360-h1020-rw', alt: 'Our Hostel' }
];

export const CONTACT_INFO = {
  phone: "070047 11094",
  phoneRaw: "7004711094",
  address: "Road No. 2, Ghrounda, Patna, Bihar 800016",
  hours: "Open – Closes 10 PM",
  googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.5434193561633!2d85.156158!3d25.5868289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed59a11a88b209%3A0xc3f920f699564f89!2sRoad%20No.%202%2C%20Ghrounda%2C%20Patna%2C%20Bihar%20800016!5e0!3m2!1sen!2sin!4v1715432000000!5m2!1sen!2sin"
};
