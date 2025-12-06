import { NextResponse } from 'next/server';
import { Yokai } from '@/shared/api/types';

const mockYokai: Yokai[] = [
  {
    id: '1',
    name: 'Kitsune',
    threatLevel: 'Medium',
    location: 'Shibuya',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Oni',
    threatLevel: 'High',
    location: 'Shinjuku',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Tengu',
    threatLevel: 'Low',
    location: 'Ueno',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Kappa',
    threatLevel: 'Critical',
    location: 'Asakusa',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Yuki-onna',
    threatLevel: 'Medium',
    location: 'Roppongi',
    status: 'Active',
  },
  {
    id: '6',
    name: 'Nue',
    threatLevel: 'High',
    location: 'Harajuku',
    status: 'Active',
  },
  {
    id: '7',
    name: 'Tanuki',
    threatLevel: 'Low',
    location: 'Ginza',
    status: 'Active',
  },
  {
    id: '8',
    name: 'Jorogumo',
    threatLevel: 'Critical',
    location: 'Akihabara',
    status: 'Active',
  },
  {
    id: '9',
    name: 'Kodama',
    threatLevel: 'Low',
    location: 'Yoyogi',
    status: 'Active',
  },
  {
    id: '10',
    name: 'Rokurokubi',
    threatLevel: 'Medium',
    location: 'Ikebukuro',
    status: 'Active',
  },
  {
    id: '11',
    name: 'Nurikabe',
    threatLevel: 'High',
    location: 'Shibuya',
    status: 'Active',
  },
  {
    id: '12',
    name: 'Mokumokuren',
    threatLevel: 'Low',
    location: 'Shimokitazawa',
    status: 'Active',
  },
  {
    id: '13',
    name: 'Kuchisake-onna',
    threatLevel: 'Critical',
    location: 'Nakano',
    status: 'Active',
  },
  {
    id: '14',
    name: 'Bake-kujira',
    threatLevel: 'High',
    location: 'Tsukiji',
    status: 'Active',
  },
  {
    id: '15',
    name: 'Akaname',
    threatLevel: 'Low',
    location: 'Kichijoji',
    status: 'Active',
  },
];

export async function GET() {
  return NextResponse.json(mockYokai);
}

