// =============================================================
//  THE LESSON BOOK: 3 economics principles for each of the 21 days.
//  The FIRST card each day is the big idea you'll feel in the game.
//  The other two are "cousin" ideas that go with it.
//
//  Each card has:
//    body    – a few short paragraphs
//    example – an example from your blueberry stand
//    real    – an example from the real world
//    word    – [key word, what it means]
//    quiz    – a question; "answer" is the position of the right choice
//              (0 = first, 1 = second, 2 = third), "why" explains it
// =============================================================

export const lessons = [
  // ---------------------------------------------------------------- DAY 1
  {
    day: 1,
    tryThis: 'Buy a few boxes and set a price higher than what the farmer charges. Watch the money come in!',
    cards: [
      {
        emoji: '💰', title: 'Profit',
        body: [
          'Profit is the money you get to KEEP after your business pays for everything. Every box you sell brings money in. Every box you buy from the farmer sends money out.',
          'The recipe is simple: Profit = Money in − Money out. If the answer is above zero, you made a profit. If it is below zero, that is called a loss, and your business has less money than when the day started.',
          'Businesses need profit to survive. Profit pays the owner, and it can be used to grow: buying more berries, a better stand, or hiring help.',
        ],
        example: 'You buy 10 boxes for $4 each ($40 out). You sell all 10 for $9 each ($90 in). Your profit is $90 − $40 = $50.',
        real: 'A lemonade stand, a bakery and a giant car company all follow the same rule: they want more money coming in than going out.',
        word: ['Loss', 'When money out is bigger than money in.'],
        quiz: { q: 'You sell berries for $30 and spent $20 buying them. What is your profit?',
          choices: ['$50', '$10', '$20'], answer: 1, why: '$30 in − $20 out = $10 profit.' },
      },
      {
        emoji: '🧾', title: 'Revenue vs. Cost',
        body: [
          'Revenue is ALL the money that comes in from selling, before you take anything away. Cost is all the money you spend to run the business: berries, signs, rent and more.',
          'People often mix up revenue and profit. Selling $500 of berries sounds amazing, but if you spent $520 to do it, you actually LOST $20!',
          'Smart business owners watch both numbers. They try to raise revenue AND keep costs low. Profit is what\'s left in the middle.',
        ],
        example: 'You sold 20 boxes at $10 = $200 revenue. Berries cost $80 and a sign cost $15, so total cost = $95. Profit = $200 − $95 = $105.',
        real: 'News stories often say how much revenue a company made. That\'s not how much it kept! Some companies with huge revenue still lose money.',
        word: ['Revenue', 'All the money that comes in from sales.'],
        quiz: { q: 'A stand has $200 of revenue and $150 of costs. Which is true?',
          choices: ['It kept all $200', 'It made $50 profit', 'It lost $50'], answer: 1, why: 'Revenue isn\'t profit: $200 − $150 = $50.' },
      },
      {
        emoji: '🧑‍💼', title: 'Entrepreneur',
        body: [
          'An entrepreneur (say: on-truh-pruh-NUR) is a person who starts a business. They spot something people want and figure out a way to provide it.',
          'Entrepreneurs take a risk: they spend their own money BEFORE they know if anyone will buy. If it works, they earn the profit. If it doesn\'t, they take the loss.',
          'Right now, YOU are an entrepreneur! You decide what to buy, what price to charge, and how to grow your stand.',
        ],
        example: 'You noticed people in town love fresh berries, so you spent your $100 to start a stand. That\'s entrepreneurship.',
        real: 'Lots of famous companies started tiny: in a garage, a kitchen or a bedroom, with one person and an idea.',
        word: ['Entrepreneur', 'Someone who starts a business and takes the risk.'],
        quiz: { q: 'What makes someone an entrepreneur?',
          choices: ['They start a business and take a risk', 'They only buy things', 'They never spend money'], answer: 0,
          why: 'Entrepreneurs start businesses and risk their own money to do it.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 2
  {
    day: 2,
    tryThis: 'Try a different price from yesterday, and change it DURING the day. Watch for 😬 faces!',
    cards: [
      {
        emoji: '📉', title: 'The Law of Demand',
        body: [
          'Demand is how much of something people want to buy at different prices.',
          'The Law of Demand says: when the price goes UP, people buy LESS. When the price goes DOWN, people buy MORE. It\'s one of the most important ideas in all of economics.',
          'Why does it happen? At a high price, some people decide it\'s not worth it, or they buy something else instead. At a low price, even people who only kind of want berries will buy some.',
        ],
        example: 'At $6 a box, 35 people buy. At $12 a box, only 15 people buy. Same berries, different price!',
        real: 'That\'s why stores have sales. Lowering prices brings more shoppers through the door.',
        word: ['Demand', 'How much people want to buy at each price.'],
        quiz: { q: 'If you raise your price a LOT, what usually happens?',
          choices: ['More people buy', 'Fewer people buy', 'Nothing changes'], answer: 1, why: 'The Law of Demand: higher price → fewer buyers.' },
      },
      {
        emoji: '🤫', title: 'Willingness to Pay',
        body: [
          'Every customer has a secret number in their head: the MOST they would pay for a box. Economists call this their willingness to pay.',
          'If your price is at or below someone\'s number, they buy. If it\'s above, they say "too pricey!" and walk away. That\'s exactly what the 😬 face means in the game.',
          'Different people have different numbers. Someone who LOVES blueberries might pay $15. Someone who isn\'t very hungry might only pay $4. Put all those people together and you get demand!',
        ],
        example: 'Ana would pay up to $10. Ben would pay up to $6. If your price is $8, Ana buys and Ben walks away.',
        real: 'Some fans pay extra for front-row concert seats, while others are happy in the back for less.',
        word: ['Willingness to pay', 'The highest price a person would pay for something.'],
        quiz: { q: 'Maya would pay up to $9. Your price is $11. What does Maya do?',
          choices: ['She buys two', 'She walks away', 'She pays $9 anyway'], answer: 1, why: '$11 is more than her $9 limit, so she won\'t buy.' },
      },
      {
        emoji: '⚖️', title: 'Price × Quantity',
        body: [
          'Your revenue is price × how many you sell. A higher price earns more per box, but fewer people buy. A lower price sells more boxes, but each one earns less.',
          'So the highest price is NOT always best, and neither is the lowest! The goal is to find the price where price × boxes sold (minus your costs) is biggest.',
          'During the live day you can experiment: nudge the price up and down and watch how fast people buy.',
        ],
        example: '$5 × 30 boxes = $150. $10 × 20 boxes = $200. $18 × 3 boxes = $54. The middle price wins here!',
        real: 'Game companies think about this: a $60 game sells fewer copies than a $20 game, but each copy earns more.',
        word: ['Quantity', 'How many of something.'],
        quiz: { q: 'Which earns more revenue: $4 × 30 boxes, or $8 × 20 boxes?',
          choices: ['$4 × 30', '$8 × 20', 'They are the same'], answer: 1, why: '$4 × 30 = $120, but $8 × 20 = $160.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 3
  {
    day: 3,
    tryThis: 'Watch the 😢 sold-out counter. Did you have enough boxes for everyone?',
    cards: [
      {
        emoji: '📦', title: 'Supply',
        body: [
          'Supply is how much of something is available to sell. At your stand, supply is the number of boxes you have.',
          'You can never sell more than your supply. If 40 people want berries and you only have 10 boxes, 30 people go home empty-handed, and you lose those sales.',
          'But too much supply is a problem too: unsold berries cost money and might go bad. Getting supply "just right" is a big part of running a business.',
        ],
        example: 'You bought 15 boxes. 25 people wanted to buy. You sold 15, and 10 people saw 😢 "sold out!"',
        real: 'When a new toy is super popular, stores run out. The toy company\'s supply couldn\'t keep up with demand!',
        word: ['Supply', 'How much of something is available to sell.'],
        quiz: { q: '30 people want berries but you only have 10 boxes. How many can you sell?',
          choices: ['30', '10', '40'], answer: 1, why: 'You can\'t sell boxes you don\'t have. Supply limits sales.' },
      },
      {
        emoji: '💎', title: 'Scarcity',
        body: [
          'Scarcity means there isn\'t enough of something for everyone who wants it. Almost everything is scarce: berries, time, money, land, even your attention!',
          'Because things are scarce, people have to make choices. You can\'t buy unlimited berries, because your money is scarce too.',
          'Scarcity is the reason economics exists. Economics is the study of how people choose to use things that are limited.',
        ],
        example: 'The farmer only grows so many boxes a week, and lots of stands want them. Berries are scarce.',
        real: 'Diamonds cost much more than water, partly because they\'re far more scarce, even though water keeps us alive!',
        word: ['Scarcity', 'Not having enough of something for everyone who wants it.'],
        quiz: { q: 'Why do people have to make choices about how to spend money?',
          choices: ['Because money is scarce (limited)', 'Because money is free', 'Because stores are closed'], answer: 0,
          why: 'When something is limited, you have to choose how to use it.' },
      },
      {
        emoji: '🗄️', title: 'Inventory',
        body: [
          'Inventory is the stock of things a business has ready to sell. Your boxes of berries are your inventory.',
          'Running out of inventory loses sales. Having too much inventory ties up money that could be used for other things (and berries can spoil!).',
          'Good business owners try to keep "just enough" inventory. That takes practice, and smart guesses about how many customers will come.',
        ],
        example: 'You had 5 boxes left over yesterday. Today you start with those 5, plus whatever you buy from the farmer.',
        real: 'Supermarkets use computers to track inventory and order more milk before the shelf goes empty.',
        word: ['Inventory', 'The goods a business has on hand to sell.'],
        quiz: { q: 'What is your stand\'s inventory?',
          choices: ['The money in your wallet', 'The boxes of berries you have', 'Your customers'], answer: 1, why: 'Inventory means the goods you have ready to sell.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 4
  {
    day: 4,
    tryThis: 'Look at today\'s weather before deciding how many boxes to buy.',
    cards: [
      {
        emoji: '☀️', title: 'Demand Shifts',
        body: [
          'Price isn\'t the only thing that changes how many people want berries. Weather, holidays, news and trends can all change demand.',
          'When something makes people want MORE at every price, economists say demand has increased. When people want LESS at every price, demand has decreased.',
          'From today, the weather changes! Hot sunny days bring lots of hungry, thirsty people. Rainy days keep people at home.',
        ],
        example: 'At $8, about 30 people buy on a cloudy day, 45 on a sunny day, but only 15 on a rainy day.',
        real: 'Ice cream shops sell way more in summer. Umbrella sellers do great on rainy days!',
        word: ['Demand shift', 'When people want more (or less) at every price.'],
        quiz: { q: 'It is going to rain all day. What should a smart seller do?',
          choices: ['Buy fewer boxes', 'Buy way more boxes', 'Double the price'], answer: 0, why: 'Rain means less demand, so you need fewer boxes.' },
      },
      {
        emoji: '📅', title: 'Seasonal Demand',
        body: [
          'Some things are much more popular at certain times of the year. That\'s called seasonal demand.',
          'Businesses plan for their seasons. They buy more before the busy time and less during the slow time, and some even close for part of the year!',
          'Blueberries are a summer fruit, so summer is a blueberry seller\'s busy season.',
        ],
        example: 'A sunny summer weekend might bring twice as many customers as a cool day in autumn.',
        real: 'Costume shops are packed in October. Toy stores make a huge part of their yearly money right before winter holidays.',
        word: ['Seasonal', 'Changing with the time of year.'],
        quiz: { q: 'Which shop probably has the most customers in winter?',
          choices: ['A swimsuit shop', 'A snow-boots shop', 'An ice-cream truck'], answer: 1, why: 'People want snow boots when it\'s cold and snowy.' },
      },
      {
        emoji: '🔮', title: 'Forecasting',
        body: [
          'A forecast is a smart guess about the future based on information. Weather reporters forecast rain. Businesses forecast how many customers will come.',
          'You can forecast your sales by looking at the weather, your price, and what happened on days before.',
          'Good forecasts help you buy the right number of boxes: fewer sold-out customers AND less waste.',
        ],
        example: 'Last sunny day you sold 40 boxes. Today is sunny again, so you forecast about 40 and buy around 40–45.',
        real: 'Airlines forecast how many people will travel at holidays so they have enough planes ready.',
        word: ['Forecast', 'A prediction based on information.'],
        quiz: { q: 'What\'s the best way to forecast tomorrow\'s sales?',
          choices: ['Pick a random number', 'Look at the weather and past sales', 'Always buy 100 boxes'], answer: 1, why: 'Forecasts use information, not guesses from nowhere.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 5
  {
    day: 5,
    tryThis: 'Buy about as many boxes as you think you\'ll sell. Late in the day, lower your price if you have lots left!',
    cards: [
      {
        emoji: '🤢', title: 'Spoilage & Waste',
        body: [
          'Blueberries don\'t last forever. From today, boxes that sit around for 2 nights go squishy and must be thrown away.',
          'Money spent on wasted berries is money lost. It\'s a cost with nothing to show for it.',
          'This is why buying "way too many, just in case" isn\'t free. Every extra box is a little bet that someone will buy it before it spoils.',
        ],
        example: 'You bought 40 boxes but only sold 25. Two nights later, the 15 old boxes are thrown away: that\'s $60 of berries in the trash!',
        real: 'Restaurants and grocery stores work hard to waste less food, because waste eats their profit.',
        word: ['Waste', 'Things paid for but never used or sold.'],
        quiz: { q: 'Why is buying 100 boxes when you only sell 20 a bad idea?',
          choices: ['The extra boxes spoil and waste money', 'Customers get angry', 'It is a great idea'], answer: 0, why: 'Unsold berries spoil, and the money spent on them is lost.' },
      },
      {
        emoji: '🪙', title: 'Sunk Cost',
        body: [
          'A sunk cost is money that\'s already spent and can\'t come back. Once you\'ve paid for berries, that money is gone, whether you sell them or not.',
          'A common mistake is letting sunk costs push you into bad choices: "I paid a lot for these berries, so I won\'t lower my price!" But if they\'ll spoil tonight, selling them cheap is better than throwing them away.',
          'Smart choices look FORWARD: what will earn the most from now on?',
        ],
        example: '8 boxes will spoil tonight. Selling them at $3 earns $24. Keeping a high price and selling none earns $0. You paid $4 each either way.',
        real: 'Leaving a boring movie halfway can be smart, even though you already bought the ticket. The ticket money is sunk.',
        word: ['Sunk cost', 'Money already spent that you can\'t get back.'],
        quiz: { q: 'Your berries spoil tonight. Someone offers $3 a box. You paid $4. What\'s smart?',
          choices: ['Sell them for $3', 'Throw them away instead', 'Wait until next week'], answer: 0, why: '$3 is better than $0. The $4 you paid is gone either way.' },
      },
      {
        emoji: '🧺', title: 'Perishable Goods',
        body: [
          'Perishable goods are things that go bad quickly: fruit, milk, bread, flowers, fresh fish.',
          'Selling perishables is tricky. You have to sell them fast, so shops often lower prices on items that are close to going bad.',
          'Things that last a long time, like pencils, cans of soup or toys, are called non-perishable or durable goods.',
        ],
        example: 'Your berries are perishable. A box bought today must be sold today or tomorrow.',
        real: 'Supermarkets put "reduced" stickers on food near its use-by date, and bakeries sell yesterday\'s bread for less.',
        word: ['Perishable', 'Goes bad quickly.'],
        quiz: { q: 'Which of these is a perishable good?',
          choices: ['A metal spoon', 'Fresh strawberries', 'A board game'], answer: 1, why: 'Fresh fruit goes bad quickly. Spoons and games last for years.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 6
  {
    day: 6,
    tryThis: 'A sign is now for sale in the shop. Will it pay for itself?',
    cards: [
      {
        emoji: '📣', title: 'Advertising',
        body: [
          'Advertising means telling people about your business so more of them come and buy. A sign, a poster or a TV ad are all advertising.',
          'From today you can buy a sign for $15. It brings about 40% more people to your stand.',
          'But advertising costs money! It\'s only worth it if the EXTRA sales earn more than the sign costs. On a rainy day with few people around, a sign might not pay for itself.',
        ],
        example: 'Without a sign, 30 people visit. With a sign, about 42 visit. If those 12 extra people earn you more than $15 of profit, the sign was worth it.',
        real: 'Companies spend billions on ads every year because good ads bring in more than they cost.',
        word: ['Advertising', 'Spreading the word to get more customers.'],
        quiz: { q: 'A sign costs $15 and brings in $10 of extra profit. Was it worth it?',
          choices: ['Yes', 'No, you lost $5', 'It doesn\'t matter'], answer: 1, why: 'It earned $10 but cost $15, so you\'re $5 worse off.' },
      },
      {
        emoji: '📈', title: 'Return on Investment',
        body: [
          'When you spend money now hoping to earn more back later, that\'s an investment. Return on investment (ROI) asks: how much did I get back compared to what I spent?',
          'If a $15 sign brings $45 of extra profit, you got back $30 MORE than you spent: a great investment! If it only brings $10, you lost $5.',
          'Before spending money on your business, ask: "Will this pay for itself?"',
        ],
        example: 'Day without sign: $60 profit. Day with sign (after paying $15): $85 profit. The sign earned you $25 extra.',
        real: 'Businesses try different ads and keep the ones that bring in the most customers for the money.',
        word: ['Investment', 'Spending money now to earn more later.'],
        quiz: { q: 'You spend $10 on flyers and they bring $30 of extra profit. Good investment?',
          choices: ['Yes, you got back more than you spent', 'No, flyers are always bad', 'You lost $30'], answer: 0, why: 'You spent $10 and got $30 back: $20 ahead!' },
      },
      {
        emoji: '🎯', title: 'Thinking "One More"',
        body: [
          'Economists like to think "at the margin". That means asking what ONE MORE thing adds: one more box, one more sign, one more hour open.',
          'Compare the marginal benefit (what you gain from one more) to the marginal cost (what one more costs). If the benefit is bigger, it\'s worth doing!',
          'This helps with big decisions too. You don\'t have to decide "lots or none", just "is one more worth it?"',
        ],
        example: 'One more box costs $4. If you\'re pretty sure someone will buy it for $9, the benefit ($9) beats the cost ($4). Buy it!',
        real: 'A pizza shop asks: does staying open one more hour bring in more money than the cost of lights and workers?',
        word: ['Marginal', 'Having to do with one more (or one less) of something.'],
        quiz: { q: 'One more box costs $4, and you could only sell it for $3. Should you buy it?',
          choices: ['Yes', 'No, you\'d lose $1 on it', 'It doesn\'t matter'], answer: 1, why: 'The extra cost ($4) is bigger than the extra benefit ($3).' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 7
  {
    day: 7,
    tryThis: 'Check the rival\'s price, then decide yours. Watch for 🏪 faces walking to the rival!',
    cards: [
      {
        emoji: '🏪', title: 'Competition',
        body: [
          'A rival stand just opened across the street! When more than one business sells the same thing, they are in competition.',
          'If your price is much higher than the rival\'s, many customers will walk over to them. You\'ll see them leave with a 🏪 bubble.',
          'Competition keeps prices fair for buyers, because if one seller charges too much, people just go somewhere else.',
        ],
        example: 'The rival charges $8. You charge $13. Lots of customers think: "Same berries, $5 cheaper over there!"',
        real: 'Gas stations on the same corner often have almost the same prices, because they\'re competing.',
        word: ['Competition', 'Businesses trying to win the same customers.'],
        quiz: { q: 'The rival sells for $8. You sell for $14. What happens?',
          choices: ['Many customers go to the rival', 'Customers happily pay you more', 'The rival closes'], answer: 0, why: 'When there\'s a cheaper choice nearby, many people take it.' },
      },
      {
        emoji: '🔁', title: 'Substitutes',
        body: [
          'A substitute is something people can buy INSTEAD. The rival\'s berries are a substitute for yours. So are strawberries, or an apple!',
          'When there are lots of substitutes, customers can switch easily, so you can\'t charge too much.',
          'When there are very few substitutes, sellers can charge more, because people don\'t have another choice.',
        ],
        example: 'If the rival sells berries for $7 and you charge $12, many people will pick the substitute.',
        real: 'If one brand of cereal gets too expensive, lots of people just switch to another brand.',
        word: ['Substitute', 'Something people can buy instead.'],
        quiz: { q: 'Which is a substitute for blueberries?',
          choices: ['A shovel', 'Strawberries', 'A bicycle'], answer: 1, why: 'Strawberries can do the same job: a tasty fruit snack.' },
      },
      {
        emoji: '🙋', title: 'Consumer Power',
        body: [
          'Customers are also called consumers. They choose where to spend their money, and each time they buy, it\'s like a vote for that business.',
          'Competition gives consumers power. Businesses must offer good prices, good quality or friendly service, or customers leave.',
          'That\'s why competition is usually good for buyers: it pushes businesses to get better and cheaper.',
        ],
        example: 'Two stands have the same price. One is clean and friendly, the other is messy. Where would you buy?',
        real: 'Phone makers keep adding new features because if they don\'t, customers switch to a rival brand.',
        word: ['Consumer', 'A person who buys and uses things.'],
        quiz: { q: 'Why is competition usually good for consumers?',
          choices: ['It pushes businesses to offer better prices or quality', 'It makes everything cost more', 'It closes all the stores'], answer: 0,
          why: 'Businesses must work harder to win customers.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 8
  {
    day: 8,
    tryThis: 'Berries cost more today. Should your selling price go up too?',
    cards: [
      {
        emoji: '⛈️', title: 'Supply Shock',
        body: [
          'A big storm hit the farm and ruined lots of berries. When something suddenly reduces supply, it\'s called a supply shock.',
          'When there\'s less of something but people still want it, it costs more. The farmer is charging extra today!',
          'Supply shocks can come from storms, droughts, diseases, or problems with transport.',
        ],
        example: 'Normally boxes cost $4. After the storm, they cost $7. Same berries, but fewer of them.',
        real: 'When a frost damages orange trees, the price of orange juice often goes up.',
        word: ['Supply shock', 'A sudden event that cuts how much is available.'],
        quiz: { q: 'When a storm destroys half the crop, the price of berries usually...',
          choices: ['Goes down', 'Goes up', 'Stays exactly the same'], answer: 1, why: 'Less supply with the same demand pushes prices up.' },
      },
      {
        emoji: '🔗', title: 'Supply Chains',
        body: [
          'A supply chain is all the steps that get a product to you: the farmer grows berries, a truck carries them, your stand sells them, a customer eats them.',
          'If any link in the chain breaks, like a storm at the farm or a broken-down truck, there\'s less to sell and prices go up.',
          'Businesses that understand their supply chain can plan ahead, for example by finding a second farmer just in case.',
        ],
        example: 'Farm → truck → your stand → customer. Today, a storm broke the very first link!',
        real: 'Sometimes stores run out of things because of problems far away, like a factory shutting down in another country.',
        word: ['Supply chain', 'All the steps that get a product from where it\'s made to the buyer.'],
        quiz: { q: 'A storm hits the farm. Which part of the supply chain broke?',
          choices: ['The customer', 'The first step: growing the berries', 'Your price board'], answer: 1, why: 'The farm is where the chain starts.' },
      },
      {
        emoji: '🏷️', title: 'Passing On Costs',
        body: [
          'When a business\'s costs go up, it often raises its prices too. This is called passing the cost on to customers.',
          'But be careful! Remember the Law of Demand: raise prices too much and fewer people buy.',
          'Every business has to choose: keep prices the same and earn less per item, or raise prices and maybe sell fewer.',
        ],
        example: 'Berries cost $7 today instead of $4. If you still charge $8, you only make $1 a box!',
        real: 'When fuel gets more expensive, airlines and delivery companies often raise their prices.',
        word: ['Cost', 'What you pay to make or get something.'],
        quiz: { q: 'Your berries cost $3 more today. If you DON\'T raise your price, what happens?',
          choices: ['You earn less on each box', 'You earn more on each box', 'Nothing changes'], answer: 0, why: 'Higher cost, same price → smaller profit per box.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 9
  {
    day: 9,
    tryThis: 'Before buying a sign, ask: what else could this money buy?',
    cards: [
      {
        emoji: '🤔', title: 'Opportunity Cost',
        body: [
          'Every choice gives something else up. If you spend $15 on a sign, that\'s $15 you can\'t spend on berries.',
          'The best thing you give up is called the opportunity cost. It\'s not just money. Time has an opportunity cost too!',
          'Thinking about opportunity cost helps you make better choices, because you compare what you GET with what you GIVE UP.',
        ],
        example: '$15 could buy a sign OR almost 4 boxes of berries. If you buy the sign, the opportunity cost is those 4 boxes.',
        real: 'If you spend Saturday playing video games, the opportunity cost might be the soccer game you missed.',
        word: ['Opportunity cost', 'The best thing you give up when you make a choice.'],
        quiz: { q: 'You use your last $15 on a sign instead of 3 boxes. What is the opportunity cost?',
          choices: ['The sign', 'The 3 boxes of berries', 'Nothing'], answer: 1, why: 'The boxes are what you gave up to get the sign.' },
      },
      {
        emoji: '🔀', title: 'Trade-offs',
        body: [
          'A trade-off is when getting more of one thing means getting less of another. Almost every decision has one.',
          'Buying more boxes means more possible sales, but also more risk of waste. A higher price means more money per box, but fewer buyers.',
          'There\'s rarely a perfect answer. Good decision-makers weigh both sides and pick the best balance.',
        ],
        example: 'More boxes = fewer sold-out customers 😢 but more spoiled berries 🤢. That\'s a trade-off!',
        real: 'Saving your allowance means waiting longer for a toy, but you might get a better one.',
        word: ['Trade-off', 'Giving up some of one thing to get more of another.'],
        quiz: { q: 'Which is a trade-off at your stand?',
          choices: ['A higher price earns more per box but sells fewer boxes', 'Berries are blue', 'The sun is hot'], answer: 0,
          why: 'You gain something (more per box) and lose something (fewer sales).' },
      },
      {
        emoji: '📒', title: 'Budgeting',
        body: [
          'A budget is a plan for your money: how much will come in, and how much will go out.',
          'Making a budget before you shop helps you avoid running out of money. The "Wallet after shopping" line in the shop is a mini budget!',
          'Good budgets also keep a little extra for surprises, like a rainy day with few customers.',
        ],
        example: 'Wallet: $100. Plan: $60 on berries, $15 on a sign, and $25 kept safe for tomorrow.',
        real: 'Families make budgets for food, rent, bills and fun, so they don\'t spend more than they earn.',
        word: ['Budget', 'A plan for spending and saving money.'],
        quiz: { q: 'What is a budget?',
          choices: ['A plan for your money', 'A type of berry', 'A kind of loan'], answer: 0, why: 'A budget plans what comes in and what goes out.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 10
  {
    day: 10,
    tryThis: 'Put some spare money in the Piggy Bank and watch it grow.',
    cards: [
      {
        emoji: '🐷', title: 'Saving & Interest',
        body: [
          'The Piggy Bank is open! Money you put in grows by 5% every day. That extra money is called interest.',
          'Banks pay interest because they use your saved money to make loans to other people, and the borrowers pay the bank back with extra.',
          'Money in the bank is safe and growing, but you can\'t spend it on berries until you take it out.',
        ],
        example: 'Put $100 in. Tomorrow it\'s $105. The $5 is interest: money you earned just by saving.',
        real: 'Savings accounts at real banks pay interest too, usually a small amount each year.',
        word: ['Interest', 'Extra money paid for saving (or charged for borrowing).'],
        quiz: { q: 'You save $100 and get 5% interest. How much do you have after one day?',
          choices: ['$105', '$150', '$100'], answer: 0, why: '5% of $100 is $5, so $100 + $5 = $105.' },
      },
      {
        emoji: '❄️', title: 'Compound Interest',
        body: [
          'Compound interest means you earn interest on your interest! Each day, 5% is added to your WHOLE balance, including the interest from before.',
          'At first it grows slowly, but over time it speeds up, like a snowball rolling downhill and getting bigger and bigger.',
          'The longer you leave money saved, the more it grows.',
        ],
        example: '$100 → $105 → $110.25 → $115.76 → $121.55. Each day the extra gets a little bigger.',
        real: 'People who start saving young often end up with much more money, because their savings have longer to snowball.',
        word: ['Compound interest', 'Interest earned on your savings AND on past interest.'],
        quiz: { q: 'Why does compound interest grow faster over time?',
          choices: ['You earn interest on your interest too', 'The bank gets bored', 'It doesn\'t grow at all'], answer: 0,
          why: 'Each day\'s interest gets added in and starts earning interest too.' },
      },
      {
        emoji: '🛟', title: 'Emergency Fund',
        body: [
          'An emergency fund is money saved for surprises: a rainy week, a spoiled batch, a broken stand.',
          'Without savings, one bad day could mean you can\'t afford berries tomorrow. With savings, your business can keep going.',
          'Keeping an emergency fund means you never have to bet everything on one day.',
        ],
        example: 'Three rainy days in a row and few sales? Your piggy bank keeps the stand alive until the sun comes back.',
        real: 'Families save for unexpected things like car repairs or a broken fridge.',
        word: ['Emergency fund', 'Money saved for unexpected problems.'],
        quiz: { q: 'What is an emergency fund for?',
          choices: ['Surprises and problems', 'Buying candy every day', 'Paying the rival stand'], answer: 0, why: 'It\'s a safety cushion for when things go wrong.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 11
  {
    day: 11,
    tryThis: 'Is the bulk discount worth it, or will the extra boxes spoil?',
    cards: [
      {
        emoji: '🚚', title: 'Economies of Scale',
        body: [
          'The farmer now gives discounts for big orders: 20+ boxes = 20% off, 40+ boxes = 30% off.',
          'Making or buying lots at once often lowers the cost of EACH one. Economists call this economies of scale.',
          'It works because some costs are shared: the farmer drives one truck whether it carries 5 boxes or 50.',
        ],
        example: '19 boxes at $4 = $76. But 20 boxes with 20% off = $64. One more box, and you pay $12 LESS!',
        real: 'Big stores buy huge amounts from factories, so they get lower prices than small shops.',
        word: ['Economies of scale', 'When making or buying more lowers the cost of each one.'],
        quiz: { q: 'Why do farmers give discounts on big orders?',
          choices: ['They are bored', 'Selling lots at once is cheaper for them too', 'Berries are free'], answer: 1,
          why: 'One trip, one deal, lots of boxes: it saves the farmer money too.' },
      },
      {
        emoji: '🏬', title: 'Wholesale vs. Retail',
        body: [
          'Wholesale means selling large amounts to businesses at a lower price per item. Retail means selling to regular customers, one at a time.',
          'The farmer is your wholesaler. You are a retailer. You buy low (wholesale) and sell higher (retail).',
          'The difference between the two prices is called the markup. It pays for your time, your stand, and your profit.',
        ],
        example: 'You buy a box at $4 wholesale and sell it at $9 retail. Your markup is $5.',
        real: 'Shops buy cases of juice from wholesalers and sell single bottles to you for more.',
        word: ['Markup', 'The extra a seller adds on top of what they paid.'],
        quiz: { q: 'You buy a box for $4 and sell it for $10. What\'s the markup?',
          choices: ['$4', '$6', '$14'], answer: 1, why: '$10 − $4 = $6.' },
      },
      {
        emoji: '⚠️', title: 'The Bulk-Buying Trap',
        body: [
          'A discount is only a good deal if you can actually USE (or sell) what you buy. 40 cheap boxes aren\'t a bargain if 15 of them spoil!',
          'Always compare: is the money saved by the discount bigger than the money lost to waste?',
          'This mixes three ideas you know: economies of scale, spoilage, and thinking "one more".',
        ],
        example: '40 boxes with 30% off cost $112. If you only sell 25, the other 15 spoil. Buying 25 at $4 would have cost $100 and wasted nothing.',
        real: 'Families sometimes buy giant packs of food on sale that go bad before anyone eats them.',
        word: ['Bargain', 'Something worth more to you than what you paid.'],
        quiz: { q: 'When is a bulk discount NOT a good deal?',
          choices: ['When you can sell all of it', 'When lots of it will go to waste', 'Never, discounts are always good'], answer: 1,
          why: 'Wasted boxes can cost more than the discount saves.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 12
  {
    day: 12,
    tryThis: 'Notice the farmer\'s price creeping up each day. Should your price creep up too?',
    cards: [
      {
        emoji: '🎈', title: 'Inflation',
        body: [
          'Inflation is when prices across the economy slowly go up over time.',
          'From today, berries cost 5% more each day, but customers are also willing to pay a little more. (Real inflation is usually much slower, like a few percent per YEAR.)',
          'Inflation means each dollar buys a little less than it used to.',
        ],
        example: 'Day 11: a box costs $4.00. Day 12: $4.20. Day 13: $4.41. Day 14: $4.63...',
        real: 'Your grandparents probably remember when a candy bar or a movie ticket cost much less than today.',
        word: ['Inflation', 'When prices in general go up over time.'],
        quiz: { q: 'A candy costs $1 this year and $1.10 next year. This is called...',
          choices: ['Inflation', 'Profit', 'Supply'], answer: 0, why: 'Prices rising over time is inflation.' },
      },
      {
        emoji: '🛒', title: 'Purchasing Power',
        body: [
          'Purchasing power is how much your money can buy. When prices go up, the same $10 buys less, so your purchasing power shrinks.',
          'That\'s why inflation matters: if your money doesn\'t grow as fast as prices, you can afford less and less.',
          'Money hidden under a mattress loses purchasing power over time!',
        ],
        example: 'Last week, $40 bought 10 boxes. Now boxes cost $4.41, so $40 buys only 9.',
        real: 'If prices go up 3% in a year but someone\'s pay stays the same, they can buy a bit less than before.',
        word: ['Purchasing power', 'How much your money can buy.'],
        quiz: { q: 'Prices go up, but your money stays the same. What happens?',
          choices: ['You can buy less', 'You can buy more', 'Nothing at all'], answer: 0, why: 'Higher prices mean each dollar buys less.' },
      },
      {
        emoji: '💹', title: 'Keeping Up with Inflation',
        body: [
          'To keep up with inflation, businesses raise their prices and workers ask for higher pay.',
          'Savings that earn interest can also help: if your piggy bank grows faster than prices, you\'re winning!',
          'Governments and central banks try to keep inflation low and steady, so prices don\'t jump around too much.',
        ],
        example: 'Your piggy bank grows 5% a day and prices grow 5% a day. Your savings just keep up with prices.',
        real: 'Many countries aim for inflation of about 2% a year: slow and steady.',
        word: ['Central bank', 'The organization that manages a country\'s money.'],
        quiz: { q: 'If prices rise 5% and your savings also grow 5%, your purchasing power...',
          choices: ['Stays about the same', 'Doubles', 'Disappears'], answer: 0, why: 'Your money and prices grew by the same amount.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 13
  {
    day: 13,
    tryThis: 'Don\'t buy a mountain of berries just because the forecast says sunny. It might be wrong!',
    cards: [
      {
        emoji: '🎲', title: 'Risk',
        body: [
          'The weather forecast is not always right anymore! Risk means not knowing for sure what will happen.',
          'Every business takes risks: will customers come? Will prices change? Will it rain?',
          'You can\'t get rid of risk, but you can manage it: don\'t bet everything on one guess, and keep some money safe.',
        ],
        example: 'The forecast says sunny, so you buy 60 boxes. Surprise: it rains, and you sell 15. Ouch!',
        real: 'Farmers face risk every year: too much rain, too little rain, or bugs can ruin a crop.',
        word: ['Risk', 'The chance that things don\'t go as planned.'],
        quiz: { q: 'What is a smart way to deal with risk?',
          choices: ['Bet all your money', 'Keep some money safe in case things go wrong', 'Ignore it'], answer: 1, why: 'A safety cushion means one bad day can\'t knock you out.' },
      },
      {
        emoji: '🧺', title: 'Diversification',
        body: [
          '"Don\'t put all your eggs in one basket." If you drop the basket, every egg breaks!',
          'Diversification means spreading out your money or choices so one bad surprise can\'t ruin everything.',
          'At your stand, you can keep some money in the piggy bank AND some for berries, instead of betting it all on one sunny day.',
        ],
        example: 'Instead of spending all $500 on berries, spend $300 and save $200. If it rains, you\'re still okay.',
        real: 'Investors buy shares in many different companies, so one bad company doesn\'t sink them.',
        word: ['Diversify', 'Spread things out to lower risk.'],
        quiz: { q: 'What does "don\'t put all your eggs in one basket" mean?',
          choices: ['Spread out your risk', 'Buy more eggs', 'Never use baskets'], answer: 0, why: 'Spreading out means one problem can\'t wreck everything.' },
      },
      {
        emoji: '☂️', title: 'Insurance',
        body: [
          'Insurance means paying a small amount regularly so that if something bad happens, you get help paying for it.',
          'It works because lots of people each pay a little into a big pool. The few who have bad luck get paid from the pool.',
          'You pay for insurance even in years nothing goes wrong. That\'s the price of feeling safe.',
        ],
        example: 'Imagine paying $2 a day for "rain insurance" that pays you $30 on any rainy day.',
        real: 'Families buy insurance for their houses, cars and health, so one accident doesn\'t cost them everything.',
        word: ['Insurance', 'Paying a little now to be protected from a big loss later.'],
        quiz: { q: 'Why do people buy insurance?',
          choices: ['To protect against big, unexpected losses', 'To win money for sure', 'Because it\'s free'], answer: 0,
          why: 'Insurance trades a small sure cost for protection from a big surprise cost.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 14
  {
    day: 14,
    tryThis: 'Rent is paid even on rainy days. Make sure you sell enough to cover it!',
    cards: [
      {
        emoji: '🏠', title: 'Fixed vs. Variable Costs',
        body: [
          'Your stand now has rent: $10 every day. Rent is a FIXED cost, because it stays the same whether you sell 0 boxes or 100.',
          'Berries are a VARIABLE cost: the more you sell, the more you need to buy.',
          'Fixed costs are scary on slow days, because you pay them even if nobody comes!',
        ],
        example: 'Rainy day, 5 boxes sold: you still pay $10 rent. Sunny day, 50 boxes sold: still just $10 rent.',
        real: 'A movie theater pays the same rent whether 10 or 200 people come to a show.',
        word: ['Fixed cost', 'A cost that stays the same no matter how much you sell.'],
        quiz: { q: 'Rent is $10 whether you sell 0 or 100 boxes. Rent is a...',
          choices: ['Fixed cost', 'Variable cost', 'Profit'], answer: 0, why: 'It doesn\'t change with how much you sell.' },
      },
      {
        emoji: '🎯', title: 'Break-Even Point',
        body: [
          'The break-even point is how many boxes you must sell to cover ALL your costs. Below it you lose money. Above it you make a profit.',
          'Each box sold earns a little "extra" (your price minus what the box cost). That extra pays off your fixed costs first, like rent.',
          'Break-even = fixed costs ÷ extra per box.',
        ],
        example: 'Rent is $10. Each box earns $5 extra ($9 price − $4 cost). $10 ÷ $5 = 2 boxes to break even. Box number 3 is your first profit!',
        real: 'People starting a new business work out their break-even point to see if their idea can work.',
        word: ['Break even', 'Selling just enough to cover all your costs.'],
        quiz: { q: 'Rent is $20 and each box earns $5 extra. How many boxes to break even?',
          choices: ['2', '4', '20'], answer: 1, why: '$20 ÷ $5 = 4 boxes.' },
      },
      {
        emoji: '🏢', title: 'Overhead',
        body: [
          'Overhead means the costs of running a business that aren\'t tied to one product: rent, electricity, insurance, cleaning.',
          'Overhead is easy to forget, because it doesn\'t come with each sale. But it adds up!',
          'Successful businesses keep overhead under control so more of their sales turn into profit.',
        ],
        example: 'Your rent (and a sign, if you buy one) is overhead. Berries are not, because they\'re part of each sale.',
        real: 'A restaurant pays rent and electricity even on nights with very few customers.',
        word: ['Overhead', 'The everyday costs of running a business.'],
        quiz: { q: 'Which is an overhead cost for a bakery?',
          choices: ['Flour for one cake', 'Rent for the shop', 'A customer\'s order'], answer: 1, why: 'Rent is paid no matter which cakes are made.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 15
  {
    day: 15,
    tryThis: 'Look at the "Taxes" line in "Where did my money go?" after the day.',
    cards: [
      {
        emoji: '🏛️', title: 'Taxes',
        body: [
          'The town now collects a 10% tax on everything you sell.',
          'Taxes are money people and businesses pay to the government. The government uses it to pay for things everyone shares.',
          'Businesses have to plan for taxes when they think about profit, because part of every sale goes to the town.',
        ],
        example: 'You sell $200 of berries. 10% of $200 = $20 goes to the town as tax.',
        real: 'In many places, when you buy something at a store, a sales tax is added at the register.',
        word: ['Tax', 'Money paid to the government to pay for shared things.'],
        quiz: { q: 'You sell $200 of berries and the tax is 10%. How much tax do you pay?',
          choices: ['$2', '$20', '$200'], answer: 1, why: '10% of $200 is $20.' },
      },
      {
        emoji: '🌳', title: 'Public Goods',
        body: [
          'Public goods are things everyone can use and share, like roads, parks, streetlights, and fire departments.',
          'It would be hard to sell these in a shop. Who would pay for a streetlight that lights up everyone\'s street? So governments pay for them with taxes.',
          'Taxes are how a community chips in together for things that help everyone.',
        ],
        example: 'The sidewalk your customers walk on to reach your stand was paid for by taxes!',
        real: 'Libraries, playgrounds, and clean drinking water systems are usually paid for by taxes.',
        word: ['Public good', 'Something everyone can share and use.'],
        quiz: { q: 'Which of these is a public good?',
          choices: ['A town park', 'A candy bar', 'Your box of blueberries'], answer: 0, why: 'Everyone can use a park, and taxes pay for it.' },
      },
      {
        emoji: '📄', title: 'Gross vs. Net',
        body: [
          'Gross means the TOTAL, before anything is taken out. Net means what\'s left AFTER.',
          'Your gross sales are all the money customers paid you. Take away taxes and costs, and you get your net profit.',
          'When someone says a number, ask: is that gross or net? It makes a big difference!',
        ],
        example: 'Gross sales $200 − tax $20 = $180. Then take away berry costs, and what\'s left is your net profit.',
        real: 'When grown-ups get paid, their pay slip shows "gross pay" and a smaller "net pay" after taxes.',
        word: ['Net', 'What\'s left after taking things out.'],
        quiz: { q: 'You sell $100 of berries and pay 10% tax. What\'s left after tax?',
          choices: ['$110', '$90', '$10'], answer: 1, why: '$100 − $10 tax = $90.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 16
  {
    day: 16,
    tryThis: 'Only borrow if the extra berries will earn more than the interest costs. Pay it back before Day 21 ends!',
    cards: [
      {
        emoji: '🏦', title: 'Loans & Debt',
        body: [
          'The bank will now lend you up to $300. Money you borrow is called a loan, and money you owe is called debt.',
          'Borrowing lets you buy more today, but it isn\'t free: your debt grows 3% every day. That\'s interest you PAY.',
          'Any debt still left at the end of the game is taken away from your score, so plan to pay it back!',
        ],
        example: 'Borrow $100 today. Tomorrow you owe $103. The day after, $106.09.',
        real: 'People take loans to buy houses and cars, then pay them back bit by bit over many years.',
        word: ['Debt', 'Money you owe.'],
        quiz: { q: 'You borrow $100 at 3% a day. After one day you owe...',
          choices: ['$97', '$103', '$130'], answer: 1, why: '3% of $100 is $3, so you owe $103.' },
      },
      {
        emoji: '💸', title: 'Interest Rates',
        body: [
          'Interest is the price of borrowing money. The interest rate tells you how much extra you pay, as a percent.',
          '3% a day sounds small, but it adds up fast. After 10 days, a $100 loan grows to about $134!',
          'Remember: savers EARN interest, and borrowers PAY interest. The same idea works in both directions.',
        ],
        example: 'Loan of $200 at 3% a day: $206 after 1 day, about $219 after 3 days.',
        real: 'Credit cards often charge high interest, which is why it\'s smart to pay them off quickly.',
        word: ['Interest rate', 'The percent charged for borrowing (or paid for saving).'],
        quiz: { q: 'Who PAYS interest on a loan?',
          choices: ['The borrower', 'The saver', 'Nobody'], answer: 0, why: 'Borrowers pay interest. Savers earn it.' },
      },
      {
        emoji: '🧰', title: 'Good Debt vs. Bad Debt',
        body: [
          'Borrowing can be smart if the money helps you EARN more than the interest costs.',
          'Borrowing to buy something that doesn\'t earn money (like candy or toys) just costs you extra.',
          'Before borrowing, ask: "Will this help me earn more than I\'ll owe?"',
        ],
        example: 'Borrow $100 to buy berries for a big sunny day that earn $250: smart! Borrow $100 and waste it: costly.',
        real: 'People borrow to go to college or start a business, hoping it pays off for years.',
        word: ['Leverage', 'Using borrowed money to try to earn more.'],
        quiz: { q: 'When is borrowing a smart idea?',
          choices: ['When it helps you earn more than the interest', 'Always', 'When you want candy'], answer: 0, why: 'Debt is only worth it if it earns more than it costs.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 17
  {
    day: 17,
    tryThis: 'On busy days, is a helper worth $20? Watch for 😤 faces in the long line.',
    cards: [
      {
        emoji: '🧑‍🤝‍🧑', title: 'Labor & Productivity',
        body: [
          'Your stand is getting busy! By yourself you can only serve 40 people a day. Everyone else gets tired of waiting and leaves 😤.',
          'Labor means the work people do. Productivity means how much work gets done in a certain time.',
          'A helper costs $20 a day but lets you serve up to 100 people. More workers can mean more output!',
        ],
        example: '70 people want berries. Alone, you serve 40 and 30 leave. With a helper, you serve all 70.',
        real: 'Restaurants hire more cooks and servers for busy weekends.',
        word: ['Productivity', 'How much gets done in a certain amount of time.'],
        quiz: { q: 'You can serve 40 people alone, but 70 show up. What would help most?',
          choices: ['Hiring a helper', 'Raising the rent', 'Buying fewer boxes'], answer: 0, why: 'A helper lets you serve more people.' },
      },
      {
        emoji: '💵', title: 'Wages',
        body: [
          'A wage is money paid to a worker for their time and effort. Your helper\'s $20 a day is a wage.',
          'Businesses hire workers when the extra money a worker helps earn is MORE than their wage.',
          'Workers with special skills, or jobs that are hard to fill, usually earn higher wages.',
        ],
        example: 'The helper costs $20 and lets you serve 30 extra people who earn you $150. That\'s a great hire!',
        real: 'Doctors and engineers train for years and usually earn high wages because their skills are rare.',
        word: ['Wage', 'Money paid for work.'],
        quiz: { q: 'When does it make sense to hire a helper?',
          choices: ['When they help you earn more than their wage', 'Never', 'Only when nobody is coming'], answer: 0, why: 'The helper should bring in more than they cost.' },
      },
      {
        emoji: '🔧', title: 'Specialization',
        body: [
          'Specialization means each person focuses on one job they\'re good at. When people specialize, teams get a lot more done.',
          'At your stand, one person could take money while the other hands out berries: faster than one person doing everything!',
          'Specialization is one reason people trade: everyone does what they do best, then swaps.',
        ],
        example: 'You handle prices and money. Your helper scoops berries. Together you serve people twice as fast.',
        real: 'In a car factory, some workers paint, some fit wheels, some test engines.',
        word: ['Specialization', 'Focusing on one job you\'re good at.'],
        quiz: { q: 'Why does specialization help teams?',
          choices: ['People get really good and fast at one job', 'Everyone does nothing', 'It makes things cost nothing'], answer: 0,
          why: 'Practice at one job makes people faster and better at it.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 18
  {
    day: 18,
    tryThis: 'Spending $40 once on a Fancy Stand could pay you back over the next few days. Will it?',
    cards: [
      {
        emoji: '✨', title: 'Product Differentiation',
        body: [
          'You can make your stand special! A one-time $40 Fancy Stand upgrade (pretty bunting, flowers, sparkle) makes customers happy to pay about 30% more.',
          'It also means the rival\'s lower price bothers them less, because your berries feel special.',
          'Being different from competitors in a way customers like is called differentiation.',
        ],
        example: 'Plain stand: people pay up to about $8. Fancy stand: people pay up to about $10.40 for the same berries!',
        real: 'Some coffee shops charge more because of their cozy feel, even though coffee is coffee.',
        word: ['Differentiation', 'Making your product stand out from others.'],
        quiz: { q: 'Why might people pay more at a fancy stand?',
          choices: ['The berries seem special or better', 'Fancy stands pay less tax', 'Because it\'s raining'], answer: 0,
          why: 'Customers pay more for things they think are special.' },
      },
      {
        emoji: '🏷️', title: 'Brands',
        body: [
          'A brand is the name, look and reputation of a business. Your purple-striped "BLUEBERRIES" stand is your brand!',
          'A good brand helps people recognize you and trust you. If they had a great experience before, they come back.',
          'Brands take time to build, but they can be lost quickly if a business treats customers badly.',
        ],
        example: 'Customers see the purple stripes from down the street and think: "That\'s the good berry stand!"',
        real: 'People recognize famous brands from their logos, even without reading the name.',
        word: ['Brand', 'The name, look and reputation of a business.'],
        quiz: { q: 'What does a good brand help a business do?',
          choices: ['Get recognized and trusted by customers', 'Avoid paying rent', 'Make berries grow faster'], answer: 0,
          why: 'Brands are about recognition and trust.' },
      },
      {
        emoji: '🏗️', title: 'Capital Investment',
        body: [
          'Capital means the tools and equipment a business uses to make money: your stand, crates, signs.',
          'Buying capital costs a lot at once, but it helps for many days. The Fancy Stand costs $40 one time and helps every day after.',
          'To decide, compare the one-time cost with how much extra it earns each day. That tells you how fast it pays for itself.',
        ],
        example: 'Fancy Stand: $40 once. If it earns $15 extra each day, it pays for itself in about 3 days. Everything after is bonus!',
        real: 'A farmer buys a tractor: it\'s expensive, but it helps harvest crops for years.',
        word: ['Capital', 'Tools and equipment used to make money.'],
        quiz: { q: 'The Fancy Stand earns $10 extra a day and costs $40. How many days until it pays for itself?',
          choices: ['4', '40', '1'], answer: 0, why: '$40 ÷ $10 a day = 4 days.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 19
  {
    day: 19,
    tryThis: 'Check the price limit in today\'s news. You might need more boxes than usual!',
    cards: [
      {
        emoji: '🚫', title: 'Price Ceiling',
        body: [
          'The town made a rule for today only: nobody may charge more than a set price. That is a price ceiling.',
          'Lower prices sound nice for buyers. But when lots of people want berries at a low price, sellers run out.',
          'Price ceilings are usually made to help buyers, but they can cause shortages.',
        ],
        example: 'The town says the max price is $9. At $9, 60 people want berries, but you only have 30 boxes.',
        real: 'Some cities have rent control, a kind of price ceiling on how much rent landlords can charge.',
        word: ['Price ceiling', 'A rule that a price can\'t go above a certain amount.'],
        quiz: { q: 'A rule keeps prices low and lots of people want berries. What often happens?',
          choices: ['A shortage: stands run out', 'Berries pile up unsold', 'Nothing changes'], answer: 0, why: 'Low prices + high demand = not enough to go around.' },
      },
      {
        emoji: '📉', title: 'Shortage & Surplus',
        body: [
          'A shortage is when people want to buy MORE than there is for sale. A surplus is the opposite: MORE for sale than people want.',
          'Shortages often happen when prices are too low. Surpluses happen when prices are too high.',
          'In the game, 😢 sold-out faces mean a shortage. Lots of leftover boxes mean a surplus.',
        ],
        example: 'At $5, 60 people want berries but you have 30: a shortage of 30. At $18, only 3 want them: a surplus of 27.',
        real: 'When concert tickets are too cheap for a super-popular band, they sell out in minutes: a shortage!',
        word: ['Surplus', 'When there\'s more for sale than people want to buy.'],
        quiz: { q: 'Way more berries are for sale than people want. That\'s a...',
          choices: ['Shortage', 'Surplus', 'Tax'], answer: 1, why: 'Too much stuff, not enough buyers = surplus.' },
      },
      {
        emoji: '⬆️', title: 'Price Floor',
        body: [
          'A price floor is the opposite of a ceiling: a rule that a price can\'t go BELOW a certain amount.',
          'The most famous price floor is the minimum wage: employers can\'t pay workers less than a set amount per hour.',
          'Price floors help sellers (or workers) earn at least a certain amount, but if set very high they can cause a surplus.',
        ],
        example: 'If the town said "no berries below $15", you\'d earn lots per box, but few people would buy, and boxes would pile up.',
        real: 'Many countries have a minimum wage to make sure workers earn enough to live on.',
        word: ['Price floor', 'A rule that a price can\'t go below a certain amount.'],
        quiz: { q: 'The minimum wage is an example of a...',
          choices: ['Price ceiling', 'Price floor', 'Supply shock'], answer: 1, why: 'It sets the LOWEST pay allowed: a floor.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 20
  {
    day: 20,
    tryThis: 'Use the Demand Curve chart in the shop to pick your price and how many boxes to buy.',
    cards: [
      {
        emoji: '📊', title: 'The Demand Curve',
        body: [
          'A market reporter gave you a chart! It shows how many people will want berries at each price. Economists call this a demand curve.',
          'The line slopes DOWN: at higher prices, fewer people want to buy. It\'s the Law of Demand drawn as a picture!',
          'The best price isn\'t the highest one. It\'s the one where (price × boxes sold) minus your costs is biggest.',
        ],
        example: 'The chart says: $8 → 30 people, $12 → 20 people, $16 → 10 people. Which earns the most? $12 × 20 = $240!',
        real: 'Big companies study data about what people buy at different prices before they set prices.',
        word: ['Demand curve', 'A graph of how many people buy at each price.'],
        quiz: { q: 'The chart says 30 people want berries at $10 and 15 people at $15. You have 30 boxes and charge $15. What happens?',
          choices: ['You sell all 30', 'You sell 15 and have 15 left over', 'You sell 45'], answer: 1, why: 'Only 15 people want berries at $15.' },
      },
      {
        emoji: '🤝', title: 'Equilibrium',
        body: [
          'Equilibrium (say: ee-kwuh-LIB-ree-um) is the price where the amount people want to buy EQUALS the amount for sale. No shortage, no surplus!',
          'If the price is above equilibrium, berries pile up, so sellers lower prices. If it\'s below, stands run out, so sellers raise prices.',
          'Markets tend to move toward equilibrium all by themselves. That\'s why economists call it a balance point.',
        ],
        example: 'You have 25 boxes. The chart says 25 people want berries at $11. $11 is your equilibrium price: you sell out right as the day ends!',
        real: 'At a farmers\' market, prices often drop near closing time to sell what\'s left: moving toward equilibrium.',
        word: ['Equilibrium', 'The price where buyers want exactly as much as sellers have.'],
        quiz: { q: 'At the equilibrium price...',
          choices: ['People want exactly as much as is for sale', 'Everything is free', 'Everyone is sold out with a long line'], answer: 0,
          why: 'Equilibrium is the balance point between demand and supply.' },
      },
      {
        emoji: '🎚️', title: 'Elasticity',
        body: [
          'Elasticity measures how strongly people react to a price change.',
          'If a small price rise makes LOTS of people stop buying, demand is elastic (stretchy). If people keep buying anyway, demand is inelastic.',
          'Things with lots of substitutes are elastic (like berries with a rival nearby). Things people really need are inelastic (like medicine).',
        ],
        example: 'Raise your price $1 and lose 10 customers: elastic! Raise it $1 and lose just 1 customer: inelastic.',
        real: 'People still buy medicine they need even when its price goes up. That\'s inelastic demand.',
        word: ['Elastic', 'When people react a lot to price changes.'],
        quiz: { q: 'Which is most likely INELASTIC (people buy it even if the price rises)?',
          choices: ['Medicine someone needs', 'Fancy candy', 'A third ice cream cone'], answer: 0, why: 'People need medicine no matter the price.' },
      },
    ],
  },
  // ---------------------------------------------------------------- DAY 21
  {
    day: 21,
    tryThis: 'Bigger crowds mean more boxes AND maybe a helper. Change your price as the crowd changes. Don\'t forget your loan!',
    cards: [
      {
        emoji: '🎉', title: 'Festival Day!',
        body: [
          'It\'s the Blueberry Festival! Three times as many people are coming.',
          'Use everything you learned: supply, demand, price, competition, workers, risk and debt.',
          'Plan your boxes, think about a helper and a sign, and pay back any loan so it doesn\'t eat your score. Make it count!',
        ],
        example: 'A normal sunny day might bring 45 buyers. Today could bring well over 100!',
        real: 'Shops near stadiums get huge crowds on game days and plan extra stock and staff.',
        word: ['Demand spike', 'A sudden jump in how many people want to buy.'],
        quiz: { q: 'Lots more customers are coming. That means demand has...',
          choices: ['Gone up', 'Gone down', 'Disappeared'], answer: 0, why: 'More people wanting to buy = higher demand.' },
      },
      {
        emoji: '⚡', title: 'Peak & Dynamic Pricing',
        body: [
          'The busiest time is called peak demand. Some businesses change prices as demand changes during the day. That\'s called dynamic pricing.',
          'You\'ve been doing dynamic pricing all game, every time you changed your price during the live day!',
          'Dynamic pricing helps sell more when it\'s quiet and earn more when it\'s busy, but customers don\'t always love it.',
        ],
        example: 'Busy noon crowd and few boxes left → raise your price a bit. Slow evening with extra boxes → lower it.',
        real: 'Plane tickets and ride-share apps cost more when lots of people want them at the same time.',
        word: ['Dynamic pricing', 'Changing prices as demand changes.'],
        quiz: { q: 'Changing prices based on how busy it is, is called...',
          choices: ['Dynamic pricing', 'Taxes', 'Scarcity'], answer: 0, why: 'Prices that move with demand = dynamic pricing.' },
      },
      {
        emoji: '🌱', title: 'Reinvesting & Growth',
        body: [
          'Reinvesting means using profits to grow the business instead of spending them all.',
          'Over 21 days, you started with $100 and used your profits to buy more berries, signs, helpers and upgrades. That\'s exactly how small businesses grow into big ones!',
          'When lots of businesses in a country grow, the whole country makes more stuff. Economists call that economic growth.',
        ],
        example: 'Day 1: $100 and 15 boxes. Today: hundreds of dollars, a helper and a Fancy Stand. That\'s growth!',
        real: 'Many giant companies grew by putting their profits back into the business, year after year.',
        word: ['Reinvest', 'Put profits back into the business to help it grow.'],
        quiz: { q: 'What does reinvesting profit mean?',
          choices: ['Using it to grow the business', 'Throwing it away', 'Giving it to the rival'], answer: 0, why: 'Reinvested profit helps the business grow.' },
      },
    ],
  },
];

// Mix up where the right answer sits (first, second or third),
// so players can't just learn "it's never the last one".
let cardNumber = 0;
for (const lesson of lessons) {
  for (const card of lesson.cards) {
    const shift = cardNumber++ % 3;
    const { choices, answer } = card.quiz;
    card.quiz.choices = choices.map((_, i) => choices[(i + shift) % choices.length]);
    card.quiz.answer = (answer - shift + choices.length) % choices.length;
  }
}

export function lessonForDay(day) {
  return lessons.find((l) => l.day === day);
}

// Send a lesson to the browser WITHOUT the answers, so nobody can peek!
export function publicLesson(day) {
  const l = lessonForDay(day);
  if (!l) return null;
  return {
    ...l,
    cards: l.cards.map((c) => {
      const { answer, why, ...quiz } = c.quiz;
      return { ...c, quiz };
    }),
  };
}
