import { AboutContent } from './about.types';

export class AboutService {
  private static instance: AboutService;

  private constructor() {}

  static getInstance(): AboutService {
    if (!AboutService.instance) {
      AboutService.instance = new AboutService();
    }
    return AboutService.instance;
  }

  getAboutContent(): AboutContent {
    return {
      title: 'About SARTOR',
      description: 'What should fit have to do with great fashion? Everything. Yet for years, buying clothes online has meant guessing your size, hoping for the best, and shipping back what doesn\'t work. Sartor is the made-to-measure fashion platform, founded in 2020 to bring trust and precision to the fashion community. Our integrated measurement technology lets customers worry less about fit and focus on the occasion. At Sartor, we believe fashion shopping online should be stress-free and enjoyable, with garments made to your measurements by independent designers and tailors who take pride in their craft.',
      
      mission: {
        title: 'MISSION',
        description: 'Our mission is to be the world\'s favorite destination for made-to-measure fashion. We give independent designers and tailors the platform, tools, and support they need to grow their businesses and thrive, from our smartphone measurement technology to a storefront that puts their craft in front of a global audience. We sell convenience and peace of mind: when you shop with us, you never have to wonder whether it will fit. Every order is cut to your measurements, made by a real maker, and built to be worn for years, not returned.'
      },

      vision: {
        title: 'Vision',
        description: '"A tailored and unique outfit in every wardrobe in the world, where standard sizes are the exception, not the rule."'
      },
      
      model: {
        title: 'Our Model Is Revolutionizing ecommerce',
        description: [
          'As e-commerce sales of apparel are increasing companies are looking for solutions to help customers find their perfect fit when ordering online. Body measurement technology is an emerging field that allows consumers to accurately measure their body dimensions with a smartphone. 3D body scanning apps utilize consumers\' photos to calculate the circumference and length of each body part to provide shoppers with precise measurements.',
          'Research expects product return rates could decline as the accuracy of these camera-based solutions improves and retailers leverage the data to create better fitting fashion.',
          'Lower return rates also mean reduced costs and lower carbon emissions for retailers with fewer returned items to ship.'
        ],
        image: '/gallery/img/5.png'
      },
      
      authenticity: {
        title: 'Authenticity Is Everything To Us',
        description: 'Every designer and tailor on Sartor is vetted before their first listing goes live. We review craftsmanship, materials, and workshop practices so that every made-to-measure piece you order meets the standard we\'d want for ourselves. From the first sketch to the final stitch, you know who made your garment, where it was made, and what went into it. No mass production, no middlemen, no compromises.',
        image: '/gallery/img/6.png'
      },
      
      sustainability: {
        title: 'We\'re Making Luxury Sustainable',
        description: 'Nearly 30% of e-commerce purchases are returned, and in fashion the rate is often higher, usually because the size is wrong. Those returns cost retailers millions in extra shipping and leave shoppers frustrated. With SartorGuide, our smartphone-based measurement solution, customers capture their body dimensions from a few photos, and our brand partners have seen returns drop by as much as 80%. Fewer returns means fewer shipments, less waste, and far less unwanted clothing ending up in landfills. Made-to-measure isn\'t just better fit. It\'s a fundamentally more sustainable way to make fashion.'
      },
      
      brands: {
        title: 'We\'re Building REAL BRANDS',
        description: 'Behind every Sartor order is an independent brand with a name, a story, and a workshop. We\'re looking for talented, innovative designers, tailors, and thinkers eager to build a career and a label on one of the fastest-growing made-to-measure fashion platforms in the world.',
        image: '/gallery/img/gallery1/gallery-1.jpg',
        buttonText: 'Learn more',
        buttonLink: 'https://lolaguild.com'
      }
    };
  }
}