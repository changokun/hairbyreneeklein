import React from 'react';
import Icon from '@/components/ui/AppIcon';
import siteContent from '@/data/siteContent.json';
import ReviewsGrid, { Stars } from './ReviewsGrid';

const breakdown = [
  { stars: 5, pct: 100 },
  { stars: 4, pct: 0 },
  { stars: 3, pct: 0 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];


const reviews = [
  {
    name: 'Hannah Cartwright',
    service: '',
    date: '01/01/2019',
    quote:
      'I have very thick, curly hair and I am very picky and did a lot of research before… Best at color was Renee. Would ABSOLUTELY recommend…',
    ref: 'https://maps.app.goo.gl/Yc5KaCCetUJvhDL56'
  },
  {
    name: 'Lori White',
    service: '',
    date: '01/01/2024',
    quote: 'I had my first appointment … today, and it was an absolute delight! Renee took care of my hair, providing a thorough wash, a meticulous cut, and a fabulous blowout. From the moment I walked in, the ambiance of the salon set a relaxing and welcoming tone, making me feel right at home.\nRenee was incredibly professional and attentive, ensuring that every detail was perfect and that I was comfortable throughout my visit. She listened to what I wanted and executed it flawlessly, giving me a look that truly exceeded my expectations. The end result was nothing short of stunning – I left the salon feeling refreshed and revitalized.\n…I’m already looking forward to my next appointment with Renee and would highly recommend her … to anyone seeking a top-notch hair experience!',
    ref: 'https://maps.app.goo.gl/sgy19DH3cSamCBiRA'
  },
  {
    name: 'Katie Leiss',
    service: 'Hair coloring, Hair extensions, Hairstyling',
    date: '01/01/2021',
    quote: '…Every visit has been excellent, I always leave feeling more relaxed, and more confident. Renee gave me a beautiful balayage and cut, and was amazingly quick! It’s evident she has a ton of knowledge and skill. Can’t wait to come back!',
    ref: 'https://maps.app.goo.gl/z7HV68W7nSzutWFm8'
  },
  {
    name: 'Lauren Sohacki',
    service: '',
    date: '01/01/2019',
    quote: 'Renee did such an amazing job! I got bangs for the first time (which I was honestly a little nervous about) and she completely put me at ease. I love how my hair turned out PLUS she gave me lots of great tips on how to style and care for my bangs. … I definitely plan to go back.',
    ref: 'https://maps.app.goo.gl/qXHzhuAy3fT7SrtP6'
  },
  {
    name: 'Viviann Quintanilla',
    service: 'Balayage, Haircut',
    date: '01/01/2022',
    quote: 'Renee has been cutting my hair for the last two years and she has done a phenomenal job thus far. I almost didn’t want to get my hair cut while she was out on maternity leave. I always look forward to all my appointments and always leave the salon satisfied.',
    ref: 'https://maps.app.goo.gl/HA6MziJ3xB7Amvue6'
  },
  {
    name: 'Kitty Shanahan',
    service: '',
    date: '01/01/2019',
    quote: 'Started coming here in February, and it is my new favorite place to go! I always have Renee. She is always so professional and positive. I love coming here! One of my favorite parts is having to get my hair shampooed and conditioned: the head massage is absolutely amazing. Truly a therapeutic experience!',
    ref: 'https://maps.app.goo.gl/yWbdc3DcTHv3QLEB9'
  },
  {
    name: 'Elizabeth Coyle',
    service: 'Balayage, Hair coloring, Haircut, Hair highlighting',
    date: '01/01/2023',
    quote: 'I love seeing Renee here for my balayage and haircut every few month! She is amazing and definitely one of the best stylists I’ve ever met. She is also extremely kind and has a beautiful heart. …Renee is a Gem … and so talented!!!! I will go to her FOREVER',
    ref: 'https://maps.app.goo.gl/fry7dBvps1BkwjMeA'
  },
  {
    name: 'K P',
    service: 'Blowouts, Bang trim, Haircut, Hairstyling, Balayage',
    date: '01/01/2023',
    quote: 'Renee cut my hair for the first time. I have just moved here from South Mississippi and had the same hair stylist for 10+ years, so worried that someone new would mess up my hair! I was so worried! But I read her bio on the website and I knew that is who I wanted to do my hair! I was running a few minutes late because I am still so terrible with directions in this area even with gps! She was was waiting for me at the front door and still did my hair! I am so happy I found her! I am going back in a couple of weeks to get my color done by her. I am so happy! 😁',
    ref: 'https://maps.app.goo.gl/h3otNvo66yzAGNQZ6'
  },
  {
    name: 'Hannah VanWingerden',
    service: '',
    date: '01/01/2022',
    quote: 'Renee is the absolute best. She always does a fantastic job and I always feel amazing after seeing her. Professional, fast and just wonderful. She fixed a horrible dye job that I had gotten somewhere else and made it look fantastic. Best cut and color you could ask for.',
    ref: 'https://maps.app.goo.gl/YVind2RocUCYVnPw7'
  },
  {
    name: 'Natasha N.',
    service: 'SSSSS',
    date: '01/01/2020',
    quote: 'I saw Renee and she was very kind, professional and down to Earth. She listened and gave me exactly what I was looking for. … I’ll definitely be back!',
    ref: 'https://maps.app.goo.gl/FLigjiGsz1bvkcsx7'
  },
  {
    name: 'Laura Moore',
    service: '',
    date: '01/01/2020',
    quote: 'I had my first appointment with Renee. My haircut is amazing and we set up an appointment for corrective color. Her knowledge and talent is amazing. So glad I found Therapy Salon and most importantly Renee.',
    ref: 'https://maps.app.goo.gl/JyqoRCwmWfTCkFaa6'
  },
  {
    name: 'Kelly Earle',
    service: 'Balayage, Haircut',
    date: '01/01/2021',
    quote: 'I’ve been [with] Renée … and I could not recommend [her] more! [She] listens to what you want and know what’s best for your hair!',
    ref: 'https://maps.app.goo.gl/AsKuYj9TdRmGgVbS9'
  },
  {
    name: 'Rebecca Bordonaro',
    service: 'Haircut, Hair highlighting',
    date: '01/01/2022',
    quote: 'Renee did an incredible job with my hair. I needed a complete overhaul due to overprocessing and sloppy hair cuts. She was up for the challenge and now my hair looks amazing!! So glad I found Renee!',
    ref: 'https://maps.app.goo.gl/yfrf94oNHkv74ZYdA'
  },
  {
    name: 'J Alexander',
    service: '',
    date: '01/01/2018',
    quote: 'Renee was a life saver after a horrible haircut at SuperCuts (bad idea! I know! haha!)  She was able to salvage the mess they made and did a great job fixing it! she was also able to squeeze me in in very short notice because I was desperate. I will definitely come back to this salon for Renee! … Renee, I cannot thank you enough!!',
    ref: 'https://maps.app.goo.gl/wztaugcQeUcXvA9J6'
  },
  {
    name: 'sneha hermy',
    service: 'Haircut',
    date: '01/01/2024',
    quote: 'Had a haircut with Renee ! She was amazing . Answered all my questions and was very professional . I loved my cut and consultation . Highly recommend',
    ref: 'https://maps.app.goo.gl/hg7TvtUQNtvLdpwx5'
  },
  {
    name: 'Jessica B',
    service: '',
    date: '01/01/2019',
    quote: 'Renee was wonderful. She listened to what I wanted in layman’s terms and created a haircut for me that I love.',
    ref: 'https://maps.app.goo.gl/esHaVMdoiczBbppG8'
  },
  {
    name: 'Falcon843 Malt',
    service: '',
    date: '01/01/2019',
    quote: 'Renee is FANTASTIC! I don’t go see her nearly enough but she ALWAYS does a phenomenal job, listens to me, gives me advice and makes me feel beautiful!',
    ref: 'https://maps.app.goo.gl/b6G2sMELX2nVRPAC8'
  },
  {
    name: 'Jess Russo',
    service: 'Haircut',
    date: '01/01/2022',
    quote: 'Had a great haircut with Renee! This salon is adorable and everyone was so friendly.',
    ref: 'https://maps.app.goo.gl/BjDJioGi2EJkMuKA6'
  },
  {
    name: 'A M',
    service: 'Hairstyling, Haircut',
    date: '01/01/2022',
    quote: 'Renee did layers on my hair and I couldn’t be more pleased. I finally found a stylist who understands my hair.',
    ref: 'https://maps.app.goo.gl/Pc9wQo9muN99okGw9'
  },
  {
    name: 'Momma Mac',
    service: 'Hairstyling',
    date: '01/01/2022',
    quote: 'Renee is awesome … You will not be disappointed',
    ref: 'https://maps.app.goo.gl/PGSwdqqjQvZzymDk9'
  },
  {
    name: 'Martha',
    service: 'Hairstyling, Haircut',
    date: '01/01/2022',
    quote: 'Renee is masterful.  Definitely knows what she’s doing.  Finally found the one.',
    ref: 'https://maps.app.goo.gl/6KCRy4mAzHW8eLkz6'
  },
  {
    name: 'Lorri Rivas',
    service: '',
    date: '01/01/2020',
    quote: 'Renee was FANTASTIC! Was able to create exactly what I asked for and was professional and friendly.',
    ref: 'https://maps.app.goo.gl/dknyxJSGMva9TwiB9'
  },
  {
    name: 'Francine Raymond',
    service: '',
    date: '01/01/2022',
    quote: 'Love  Renee! I can trust her and relax.',
    ref: 'https://maps.app.goo.gl/P8gF18EEXi1qyHy98'
  },
  {
    name: 'Erin Goldstein',
    service: '',
    date: '01/01/2022',
    quote: 'Renee Klein is the best!!! 💯 would recommend!',
    ref: 'https://maps.app.goo.gl/hsuptbZF4agbvmXo7'
  },
  {
    name: 'Kelly Ogden',
    service: 'Blowdry, Blowouts, Hair coloring, Hairstyling, Hair straightening',
    date: '01/01/2022',
    quote: 'Renee is great!',
    ref: 'https://maps.app.goo.gl/WEcYhcU4vneZcVey9'
  }

];

// A review plus the layout classes the shuffle assigns to it
type Review = (typeof reviews)[number] & { gridClasses?: string };

// special shuffle that keeps pairs of similar-length quotes together
// pageBreakOn is how many reviews to show before "View all"
const shuffleArray = (array: Review[]): { shuffled: Review[]; pageBreakOn: number } => {
	let pageBreakOn = 0
	// first sort the array on quote.length
	let pile = array.map(r => ({ ...r }))
	let first: Review | false = false;
	while(! first) {
		let i = Math.floor(Math.random() * pile.length)
		// console.log(i, pile[i].quote?.length)
		if(pile[i] && pile[i].quote?.length < 200) {
			first = pile[i];
			// console.log('first', first)
			pile.splice(i, 1)
		}
	}

	pile.sort((a, b) => a.quote.length - b.quote.length);
	
	let ret: Review[] = []

	while(pile.length > 1) {
		let even = 2 * Math.floor(Math.random() * (pile.length / 2));
		if(pile[even + 1]) {
			pile[even].gridClasses = ''
			pile[even + 1].gridClasses = ''
			if(pile[even].quote.length > 150 && Math.random() > 0.5) {
				pile[even].gridClasses += 'md:max-lg:col-span-2'
				pile[even + 1].gridClasses += 'md:max-lg:col-span-2'
			}

			ret.push(pile[even])
			ret.push(pile[even + 1])
			pile.splice(even, 2)
		}
	}
	first.gridClasses = '';
	ret.unshift(first)

	
	let fills = [[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]] // reflects starting with the aggregate in upper left.
	for(let r=0; r<ret.length; r++) {

		// lg
		// get next starting point in first row
		let myFill = 0
		
		for(let x=0; x<4; x++) {
			if(fills[0][x] === 0) {
				myFill = x
				fills[0][x] = 1
				break
			}
		}
		
		if(ret[r].quote.length > 600) {
			// i can always go vertical... but for now let's only do that if we can't go horizontal
			if(myFill <= 1 && fills[0][myFill+1] == 0 && fills[0][myFill+2] == 0) {
				// can go horisontal to right
				ret[r].gridClasses += ' lg:col-span-3'
				fills[0][myFill+1] = 1
				fills[0][myFill+2] = 1
			} else {
				ret[r].gridClasses += ' lg:row-span-3'
				fills[1][myFill] = 1
				fills[2][myFill] = 1
			}
			
		} else if(ret[r].quote.length > 265) {
			if(myFill <= 2 && fills[0][myFill+1] == 0) {
				ret[r].gridClasses += ' lg:col-span-2'
				fills[0][myFill+1] = 1
			} else {
				ret[r].gridClasses += ' lg:row-span-2'
				fills[1][myFill] = 1
			}
			
		} else {
			// we already filled in the fills. no spans. this is one square. the default.
		}
		
		// if we filled the first row, move it up like upside down tetris
		// (the ': boolean' stops TypeScript treating fills[0] as all-1s after shift() below)
		if(fills[0].every((x): boolean => x === 1)) {
			fills.shift()
			fills.push([0,0,0,0])
			// if the first row is all empty, this is a good break candidate.
			if(r > 3 && ! pageBreakOn && fills[0].every(x => x === 0)) {
				pageBreakOn = r + 1
			}

		}
	}
	if( ! pageBreakOn) {
		pageBreakOn = 9
	}


	// console.log('ret', ret)
	// ret.map(i => console.log(i.quote.length))

	return { shuffled: ret, pageBreakOn }
}

const shuffleArrayXXX = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};



