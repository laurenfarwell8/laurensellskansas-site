// Full Zillow reviews, word for word from LF-SITE-COPY-revised.md. The only change is a space
// added where two sentences ran together. Don't trim or reword them: the Fort Riley and
// Reviews pages say they are full and unedited.
export interface Review { quote: string; who: string }

export const reviews = {
  ashley: {
    who: 'Ashley B.',
    quote: "Lauren did an amazing job at helping us find a home. It was our first home buying experience and we did it remotely. She was very thorough and helpful during the video walk throughs. She made it very easy to communicate with her over phone or text. Was even willing to stop by and check on our house for us until we were able to move in. Lauren is very knowledgeable and accommodating making our experience seamless.",
  },
  dakota: {
    who: 'Dakota M.',
    quote: "We cannot say enough good things about our experience working with Lauren! As first time homebuyers, we went into the process not knowing a whole lot about what to expect, but she made everything feel so easy, stress free, and genuinely fun. She was always responsive, knowledgeable, helpful, and made sure we understood everything along the way. It was clear that she truly had our best interests at heart. We couldn’t have asked for a better person to walk through this experience with. We had the absolute best time working with her, and honestly, we feel like we walked away with more than just a new home — we gained a friend along the way. We would recommend her a thousand times over to anyone looking to buy or sell a home!",
  },
  lindsey: {
    who: 'Lindsey B.',
    quote: "If you’re in the market for a realtor, don’t hesitate to choose Lauren Farwell! Lauren helped us buy a house ahead of a move, while we were still living out of state. Lauren provided detailed video tours, helpful area information, inspection scheduling, repair coordination and every other thing we needed to find a solid house in a family friendly community during a competitive season. Lauren is a prompt, clear communicator. She is knowledgeable, patient with questions, generous with her time, highly professional, and enjoyable to work with. We are so thankful for her help in making the entire home-buying process easy.",
  },
  josh: {
    who: 'Josh E.',
    quote: "I bought my home with Lauren Farwell as my realtor, I recommended her to multiple friends, and I sold my home with Lauren. Simply put, she is fantastic on both a personal and professional level. She listens to your wants and needs, she works to accommodate your schedule, and if asked she will provide outstanding advice as if she were an old friend. I absolutely recommend her to anyone looking in the housing market in the area.",
  },
  jacob: {
    who: 'Jacob M.',
    quote: "Lauren went above and beyond to help me sell my home in Manhattan, KS. She was always courteous, professional, and quick to respond to any questions I had. She provided me with market insight and great recommendations for improving my home before placing it on the market!",
  },
  zac: {
    who: 'Zac S.',
    quote: "Lauren is simply THE choice of realtor in the Manhattan area. As a first time homebuyer moving from Georgia, I was nervous about the process and finding the right home for my girlfriend and I. Lauren was available, willing, communicated effectively, and really paid attention to our wants and desires. She worked tirelessly, often late in the evening, and on weekends to fit my demanding schedule as an officer in the Army. FaceTimes, pictures, detailed messages about the neighborhood and area surrounding the homes… you name it, Lauren did it. If you want the best deal at the right price, at the right time, in the right home… go with Lauren. When and if it comes time to sell, Lauren is 100% who I will be using. Forever thankful for her hard work! Could not be happier!",
  },
  chelsey: {
    who: 'Chelsey W.',
    quote: "Hands down best realtor in the area! As a first time home buyer Lauren was so helpful, she talked me through every situation and scenario. You cannot go wrong with her and I’ll forever be grateful I was able to find her!",
  },
  monique: {
    who: 'Monique E.',
    quote: "My spouse and I recently purchased a beautiful home in downtown Manhattan, KS. Even though we were coming from out of state and had only been to Manhattan once before, Lauren helped us find and close on the perfect home in less than 4 weeks—4 weeks that also happened to include the Christmas holiday. Her local knowledge and community connections were pivotal in securing a lender, working through inspections, and negotiating with the seller. I really don’t know how she did it. Lauren was straightforward, flexible, and oh so patient—even when things got stressful. We truly felt supported throughout the entire process. From hundreds of miles away, I was confident in Lauren and therefore confident it would all work out, despite the chaos. If you’re looking for or selling a home in the Manhattan, KS or surrounding areas, I highly recommend reaching out to Lauren Farwell. I couldn’t be more grateful for her guidance and support, and I’m sure you’ll end up feeling the same.",
  },
  kyle: {
    who: 'Kyle K.',
    quote: "Lauren did an amazing job. She went above and beyond what a real estate agent is supposed to do. With me and my wife being located in another state, she did a fantastic job of keeping us tied into the process the entire time. She was extremely responsive and managed the whole process meticulously. If you’re looking for a real estate agent that is trust worthy, dependable and personable, Lauren is just that.",
  },
  blake: {
    who: 'Blake W.',
    quote: "Lauren is an amazing realtor! We were recommended to her by family members. She helped us to find our first home and made the home buying process (fairly) stress free! Lauren advocated for us, helped us negotiate with sellers, and worked with our budget and goals in mind! We would recommend Lauren to anyone who is shopping for their first home or tenth house!",
  },
  linnea: {
    who: 'Linnea R.',
    quote: "We had an excellent experience working with Lauren Farwell to sell our home. From start to finish, she was knowledgeable, responsive, and genuinely invested in helping us achieve the best possible outcome. Her first visit to our house she had everything prepared and was ready to list our house. Her guidance throughout the process made selling our home feel much less stressful, and she was always available to answer questions and provide expert advice. Thanks to Lauren’s marketing strategy and strong communication, our home sold quickly and smoothly. We truly appreciated her professionalism, honesty, and dedication every step of the way. We would highly recommend Lauren Farwell to anyone looking to buy or sell a home!",
  },
} satisfies Record<string, Review>;
