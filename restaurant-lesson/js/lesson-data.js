/*
 * All lesson content lives in this file. To change a slide, edit it here:
 * the reader (reader.js) and the activities (activities.js) contain no lesson text.
 */
const LESSON = {
  level: 'A2 Advanced',
  unit: 'Unit 4: Common Complaints',
  number: 'Lesson 2',
  title: 'Restaurant Complaints',

  /* Paste the YouTube video IDs here (the part after "v=" or "shorts/"). */
  videos: {
    complaint: {
      id: 'xrjELw1ZKe8',
      title: 'Complaining at a Restaurant | Real English Conversations for Intermediate Learners',
      poster: 'assets/video-complaint.jpg'
    },
    order: {
      id: 'sHpARrjhGj4',
      title: 'Wrong Food Order - English for Diners',
      poster: 'assets/video-order.jpg',
      vertical: true
    }
  },

  slides: [
    {
      type: 'cover',
      title: 'Restaurant Complaints',
      cue: 'Welcome the class. Ask: "When did you last eat in a restaurant?"'
    },
    {
      type: 'objectives',
      title: 'Learning Objectives',
      lead: 'By the end of the lesson, students will be able to:',
      items: [
        'describe problems with products or services',
        'make complaints politely in shops or restaurants',
        'ask for help or solutions',
        'use customer service vocabulary',
        'role-play customer complaint situations'
      ],
      cue: 'Read the objectives together. Ask which one students find hardest.'
    },
    {
      type: 'match',
      kicker: 'Practice 1: Warm-up revision',
      title: 'Neighbour Complaints',
      instruction: 'Match the complaints with the responses.',
      pairs: [
        [
          'Tenant: Hi, excuse me. Your music is very loud at night. Could you please turn it down?',
          "Neighbour: Sorry! I'm having a small party tonight, but I'll lower the music."
        ],
        [
          "Tenant: Your dog keeps barking very early in the morning. I can't sleep well.",
          "Neighbour: I'm sorry about that. I'll try to keep the dog inside at night."
        ],
        [
          'Tenant: There is a bad smell coming from your apartment sometimes.',
          "Neighbour: Oh, I didn't realize that. I'll check the problem."
        ],
        [
          'Tenant: Could you please stop parking in front of my garage?',
          "Neighbour: I'm really sorry. I'll park somewhere else from now on."
        ],
        [
          'Tenant: The washing machine is very loud every evening. Can you do the laundry earlier?',
          'Neighbour: Of course. That is a good idea. I will try to finish before 8 p.m.'
        ]
      ],
      cue: 'Let pairs read each exchange aloud after checking.'
    },
    {
      type: 'discussion',
      nav: "Let's Discuss",
      kicker: 'Discussion',
      title: 'Restaurant Complaints',
      questions: [
        'What problems can people have in restaurants?',
        'Have you ever received cold or bad food in a restaurant?',
        'What do you usually do when there is a problem with your order?',
        'Is it important for waiters to be polite? Why?',
        'How should restaurants respond to customer complaints?'
      ],
      cue: 'Give one minute of thinking time, then discuss in pairs. Tap a question to mark it as done.'
    },
    {
      type: 'dialogue',
      nav: 'Video: A Cold Dish',
      kicker: "Let's watch this video",
      title: 'Restaurant Complaints',
      video: 'complaint',
      lines: [
        ['Customer', 'Excuse me. Could I tell you something about my food?'],
        ['Waiter', "Of course. What's the problem?"],
        ['Customer', 'My chicken pasta is cold and the chicken looks a little undercooked.'],
        ['Waiter', "I'm very sorry about that. That shouldn't happen. Let me take it back to the kitchen."],
        ['Customer', 'Thank you.'],
        ['Waiter', 'Would you like the same dish again or something different?'],
        ['Customer', "The same dish is fine, but please make sure it's cooked well."],
        ['Waiter', "No problem. I'll tell the chef. Thank you for your patience."],
        ['Customer', 'Thanks for helping.'],
        ['Waiter', 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?'],
        ['Customer', 'A glass of water would be great. Thank you.'],
        ['Waiter', "Of course. I'll bring that right away."],
        ['Waiter', "Here is your new chicken pasta. Could you check if it's okay now?"],
        ['Customer', "Yes, it's hot and tastes good now."],
        ['Waiter', 'Wonderful. We also removed it from your bill.'],
        ['Customer', 'Oh, thank you very much.'],
        ['Waiter', "You're welcome. Enjoy the rest of your meal."]
      ],
      cue: 'Play the video once without the text, then again while students follow.'
    },
    {
      type: 'vocabulary',
      kicker: 'New vocabulary 1',
      title: 'Words from the video',
      words: [
        ['undercooked', 'not cooked enough'],
        ['dish', 'a type of prepared food'],
        ['kitchen', 'the place where food is cooked'],
        ['chef', 'the main cook in a restaurant'],
        ['patience', 'waiting calmly'],
        ['offer', 'to give something'],
        ['free drink', 'a drink with no cost'],
        ['bill', 'the paper showing the total cost'],
        ['remove from the bill', 'not charge money for something'],
        ['make sure', 'check carefully']
      ],
      cue: 'Play each word and have the class repeat it.'
    },
    {
      type: 'quiz',
      kicker: 'Practice 2',
      title: 'Watch again and do the quiz',
      questions: [
        {
          q: 'What was wrong with the pasta?',
          options: ['It was too spicy', 'It was cold', 'It was expensive'],
          answer: 1
        },
        {
          q: 'What did the waiter offer the customer?',
          options: ['A dessert', 'A free drink', 'Another table'],
          answer: 1
        },
        {
          q: 'What happened at the end?',
          options: [
            'The customer left angry',
            'The food stayed cold',
            'The restaurant removed the dish from the bill'
          ],
          answer: 2
        },
        { q: 'Complete: The chicken pasta was ______.', text: 'cold' },
        { q: 'Complete: The waiter offered a free ______.', text: 'drink' },
        {
          q: 'True or false: The customer asked for a different dish.',
          options: ['True', 'False'],
          answer: 1
        },
        {
          q: 'True or false: The waiter listened politely and solved the problem.',
          options: ['True', 'False'],
          answer: 0
        }
      ],
      cue: 'Students answer alone, then compare before pressing Check.'
    },
    {
      type: 'match',
      kicker: 'Practice 2',
      title: 'Match the words',
      instruction: 'Match each word with its definition.',
      pairs: [
        ['undercooked', 'not cooked enough'],
        ['chef', 'the main cook in a restaurant'],
        ['patience', 'waiting calmly'],
        ['offer', 'to give something'],
        ['bill', 'the paper showing the total cost']
      ],
      cue: 'Ask students to make a sentence with each word.'
    },
    {
      type: 'dialogue',
      kicker: 'Restaurant problems',
      title: 'Handling complaints about food orders',
      instruction: 'After watching the video, practise reading it and role-play it.',
      video: 'order',
      rolePlay: true,
      lines: [
        ['Customer', "Excuse me. I think there's a mistake with my order."],
        ['Waiter', "I'm sorry about that. What seems to be the problem?"],
        ['Customer', 'I ordered the chicken sandwich, but this looks like beef.'],
        ['Waiter', "Let me check your order. You're right. That is beef. I apologize."],
        ['Customer', "It's okay. Can I please get the chicken sandwich instead?"],
        ['Waiter', "Of course. I'll take this back and bring the correct one right away."],
        ['Customer', 'Also, could I get some extra napkins, please?'],
        ['Waiter', "Sure. I'll bring napkins with your sandwich."],
        ['Customer', 'Is the chicken sandwich spicy?'],
        ['Waiter', "No, it's not spicy. It's made with a mild sauce."],
        ['Customer', "That sounds good. I'm looking forward to it."]
      ],
      cue: 'Pairs role-play twice and swap roles. Use "Hide a role" for a challenge.'
    },
    {
      type: 'listening',
      kicker: 'Listening',
      title: 'Undercooked Steak Surprise',
      instruction: 'Listen and choose the correct answer.',
      lines: [
        ['Customer', "Excuse me, I ordered my steak medium, but it's almost rare."],
        ['Waiter', 'I apologize for that. Would you like me to have it cooked a bit more?'],
        ['Customer', 'Yes, I would appreciate that. Thank you.'],
        ['Waiter', "No problem. I'll take it back to the kitchen right away."],
        ['Customer', "Thanks. While you're at it, could you also bring me some fresh fries?"],
        ['Waiter', "Certainly, I'll have everything sorted for you as quickly as possible."]
      ],
      questions: [
        {
          q: 'How did the customer want the steak cooked?',
          options: ['Rare', 'Medium', 'Well done'],
          answer: 1
        },
        {
          q: 'What was wrong with the steak?',
          options: ['It was cold', 'It was burned', 'It was almost rare'],
          answer: 2
        },
        {
          q: 'What did the waiter do?',
          options: ['Ignored the customer', 'Apologized and offered help', 'Changed the table'],
          answer: 1
        },
        { q: 'What else did the customer ask for?', options: ['Salad', 'Soup', 'Fresh fries'], answer: 2 },
        {
          q: 'Where would the waiter take the steak?',
          options: ['To the manager', 'To the kitchen', 'To another customer'],
          answer: 1
        }
      ],
      cue: 'Keep the transcript hidden during the first listening.'
    },
    {
      type: 'vocabulary',
      kicker: 'New vocabulary 2',
      title: 'Words from the listening',
      words: [
        ['medium', 'steak cooked in the middle level (not rare, not well done)'],
        ['rare', 'meat that is cooked very lightly'],
        ['apologize', 'to say sorry'],
        ['appreciate', 'to be thankful for something'],
        ['kitchen', 'the place where food is prepared'],
        ['fresh fries', 'newly cooked potato fries'],
        ['certainly', 'of course / definitely'],
        ['sorted', 'fixed or arranged correctly'],
        ['right away', 'immediately'],
        ['as quickly as possible', 'very fast']
      ],
      cue: 'Ask: which words can a waiter use?'
    },
    {
      type: 'language',
      kicker: 'New language',
      title: 'Apologies in a restaurant',
      image: 'assets/apologies.png',
      groups: [
        [
          'Apologizing',
          [
            "I'm very sorry for the inconvenience.",
            'I apologize for the mistake.',
            "That's our fault.",
            "I'm sorry we didn't meet your expectations.",
            'Please accept our apologies.'
          ]
        ],
        [
          'Accepting an apology',
          ["That's okay.", 'Thank you.', 'I appreciate your apology.', "It's alright.", 'No worries.']
        ],
        [
          'Refusing an apology',
          [
            "I'm still not happy with this.",
            "That's not acceptable.",
            "I don't think that's enough.",
            'I would like a better solution.',
            "I'm disappointed."
          ]
        ]
      ],
      cue: 'Model the intonation: sincere, friendly, then firm but polite.'
    },
    {
      type: 'unjumble',
      kicker: 'Practice 3',
      title: 'Complaining at a restaurant',
      instruction: 'Tap the words to put each sentence in the correct order.',
      sentences: [
        'This dish is too spicy.',
        "There's a mistake with my order.",
        'The chicken sandwich is too spicy.',
        'The food is completely cold.',
        'The steak is overcooked.',
        'The steak is undercooked.',
        'This is the wrong order.'
      ],
      cue: 'Students say the full sentence aloud after solving it.'
    },
    {
      type: 'sort',
      kicker: 'Practice 4',
      title: 'Sort the sentences',
      instruction: 'Put each sentence in the right group.',
      groups: [
        ['Explaining the problem', ['There seems to be a mistake.', "I'm afraid I can't eat this."]],
        [
          'Making a request',
          [
            'Would you mind waiting?',
            'Could you possibly bring me a cloth?',
            "I'd like to order something else, please."
          ]
        ],
        ['Responding to the apology', ["It's not your fault.", "Don't worry about it."]],
        ['Making an apology', ["I'm terribly sorry.", 'I do apologize.']]
      ],
      cue: 'Elicit one more sentence for each group.'
    },
    {
      type: 'sort',
      kicker: 'Practice 5',
      title: 'What would you say?',
      instruction: 'Put each request under the right situation.',
      groups: [
        [
          "I've been waiting for the waiter for too long",
          [
            'Sorry, could you check on our order, please?',
            'Sorry, could you tell us how long our order will take?'
          ]
        ],
        [
          "The waiter doesn't notice you",
          ['Excuse me, could you help us, please?', 'Sorry, could we have a moment?']
        ],
        [
          'I want to take the rest of the food home',
          ['Could I get this to go, please?', 'Can I have a box for the rest of the food?']
        ],
        [
          'I need more time to decide what to order',
          [
            'Could you give us a few more minutes, please?',
            "Sorry, I'm not ready yet. Give me a bit more time, please."
          ]
        ],
        [
          "I'm not sure if this sauce is included in the price",
          ['Is the sauce included in the price?', 'Do I need to pay extra for the sauce?']
        ],
        [
          'The music is too loud in the restaurant',
          [
            'Excuse me, the music is a bit loud. Could you turn it down, please?',
            'Could you turn the music down, please?'
          ]
        ],
        ['My soup is cold', ['Excuse me, the soup is cold, could you heat it, please?']]
      ],
      cue: 'Turn each situation into a short role-play.'
    },
    {
      type: 'writing',
      kicker: 'Writing',
      title: 'A complaint email',
      task: 'You had a problem at a restaurant last weekend. Write a short complaint email to the restaurant manager.',
      include: [
        'where you went',
        'what the problem was',
        'what the waiter did',
        'what you want the restaurant to do'
      ],
      expressions: [
        'I visited your restaurant on…',
        'There was a problem with…',
        'The food was…',
        'The waiter…',
        'I would like…'
      ],
      min: 40,
      max: 60,
      cue: 'Allow ten minutes. Students swap emails and check the four points.'
    },
    {
      type: 'reflection',
      title: 'Thank You!',
      question: 'What did you learn today?',
      nextUrl: 'https://bostonenglishcenter.com/free-english-materials',
      cue: 'Every student shares one expression before leaving.'
    }
  ]
};