const formatRelativeDate = (dateString: string): string | null => {
  const date = new Date(dateString);
  const now = new Date();

  // Return null for future dates
  if (date > now) return null;

  const monthsDiff = (now.getFullYear() - date.getFullYear()) * 12 +
                     (now.getMonth() - date.getMonth());

  if (monthsDiff < 1) return "Less than a month ago";
  if (monthsDiff < 2) return "A month ago";
  if (monthsDiff <= 18) return monthsDiff + " months ago";
  return now.getFullYear() - date.getFullYear() + " years ago";
};






// Server component, so the reviews are in the HTML that search engines receive.
// The order reshuffles each time the page is regenerated (see `revalidate` in app/page.tsx).
export default function ReviewsSection() {
	const { shuffled, pageBreakOn } = shuffleArray(reviews);
	// Dates are formatted here so the server and browser can't disagree about "now"
	const cards = shuffled.map(r => ({
		name: r.name,
		service: r.service,
		quote: r.quote,
		dateLabel: formatRelativeDate(r.date),
		gridClasses: r.gridClasses ?? '',
	}));

  return (
    <section id="reviews" className="relative bg-primary pt-16 pb-20 text-primary-foreground md:pt-24 md:pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p data-reveal className="text-[15px] font-semibold uppercase tracking-[0.2em] text-accent">
            Ratings & reviews
          </p>
          <h2 data-reveal data-reveal-delay="100" className="font-display text-display-lg mt-4 font-medium">
            Don’t take my word for it.
          </h2>
        </div>

        <ReviewsGrid reviews={cards} pageBreakOn={pageBreakOn}>
          {/* Aggregate panel as first card */}
          <article
            data-reveal
            data-reveal-delay="100"
            className="flex flex-col justify-between rounded-[2rem] bg-background p-8 text-foreground"
          >
            <div>
              <p className="font-display text-8xl leading-none text-primary">5.0</p>
              <div className="mt-3 flex items-center gap-3">
                <Stars />
                <span className="text-[15px] text-muted-foreground">{shuffled.length} verified reviews</span>
              </div>
            </div>

            <ul className="mt-8 space-y-3">
              {breakdown.map((b) => (
                <li key={b.stars} className="flex items-center gap-3">
                  <span className="w-4 text-[15px] font-medium">{b.stars}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full rounded-full bg-accent ${b.pct === 0 ? 'w-0' : ''}`}
                      style={b.pct === 0 ? undefined : { width: `${b.pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-[15px] text-muted-foreground">{b.pct}%</span>
                </li>
              ))}
            </ul>

            {/* <a
              href="https://www.google.com/maps/search/?api=1&query=Porto+Portugal+hair+salon"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 text-[15px] font-semibold text-primary underline-offset-4 hover:underline"
            >
              Read all reviews on Google <Icon name="ArrowUpRightIcon" size={18} />
            </a> */}
          </article>
        </ReviewsGrid>

        <div data-reveal className="mt-12 flex justify-center">
          <a
            href={siteContent.site.bookingURL}
            className="inline-flex min-h-[64px] w-full items-center justify-center gap-3 rounded-full bg-accent px-10 text-lg font-semibold text-accent-foreground transition-transform duration-300 hover:-translate-y-1 sm:w-auto"
          >
            Join her happy clients — book&nbsp;now
            <Icon name="ArrowRightIcon" size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
