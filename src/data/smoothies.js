import blueberryImage from '../../assets/blueberry-removebg-preview.png';
import kiwiImage from '../../assets/kiwi-removebg-preview.png';
import mangoImage from '../../assets/mango-removebg-preview.png';
import orangeImage from '../../assets/orange-removebg-preview.png';
import strawberryImage from '../../assets/strawberry-removebg-preview.png';

export const SMOOTHIES = [
  {
    id: 'mango',
    name: 'Mango Sunset',
    thaiName: 'มะม่วงน้ำดอกไม้',
    price: 6.5,
    fruitType: 'mango',
    image: mangoImage,
    tagline: 'Sweet golden mango blended with creamy yoghurt & sear seeds',
    headerGradient:
      'linear-gradient(135deg, #FFF3B0 0%, #FFC947 48%, #FF9F1C 100%)',
    cupColors: {
      top: '#FFE066',
      middle: '#FFBE2E',
      bottom: '#F58A07',
      foam: '#FFF7D6',
      straw: '#EA4325',
      glow: 'rgba(255, 190, 46, 0.42)',
      seed: '#7A4E1D',
    },
  },
  {
    id: 'cranberry',
    name: 'Ruby Cranberry',
    thaiName: 'แครนเบอร์รีแดง',
    price: 7.0,
    fruitType: 'cranberry',
    image: strawberryImage,
    tagline: 'Tart ruby cranberries whipped with fresh milk & honey yoghurt',
    headerGradient:
      'linear-gradient(135deg, #FFD6DE 0%, #FF6B8B 50%, #C9184A 100%)',
    cupColors: {
      top: '#FF8FA3',
      middle: '#E63956',
      bottom: '#A4133C',
      foam: '#FFE5EC',
      straw: '#FFF3B0',
      glow: 'rgba(230, 57, 86, 0.38)',
      seed: '#4A0E1C',
    },
  },
  {
    id: 'blueberry',
    name: 'Blueberry Acai',
    thaiName: 'บลูเบอร์รีอาซาอิ',
    price: 7.5,
    fruitType: 'blueberry',
    image: blueberryImage,
    tagline: 'Wild antioxidant blueberries swirled with chilled organic milk',
    headerGradient:
      'linear-gradient(135deg, #E2D4FF 0%, #9D6BFF 48%, #5B21B6 100%)',
    cupColors: {
      top: '#C4B5FD',
      middle: '#7C3AED',
      bottom: '#4C1D95',
      foam: '#F3E8FF',
      straw: '#FDE047',
      glow: 'rgba(124, 58, 237, 0.38)',
      seed: '#2E1065',
    },
  },
  {
    id: 'kiwi',
    name: 'Emerald Kiwi',
    thaiName: 'กีวีกรีนเฟรช',
    price: 6.8,
    fruitType: 'kiwi',
    image: kiwiImage,
    tagline: 'Zesty green kiwi paired with probiotic yoghurt & sear seeds',
    headerGradient:
      'linear-gradient(135deg, #D9F99D 0%, #84CC16 50%, #2A6F3B 100%)',
    cupColors: {
      top: '#BEF264',
      middle: '#65A30D',
      bottom: '#2F6F31',
      foam: '#ECFCCB',
      straw: '#F97316',
      glow: 'rgba(101, 163, 13, 0.38)',
      seed: '#1A2E05',
    },
  },
  {
    id: 'strawberry',
    name: 'Berry Rosé',
    thaiName: 'สตรอว์เบอร์รีโยเกิร์ต',
    price: 6.9,
    fruitType: 'strawberry',
    image: strawberryImage,
    tagline: 'Ripe garden strawberries & silky yoghurt for bright daily energy',
    headerGradient:
      'linear-gradient(135deg, #FFE4E6 0%, #FB7185 50%, #E11D48 100%)',
    cupColors: {
      top: '#FDA4AF',
      middle: '#F43F5E',
      bottom: '#BE123C',
      foam: '#FFF1F2',
      straw: '#2A5934',
      glow: 'rgba(244, 63, 94, 0.38)',
      seed: '#6B1228',
    },
  },
  {
    id: 'orange',
    name: 'Citrus Tangerine',
    thaiName: 'ส้มยูซุทรอปิคอล',
    price: 6.5,
    fruitType: 'orange',
    image: orangeImage,
    tagline: 'Sun-ripened tangerine citrus & velvety milk with sear crunch',
    headerGradient:
      'linear-gradient(135deg, #FFEDD5 0%, #FB923C 50%, #EA580C 100%)',
    cupColors: {
      top: '#FDBA74',
      middle: '#F97316',
      bottom: '#C2410C',
      foam: '#FFF7ED',
      straw: '#2A5934',
      glow: 'rgba(249, 115, 22, 0.4)',
      seed: '#7C2D12',
    },
  },
];
